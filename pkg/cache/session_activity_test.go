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
	"testing"
	"time"

	"github.com/glebarez/sqlite"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/model"
	"gorm.io/gorm"
)

func setupSessionActivityDB(t *testing.T) *gorm.DB {
	t.Helper()
	testDB, err := gorm.Open(sqlite.Open("file:"+t.Name()+"?mode=memory&cache=shared"), &gorm.Config{
		DisableForeignKeyConstraintWhenMigrating: true,
	})
	require.NoError(t, err)
	require.NoError(t, testDB.AutoMigrate(&model.Session{}))
	resetSessionLastActiveForTest()
	SetSessionActivityDB(func(ctx context.Context) *gorm.DB {
		return testDB.WithContext(ctx)
	})
	t.Cleanup(resetSessionLastActiveForTest)
	return testDB
}

func insertSession(t *testing.T, testDB *gorm.DB, token string, lastActive time.Time) {
	t.Helper()
	require.NoError(t, testDB.Create(&model.Session{
		UserID:       "user-1",
		Token:        token,
		LastActiveAt: lastActive,
		ExpiredAt:    lastActive.Add(time.Hour),
		IsValid:      true,
		Source:       model.UserSourceLocal,
	}).Error)
}

func sessionLastActive(t *testing.T, testDB *gorm.DB, token string) time.Time {
	t.Helper()
	var session model.Session
	require.NoError(t, testDB.Where("token = ?", token).First(&session).Error)
	return session.LastActiveAt
}

func TestRecordSessionLastActiveDoesNotWriteUntilFlush(t *testing.T) {
	testDB := setupSessionActivityDB(t)
	created := time.Date(2026, 12, 22, 14, 0, 0, 0, time.UTC)
	insertSession(t, testDB, "token-a", created)

	later := created.Add(5 * time.Second)
	RecordSessionLastActive("token-a", later)

	require.True(t, sessionLastActive(t, testDB, "token-a").Equal(created))
	pending, ok := PendingSessionLastActive("token-a")
	require.True(t, ok)
	require.True(t, pending.Equal(later))

	require.NoError(t, FlushSessionLastActive(context.Background()))
	require.True(t, sessionLastActive(t, testDB, "token-a").Equal(later))
	_, ok = PendingSessionLastActive("token-a")
	require.False(t, ok)
}

func TestFlushSessionLastActiveKeepsLatestTime(t *testing.T) {
	testDB := setupSessionActivityDB(t)
	created := time.Date(2026, 12, 22, 14, 0, 0, 0, time.UTC)
	insertSession(t, testDB, "token-a", created)

	RecordSessionLastActive("token-a", created.Add(2*time.Second))
	RecordSessionLastActive("token-a", created.Add(8*time.Second))
	RecordSessionLastActive("token-a", created.Add(4*time.Second))

	require.NoError(t, FlushSessionLastActive(context.Background()))
	require.True(t, sessionLastActive(t, testDB, "token-a").Equal(created.Add(8*time.Second)))
}

func TestFlushSessionLastActiveRestoresPendingOnError(t *testing.T) {
	testDB := setupSessionActivityDB(t)
	created := time.Date(2026, 12, 22, 14, 0, 0, 0, time.UTC)
	insertSession(t, testDB, "token-a", created)
	later := created.Add(9 * time.Second)
	RecordSessionLastActive("token-a", later)

	sqlDB, err := testDB.DB()
	require.NoError(t, err)
	require.NoError(t, sqlDB.Close())

	err = FlushSessionLastActive(context.Background())
	require.Error(t, err)
	pending, ok := PendingSessionLastActive("token-a")
	require.True(t, ok)
	require.True(t, pending.Equal(later))
}

func TestFlushSessionLastActiveKeepsWritesArrivingDuringFlush(t *testing.T) {
	testDB := setupSessionActivityDB(t)
	created := time.Date(2026, 12, 22, 14, 0, 0, 0, time.UTC)
	insertSession(t, testDB, "token-a", created)
	first := created.Add(3 * time.Second)
	second := created.Add(11 * time.Second)
	RecordSessionLastActive("token-a", first)

	SetSessionActivityDB(func(ctx context.Context) *gorm.DB {
		RecordSessionLastActive("token-a", second)
		return testDB.WithContext(ctx)
	})

	require.NoError(t, FlushSessionLastActive(context.Background()))
	require.True(t, sessionLastActive(t, testDB, "token-a").Equal(first))
	pending, ok := PendingSessionLastActive("token-a")
	require.True(t, ok)
	require.True(t, pending.Equal(second))

	SetSessionActivityDB(func(ctx context.Context) *gorm.DB {
		return testDB.WithContext(ctx)
	})
	require.NoError(t, FlushSessionLastActive(context.Background()))
	require.True(t, sessionLastActive(t, testDB, "token-a").Equal(second))
}

func TestFlushSessionLastActiveFailureKeepsNewerPending(t *testing.T) {
	testDB := setupSessionActivityDB(t)
	created := time.Date(2026, 12, 22, 14, 0, 0, 0, time.UTC)
	insertSession(t, testDB, "token-a", created)
	first := created.Add(3 * time.Second)
	second := created.Add(12 * time.Second)
	RecordSessionLastActive("token-a", first)

	SetSessionActivityDB(func(ctx context.Context) *gorm.DB {
		RecordSessionLastActive("token-a", second)
		sqlDB, err := testDB.DB()
		require.NoError(t, err)
		require.NoError(t, sqlDB.Close())
		return testDB.WithContext(ctx)
	})

	err := FlushSessionLastActive(context.Background())
	require.Error(t, err)
	pending, ok := PendingSessionLastActive("token-a")
	require.True(t, ok)
	require.True(t, pending.Equal(second))
}
