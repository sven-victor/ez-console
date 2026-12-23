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

func setupServiceAccountDelayedWriteDB(t *testing.T) *gorm.DB {
	t.Helper()
	testDB, err := gorm.Open(sqlite.Open("file:"+t.Name()+"?mode=memory&cache=shared"), &gorm.Config{
		DisableForeignKeyConstraintWhenMigrating: true,
	})
	require.NoError(t, err)
	require.NoError(t, testDB.AutoMigrate(&model.ServiceAccount{}, &model.ServiceAccountAccessKey{}))
	cache.SetDelayedWriteDB(func(ctx context.Context) *gorm.DB {
		return testDB.WithContext(ctx)
	})
	RegisterServiceAccountDelayedWriteChannels()
	t.Cleanup(func() {
		cache.SetDelayedWriteDB(nil)
	})
	return testDB
}

func TestServiceAccountDelayedWriteFlushesLastUsedAndLastAccess(t *testing.T) {
	testDB := setupServiceAccountDelayedWriteDB(t)
	created := time.Date(2026, 12, 23, 14, 0, 0, 0, time.UTC)
	sa := model.ServiceAccount{Name: "bot", Status: model.ServiceAccountStatusActive}
	require.NoError(t, testDB.Create(&sa).Error)
	key := model.ServiceAccountAccessKey{
		Name:             "key-1",
		ServiceAccountID: sa.ResourceID,
		AccessKeyID:      "AKTEST",
		SecretAccessKey:  "secret",
		Status:           model.ServiceAccountAccessKeyStatusActive,
	}
	require.NoError(t, testDB.Create(&key).Error)

	later := created.Add(7 * time.Second)
	cache.RecordDelayedWrite(cache.DelayedWriteSAAccessKeyLastUsed, key.AccessKeyID, later)
	cache.RecordDelayedWrite(cache.DelayedWriteSALastAccess, sa.ResourceID, later)
	require.NoError(t, cache.FlushDelayedWrites(context.Background()))

	var storedKey model.ServiceAccountAccessKey
	require.NoError(t, testDB.Where("access_key_id = ?", key.AccessKeyID).First(&storedKey).Error)
	require.NotNil(t, storedKey.LastUsed)
	require.True(t, storedKey.LastUsed.Equal(later))

	var storedSA model.ServiceAccount
	require.NoError(t, testDB.Where("resource_id = ?", sa.ResourceID).First(&storedSA).Error)
	require.NotNil(t, storedSA.LastAccess)
	require.True(t, storedSA.LastAccess.Equal(later))
}
