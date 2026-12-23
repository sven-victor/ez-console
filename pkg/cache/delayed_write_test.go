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
	"testing"
	"time"

	"github.com/glebarez/sqlite"
	"github.com/stretchr/testify/require"
	"gorm.io/gorm"
)

const testDelayedWriteChannel DelayedWriteChannel = "test_delayed_write"

type delayedWriteSink struct {
	mu     sync.Mutex
	values map[string]time.Time
}

func setupDelayedWrite(t *testing.T) (*gorm.DB, *delayedWriteSink) {
	t.Helper()
	testDB, err := gorm.Open(sqlite.Open("file:"+t.Name()+"?mode=memory&cache=shared"), &gorm.Config{})
	require.NoError(t, err)
	resetDelayedWriteForTest()
	SetDelayedWriteDB(func(ctx context.Context) *gorm.DB {
		return testDB.WithContext(ctx)
	})
	sink := &delayedWriteSink{values: map[string]time.Time{}}
	RegisterDelayedWriteChannel(testDelayedWriteChannel, sink.flush)
	t.Cleanup(resetDelayedWriteForTest)
	return testDB, sink
}

func (s *delayedWriteSink) flush(_ context.Context, _ *gorm.DB, pending map[string]time.Time) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	for key, at := range pending {
		s.values[key] = at
	}
	return nil
}

func (s *delayedWriteSink) get(key string) (time.Time, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	at, ok := s.values[key]
	return at, ok
}

func TestRecordDelayedWriteDoesNotWriteUntilFlush(t *testing.T) {
	_, sink := setupDelayedWrite(t)
	later := time.Date(2026, 12, 23, 14, 0, 5, 0, time.UTC)
	RecordDelayedWrite(testDelayedWriteChannel, "key-a", later)

	_, written := sink.get("key-a")
	require.False(t, written)
	pending, ok := PendingDelayedWrite(testDelayedWriteChannel, "key-a")
	require.True(t, ok)
	require.True(t, pending.Equal(later))

	require.NoError(t, FlushDelayedWrites(context.Background()))
	got, written := sink.get("key-a")
	require.True(t, written)
	require.True(t, got.Equal(later))
	_, ok = PendingDelayedWrite(testDelayedWriteChannel, "key-a")
	require.False(t, ok)
}

func TestFlushDelayedWritesKeepsLatestTime(t *testing.T) {
	_, sink := setupDelayedWrite(t)
	base := time.Date(2026, 12, 23, 14, 0, 0, 0, time.UTC)

	RecordDelayedWrite(testDelayedWriteChannel, "key-a", base.Add(2*time.Second))
	RecordDelayedWrite(testDelayedWriteChannel, "key-a", base.Add(8*time.Second))
	RecordDelayedWrite(testDelayedWriteChannel, "key-a", base.Add(4*time.Second))

	require.NoError(t, FlushDelayedWrites(context.Background()))
	got, written := sink.get("key-a")
	require.True(t, written)
	require.True(t, got.Equal(base.Add(8*time.Second)))
}

func TestFlushDelayedWritesRestoresPendingOnError(t *testing.T) {
	setupDelayedWrite(t)
	later := time.Date(2026, 12, 23, 14, 0, 9, 0, time.UTC)
	RegisterDelayedWriteChannel(testDelayedWriteChannel, func(context.Context, *gorm.DB, map[string]time.Time) error {
		return gorm.ErrInvalidDB
	})
	RecordDelayedWrite(testDelayedWriteChannel, "key-a", later)

	err := FlushDelayedWrites(context.Background())
	require.Error(t, err)
	pending, ok := PendingDelayedWrite(testDelayedWriteChannel, "key-a")
	require.True(t, ok)
	require.True(t, pending.Equal(later))
}

func TestFlushDelayedWritesKeepsWritesArrivingDuringFlush(t *testing.T) {
	testDB, sink := setupDelayedWrite(t)
	first := time.Date(2026, 12, 23, 14, 0, 3, 0, time.UTC)
	second := first.Add(8 * time.Second)
	RecordDelayedWrite(testDelayedWriteChannel, "key-a", first)

	SetDelayedWriteDB(func(ctx context.Context) *gorm.DB {
		RecordDelayedWrite(testDelayedWriteChannel, "key-a", second)
		return testDB.WithContext(ctx)
	})

	require.NoError(t, FlushDelayedWrites(context.Background()))
	got, written := sink.get("key-a")
	require.True(t, written)
	require.True(t, got.Equal(first))
	pending, ok := PendingDelayedWrite(testDelayedWriteChannel, "key-a")
	require.True(t, ok)
	require.True(t, pending.Equal(second))

	SetDelayedWriteDB(func(ctx context.Context) *gorm.DB {
		return testDB.WithContext(ctx)
	})
	require.NoError(t, FlushDelayedWrites(context.Background()))
	got, written = sink.get("key-a")
	require.True(t, written)
	require.True(t, got.Equal(second))
}

func TestFlushDelayedWritesFailureKeepsNewerPending(t *testing.T) {
	setupDelayedWrite(t)
	first := time.Date(2026, 12, 23, 14, 0, 3, 0, time.UTC)
	second := first.Add(9 * time.Second)
	RecordDelayedWrite(testDelayedWriteChannel, "key-a", first)

	RegisterDelayedWriteChannel(testDelayedWriteChannel, func(context.Context, *gorm.DB, map[string]time.Time) error {
		RecordDelayedWrite(testDelayedWriteChannel, "key-a", second)
		return gorm.ErrInvalidDB
	})
	RecordDelayedWrite(testDelayedWriteChannel, "key-a", first)

	err := FlushDelayedWrites(context.Background())
	require.Error(t, err)
	pending, ok := PendingDelayedWrite(testDelayedWriteChannel, "key-a")
	require.True(t, ok)
	require.True(t, pending.Equal(second))
}

func TestFlushDelayedWritesContinuesAfterOneChannelFails(t *testing.T) {
	_, sink := setupDelayedWrite(t)
	later := time.Date(2026, 12, 23, 14, 0, 4, 0, time.UTC)

	RegisterDelayedWriteChannel("broken_channel", func(context.Context, *gorm.DB, map[string]time.Time) error {
		return gorm.ErrInvalidDB
	})
	RecordDelayedWrite("broken_channel", "x", later)
	RecordDelayedWrite(testDelayedWriteChannel, "key-a", later)

	err := FlushDelayedWrites(context.Background())
	require.Error(t, err)
	got, written := sink.get("key-a")
	require.True(t, written)
	require.True(t, got.Equal(later))
	pending, ok := PendingDelayedWrite("broken_channel", "x")
	require.True(t, ok)
	require.True(t, pending.Equal(later))
}
