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

package service

import (
	"context"
	"testing"
	"time"

	"github.com/glebarez/sqlite"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/cache"
	"github.com/sven-victor/ez-console/pkg/model"
	"gorm.io/gorm"
)

func setupSessionDelayedWriteDB(t *testing.T) *gorm.DB {
	t.Helper()
	testDB, err := gorm.Open(sqlite.Open("file:"+t.Name()+"?mode=memory&cache=shared"), &gorm.Config{
		DisableForeignKeyConstraintWhenMigrating: true,
	})
	require.NoError(t, err)
	require.NoError(t, testDB.AutoMigrate(&model.Session{}))
	cache.SetDelayedWriteDB(func(ctx context.Context) *gorm.DB {
		return testDB.WithContext(ctx)
	})
	RegisterSessionDelayedWriteChannels()
	t.Cleanup(func() {
		cache.SetDelayedWriteDB(nil)
	})
	return testDB
}

func TestSessionDelayedWriteFlushesConsoleAndMCPLastActive(t *testing.T) {
	testDB := setupSessionDelayedWriteDB(t)
	created := time.Date(2026, 12, 23, 14, 0, 0, 0, time.UTC)
	console := model.Session{
		UserID:       "user-1",
		Token:        "console-token",
		LastActiveAt: created,
		ExpiredAt:    created.Add(time.Hour),
		IsValid:      true,
		Source:       model.UserSourceLocal,
		Type:         model.SessionTypeConsole,
	}
	mcp := model.Session{
		UserID:       "user-1",
		Token:        "mcp-token",
		LastActiveAt: created,
		ExpiredAt:    created.Add(time.Hour),
		IsValid:      true,
		Source:       model.UserSourceLocal,
		Type:         model.SessionTypeMCP,
	}
	require.NoError(t, testDB.Create(&console).Error)
	require.NoError(t, testDB.Create(&mcp).Error)

	later := created.Add(7 * time.Second)
	cache.RecordDelayedWrite(cache.DelayedWriteSessionLastActive, console.ResourceID, later)
	cache.RecordDelayedWrite(cache.DelayedWriteSessionLastActive, mcp.ResourceID, later)
	require.NoError(t, cache.FlushDelayedWrites(context.Background()))

	var storedConsole, storedMCP model.Session
	require.NoError(t, testDB.Where("resource_id = ?", console.ResourceID).First(&storedConsole).Error)
	require.NoError(t, testDB.Where("resource_id = ?", mcp.ResourceID).First(&storedMCP).Error)
	require.True(t, storedConsole.LastActiveAt.Equal(later))
	require.True(t, storedMCP.LastActiveAt.Equal(later))
}

func TestUpdateSessionActivityRecordsDelayedWrite(t *testing.T) {
	testDB := setupSessionDelayedWriteDB(t)
	created := time.Now().Add(-time.Hour)
	session := model.Session{
		UserID:       "user-1",
		Token:        "console-token",
		LastActiveAt: created,
		ExpiredAt:    created.Add(2 * time.Hour),
		IsValid:      true,
		Source:       model.UserSourceLocal,
		Type:         model.SessionTypeConsole,
	}
	require.NoError(t, testDB.Create(&session).Error)

	svc := &sessionService{}
	require.NoError(t, svc.UpdateSessionActivity(context.Background(), session.ResourceID))

	var stored model.Session
	require.NoError(t, testDB.Where("resource_id = ?", session.ResourceID).First(&stored).Error)
	require.Equal(t, created.Unix(), stored.LastActiveAt.Unix())
	pending, ok := cache.PendingDelayedWrite(cache.DelayedWriteSessionLastActive, session.ResourceID)
	require.True(t, ok)
	require.True(t, pending.After(created))

	require.NoError(t, cache.FlushDelayedWrites(context.Background()))
	require.NoError(t, testDB.Where("resource_id = ?", session.ResourceID).First(&stored).Error)
	require.Equal(t, pending.Unix(), stored.LastActiveAt.Unix())
}
