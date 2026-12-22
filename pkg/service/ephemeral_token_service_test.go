// Copyright 2025 Sven Victor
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
	"github.com/sven-victor/ez-console/pkg/model"
	"gorm.io/gorm"
)

func setupTokenService(t *testing.T) (*ephemeralTokenService, *gorm.DB, context.Context) {
	t.Helper()
	testDB, err := gorm.Open(sqlite.Open("file::memory:"), &gorm.Config{})
	require.NoError(t, err)
	require.NoError(t, testDB.AutoMigrate(&model.EphemeralToken{}))
	svc := &ephemeralTokenService{session: func(ctx context.Context) *gorm.DB {
		return testDB.WithContext(ctx)
	}}
	return svc, testDB, context.Background()
}

func TestEphemeralTokenReplaceAndLatest(t *testing.T) {
	svc, testDB, ctx := setupTokenService(t)
	require.NoError(t, svc.Create(ctx, model.EphemeralTokenMFADisable, "keep-me", `{"ok":true}`, time.Minute))
	require.NoError(t, svc.Replace(ctx, model.EphemeralTokenEmailChange, "user-1", "token-1", `{"code":"A"}`, time.Minute))
	require.NoError(t, svc.Replace(ctx, model.EphemeralTokenEmailChange, "user-1", "token-2", `{"code":"B"}`, time.Minute))

	latest, err := svc.Latest(ctx, model.EphemeralTokenEmailChange, "user-1")
	require.NoError(t, err)
	require.Equal(t, "user-1", latest.Subject)
	payload, err := svc.ConsumeAndGetPayload(ctx, "token-2")
	require.NoError(t, err)
	require.Equal(t, `{"code":"B"}`, payload)
	_, err = svc.ConsumeAndGetPayload(ctx, "token-1")
	require.ErrorIs(t, err, ErrEphemeralTokenInvalidOrUsed)

	kept, err := svc.ConsumeAndGetPayload(ctx, "keep-me")
	require.NoError(t, err)
	require.Equal(t, `{"ok":true}`, kept)

	var leftover int64
	require.NoError(t, testDB.Model(&model.EphemeralToken{}).Where("subject = ?", "user-1").Count(&leftover).Error)
	require.Equal(t, int64(0), leftover)
}

func TestEphemeralTokenGetPayloadDoesNotWrite(t *testing.T) {
	svc, testDB, ctx := setupTokenService(t)
	require.NoError(t, svc.Create(ctx, model.EphemeralTokenMCPOAuthRequest, "request-1", `{"client_id":"c"}`, time.Minute))

	var before model.EphemeralToken
	require.NoError(t, testDB.Where("token_hash = ?", hashToken("request-1")).First(&before).Error)

	payload, err := svc.GetPayload(ctx, "request-1")
	require.NoError(t, err)
	require.Equal(t, `{"client_id":"c"}`, payload)

	var after model.EphemeralToken
	require.NoError(t, testDB.Where("token_hash = ?", hashToken("request-1")).First(&after).Error)
	require.Equal(t, before.Payload, after.Payload)
	require.True(t, before.UpdatedAt.Equal(after.UpdatedAt))
}
