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
	"fmt"
	"strings"
	"testing"
	"time"

	"github.com/glebarez/sqlite"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/toolset"
	"gorm.io/gorm"
)

func setupAuditDB(t *testing.T) *gorm.DB {
	t.Helper()
	testDB, err := gorm.Open(sqlite.Open(fmt.Sprintf("file:tool-audit-%d?mode=memory&cache=shared", time.Now().UnixNano())), &gorm.Config{
		DisableForeignKeyConstraintWhenMigrating: true,
	})
	require.NoError(t, err)
	require.NoError(t, testDB.AutoMigrate(&model.AuditLog{}))
	previous := sessionDBOverride
	sessionDBOverride = func(ctx context.Context) *gorm.DB { return testDB.WithContext(ctx) }
	t.Cleanup(func() { sessionDBOverride = previous })
	return testDB
}

func TestRecordAuditPersistsUserActor(t *testing.T) {
	db := setupAuditDB(t)
	svc := &auditLogService{}
	err := svc.RecordAudit(context.Background(), model.AuditLog{
		UserID:     "user-1",
		Username:   "alice",
		Action:     "mcp:tool:call",
		ActionName: "Call MCP tool",
		RefID:      "ts-1",
		Status:     "success",
		Details: model.AuditLogDetail{Request: map[string]any{
			"actor_type": toolset.ToolAuditActorUser,
			"source":     toolset.ToolAuditSourceMCP,
		}},
	})
	require.NoError(t, err)

	var row model.AuditLog
	require.NoError(t, db.First(&row).Error)
	require.Equal(t, "user-1", row.UserID)
	require.Equal(t, "alice", row.Username)
	require.Equal(t, "mcp:tool:call", row.Action)
}

func TestRecordAuditTruncatesUsername(t *testing.T) {
	db := setupAuditDB(t)
	svc := &auditLogService{}
	longName := strings.Repeat("a", 60)
	require.NoError(t, svc.RecordAudit(context.Background(), model.AuditLog{
		UserID:     "sa-1",
		Username:   longName,
		Action:     "ai:tool:call",
		ActionName: "Call AI tool",
		Status:     "success",
	}))
	var row model.AuditLog
	require.NoError(t, db.First(&row).Error)
	require.Len(t, row.Username, 50)
}

func TestRecordAuditInsertFailureIsReturned(t *testing.T) {
	previous := sessionDBOverride
	sessionDBOverride = func(ctx context.Context) *gorm.DB {
		db, err := gorm.Open(sqlite.Open("file:tool-audit-fail?mode=memory&cache=shared"), &gorm.Config{})
		require.NoError(t, err)
		sqlDB, err := db.DB()
		require.NoError(t, err)
		require.NoError(t, sqlDB.Close())
		return db.WithContext(ctx)
	}
	t.Cleanup(func() { sessionDBOverride = previous })

	err := (&auditLogService{}).RecordAudit(context.Background(), model.AuditLog{
		UserID:     "user-1",
		Username:   "alice",
		Action:     "mcp:tool:call",
		ActionName: "Call MCP tool",
		Status:     "success",
	})
	require.Error(t, err)
}
