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

package db

import (
	"testing"

	"github.com/glebarez/sqlite"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/model"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

func TestMCPOAuthClientOmitsLastUsedAt(t *testing.T) {
	gdb, err := gorm.Open(sqlite.Open("file:"+t.Name()+"?mode=memory&cache=shared"), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Silent),
	})
	require.NoError(t, err)
	require.NoError(t, gdb.AutoMigrate(&model.MCPOAuthClient{}))
	require.False(t, gdb.Migrator().HasColumn(&model.MCPOAuthClient{}, "last_used_at"))
}

func TestDropUnusedMCPOAuthClientLastUsedAt(t *testing.T) {
	gdb, err := gorm.Open(sqlite.Open("file:"+t.Name()+"?mode=memory&cache=shared"), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Silent),
	})
	require.NoError(t, err)
	require.NoError(t, gdb.Exec(`CREATE TABLE t_mcp_oauth_client (
		id integer primary key,
		resource_id text,
		client_id text,
		client_name text,
		redirect_uris text,
		last_used_at datetime
	)`).Error)
	require.True(t, gdb.Migrator().HasColumn(&model.MCPOAuthClient{}, "last_used_at"))

	require.NoError(t, dropUnusedMCPOAuthClientLastUsedAt(gdb))
	require.False(t, gdb.Migrator().HasColumn(&model.MCPOAuthClient{}, "last_used_at"))
}
