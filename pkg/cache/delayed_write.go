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
	"errors"
	"sync"
	"time"

	"github.com/sven-victor/ez-console/pkg/db/dialect"
	"gorm.io/gorm"
)

// DelayedWritePersistInterval is how often pending delayed writes are flushed.
const DelayedWritePersistInterval = 30 * time.Second

// DelayedWriteChannel names one class of deferred timestamp updates.
type DelayedWriteChannel string

const (
	// DelayedWriteSessionLastActive batches t_session.last_active_at by session resource_id.
	DelayedWriteSessionLastActive DelayedWriteChannel = "session_last_active"
	// DelayedWriteSAAccessKeyLastUsed batches t_service_account_access_key.last_used by access_key_id.
	DelayedWriteSAAccessKeyLastUsed DelayedWriteChannel = "sa_access_key_last_used"
	// DelayedWriteSALastAccess batches t_service_account.last_access by service account resource_id.
	DelayedWriteSALastAccess DelayedWriteChannel = "sa_last_access"
)

// DelayedWriteFlush writes one channel snapshot. pending maps record key to the latest timestamp.
type DelayedWriteFlush func(ctx context.Context, tx *gorm.DB, pending map[string]time.Time) error

type delayedWriteBucket struct {
	mu      sync.Mutex
	pending map[string]time.Time
	flush   DelayedWriteFlush
}

var (
	delayedWriteMu       sync.RWMutex
	delayedWriteChannels = map[DelayedWriteChannel]*delayedWriteBucket{}
	delayedWriteDB       DBSessionFunc
	delayedWriteFlushMu  sync.Mutex
	delayedWriteOnce     sync.Once
	delayedWriteStop     chan struct{}
	delayedWriteStopped  chan struct{}
)

// SetDelayedWriteDB sets the database accessor used by delayed-write flushes.
func SetDelayedWriteDB(session DBSessionFunc) {
	delayedWriteMu.Lock()
	defer delayedWriteMu.Unlock()
	delayedWriteDB = session
}

// RegisterDelayedWriteChannel registers or replaces a delayed-write channel.
func RegisterDelayedWriteChannel(channel DelayedWriteChannel, flush DelayedWriteFlush) {
	if channel == "" || flush == nil {
		return
	}
	delayedWriteMu.Lock()
	defer delayedWriteMu.Unlock()
	delayedWriteChannels[channel] = &delayedWriteBucket{
		pending: map[string]time.Time{},
		flush:   flush,
	}
}

// RecordDelayedWrite stores the latest timestamp for a channel key until the next flush.
func RecordDelayedWrite(channel DelayedWriteChannel, key string, at time.Time) {
	if channel == "" || key == "" || at.IsZero() {
		return
	}
	bucket := delayedWriteBucketFor(channel)
	if bucket == nil {
		return
	}
	bucket.mu.Lock()
	defer bucket.mu.Unlock()
	if prev, ok := bucket.pending[key]; !ok || at.After(prev) {
		bucket.pending[key] = at
	}
}

// PendingDelayedWrite returns the unflushed timestamp for a channel key.
func PendingDelayedWrite(channel DelayedWriteChannel, key string) (time.Time, bool) {
	bucket := delayedWriteBucketFor(channel)
	if bucket == nil {
		return time.Time{}, false
	}
	bucket.mu.Lock()
	defer bucket.mu.Unlock()
	at, ok := bucket.pending[key]
	return at, ok
}

// FlushDelayedWrites writes every pending channel snapshot to the database.
// A failed channel is restored so a later attempt can retry. Other channels still flush.
func FlushDelayedWrites(ctx context.Context) error {
	delayedWriteFlushMu.Lock()
	defer delayedWriteFlushMu.Unlock()

	snapshots := swapAllDelayedWrites()
	if len(snapshots) == 0 {
		return nil
	}

	delayedWriteMu.RLock()
	sessionFn := delayedWriteDB
	delayedWriteMu.RUnlock()
	if sessionFn == nil {
		restoreDelayedWriteSnapshots(snapshots)
		return gorm.ErrInvalidDB
	}

	dbConn := sessionFn(ctx)
	var errs []error
	for channel, snapshot := range snapshots {
		bucket := delayedWriteBucketFor(channel)
		if bucket == nil || bucket.flush == nil {
			restoreDelayedWrite(channel, snapshot)
			errs = append(errs, gorm.ErrInvalidDB)
			continue
		}
		err := dialect.Transaction(dbConn, func(tx *gorm.DB) error {
			return bucket.flush(ctx, tx, snapshot)
		})
		if err != nil {
			restoreDelayedWrite(channel, snapshot)
			errs = append(errs, err)
		}
	}
	return errors.Join(errs...)
}

func delayedWriteBucketFor(channel DelayedWriteChannel) *delayedWriteBucket {
	delayedWriteMu.RLock()
	defer delayedWriteMu.RUnlock()
	return delayedWriteChannels[channel]
}

func swapAllDelayedWrites() map[DelayedWriteChannel]map[string]time.Time {
	delayedWriteMu.RLock()
	channels := make([]DelayedWriteChannel, 0, len(delayedWriteChannels))
	buckets := make([]*delayedWriteBucket, 0, len(delayedWriteChannels))
	for channel, bucket := range delayedWriteChannels {
		channels = append(channels, channel)
		buckets = append(buckets, bucket)
	}
	delayedWriteMu.RUnlock()

	snapshots := make(map[DelayedWriteChannel]map[string]time.Time)
	for i, bucket := range buckets {
		bucket.mu.Lock()
		if len(bucket.pending) > 0 {
			snapshots[channels[i]] = bucket.pending
			bucket.pending = map[string]time.Time{}
		}
		bucket.mu.Unlock()
	}
	return snapshots
}

func restoreDelayedWriteSnapshots(snapshots map[DelayedWriteChannel]map[string]time.Time) {
	for channel, snapshot := range snapshots {
		restoreDelayedWrite(channel, snapshot)
	}
}

func restoreDelayedWrite(channel DelayedWriteChannel, snapshot map[string]time.Time) {
	bucket := delayedWriteBucketFor(channel)
	if bucket == nil {
		return
	}
	bucket.mu.Lock()
	defer bucket.mu.Unlock()
	for key, at := range snapshot {
		if prev, ok := bucket.pending[key]; !ok || at.After(prev) {
			bucket.pending[key] = at
		}
	}
}

// StartDelayedWriteFlusher starts the background batch writer once.
func StartDelayedWriteFlusher() {
	delayedWriteOnce.Do(func() {
		delayedWriteMu.Lock()
		delayedWriteStop = make(chan struct{})
		delayedWriteStopped = make(chan struct{})
		delayedWriteMu.Unlock()
		go runDelayedWriteFlusher()
	})
}

// StopDelayedWriteFlusher stops the background writer and flushes remaining entries.
func StopDelayedWriteFlusher() {
	delayedWriteMu.Lock()
	stop := delayedWriteStop
	stopped := delayedWriteStopped
	delayedWriteMu.Unlock()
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
	_ = FlushDelayedWrites(context.Background())
}

func runDelayedWriteFlusher() {
	defer close(delayedWriteStopped)
	ticker := time.NewTicker(DelayedWritePersistInterval)
	defer ticker.Stop()
	for {
		select {
		case <-ticker.C:
			_ = FlushDelayedWrites(context.Background())
		case <-delayedWriteStop:
			return
		}
	}
}

func resetDelayedWriteForTest() {
	delayedWriteMu.Lock()
	defer delayedWriteMu.Unlock()
	delayedWriteChannels = map[DelayedWriteChannel]*delayedWriteBucket{}
	delayedWriteDB = nil
}
