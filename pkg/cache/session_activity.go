// Copyright 2026 Sven Victor
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

package cache

import (
	"context"
	"sync"
	"time"

	"github.com/sven-victor/ez-console/pkg/db/dialect"
	"github.com/sven-victor/ez-console/pkg/model"
	"gorm.io/gorm"
)

// SessionLastActivePersistInterval is how often pending last_active_at values
// are written to the database in one batch.
const SessionLastActivePersistInterval = 30 * time.Second

var (
	sessionActivityMu     sync.Mutex
	sessionActivityDB     DBSessionFunc
	pendingSessionActive  = map[string]time.Time{}
	sessionActivityFlush  sync.Mutex
	sessionFlusherOnce    sync.Once
	sessionFlusherStop    chan struct{}
	sessionFlusherStopped chan struct{}
)

// SetSessionActivityDB sets the database accessor used to persist last_active_at.
func SetSessionActivityDB(session DBSessionFunc) {
	sessionActivityMu.Lock()
	defer sessionActivityMu.Unlock()
	sessionActivityDB = session
}

// RecordSessionLastActive stores the latest activity time for a session token.
// The value stays in memory until the next flush.
func RecordSessionLastActive(tokenHash string, at time.Time) {
	if tokenHash == "" || at.IsZero() {
		return
	}
	sessionActivityMu.Lock()
	defer sessionActivityMu.Unlock()
	if prev, ok := pendingSessionActive[tokenHash]; !ok || at.After(prev) {
		pendingSessionActive[tokenHash] = at
	}
}

// PendingSessionLastActive returns the unflushed activity time for a session.
func PendingSessionLastActive(tokenHash string) (time.Time, bool) {
	sessionActivityMu.Lock()
	defer sessionActivityMu.Unlock()
	at, ok := pendingSessionActive[tokenHash]
	return at, ok
}

// FlushSessionLastActive writes every pending last_active_at value to the database.
// A failed flush puts the snapshot back so a later attempt can retry.
func FlushSessionLastActive(ctx context.Context) error {
	sessionActivityFlush.Lock()
	defer sessionActivityFlush.Unlock()

	sessionActivityMu.Lock()
	snapshot := pendingSessionActive
	pendingSessionActive = map[string]time.Time{}
	sessionFn := sessionActivityDB
	sessionActivityMu.Unlock()

	if len(snapshot) == 0 {
		return nil
	}
	if sessionFn == nil {
		restorePendingSessionActive(snapshot)
		return gorm.ErrInvalidDB
	}

	err := dialect.Transaction(sessionFn(ctx), func(tx *gorm.DB) error {
		for tokenHash, at := range snapshot {
			if err := tx.Model(&model.Session{}).Where("token = ? AND (type = ? OR type = '' OR type IS NULL)", tokenHash, model.SessionTypeConsole).Update("last_active_at", at).Error; err != nil {
				return err
			}
		}
		return nil
	})
	if err != nil {
		restorePendingSessionActive(snapshot)
		return err
	}
	return nil
}

func restorePendingSessionActive(snapshot map[string]time.Time) {
	sessionActivityMu.Lock()
	defer sessionActivityMu.Unlock()
	for tokenHash, at := range snapshot {
		if prev, ok := pendingSessionActive[tokenHash]; !ok || at.After(prev) {
			pendingSessionActive[tokenHash] = at
		}
	}
}

// StartSessionLastActiveFlusher starts the background batch writer once.
func StartSessionLastActiveFlusher() {
	sessionFlusherOnce.Do(func() {
		sessionActivityMu.Lock()
		sessionFlusherStop = make(chan struct{})
		sessionFlusherStopped = make(chan struct{})
		sessionActivityMu.Unlock()
		go runSessionLastActiveFlusher()
	})
}

// StopSessionLastActiveFlusher stops the background writer and flushes remaining entries.
func StopSessionLastActiveFlusher() {
	sessionActivityMu.Lock()
	stop := sessionFlusherStop
	stopped := sessionFlusherStopped
	sessionActivityMu.Unlock()
	if stop != nil {
		select {
		case <-stop:
		default:
			close(stop)
		}
		if stopped != nil {
			<-stopped
		}
	}
	_ = FlushSessionLastActive(context.Background())
}

func runSessionLastActiveFlusher() {
	defer close(sessionFlusherStopped)
	ticker := time.NewTicker(SessionLastActivePersistInterval)
	defer ticker.Stop()
	for {
		select {
		case <-ticker.C:
			_ = FlushSessionLastActive(context.Background())
		case <-sessionFlusherStop:
			return
		}
	}
}

func resetSessionLastActiveForTest() {
	sessionActivityMu.Lock()
	defer sessionActivityMu.Unlock()
	pendingSessionActive = map[string]time.Time{}
	sessionActivityDB = nil
}
