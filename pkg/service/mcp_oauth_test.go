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
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"fmt"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/glebarez/sqlite"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/cache"
	"github.com/sven-victor/ez-console/pkg/model"
	"gorm.io/gorm"
)

func newTestMCPOAuthService(t *testing.T) MCPOAuthService {
	t.Helper()
	svc, _ := newTestMCPOAuthServiceDB(t)
	return svc
}

func newTestMCPOAuthServiceDB(t *testing.T) (MCPOAuthService, *gorm.DB) {
	t.Helper()
	testDB, err := gorm.Open(sqlite.Open("file::memory:"), &gorm.Config{})
	require.NoError(t, err)
	require.NoError(t, testDB.AutoMigrate(&model.User{}, &model.Session{}, &model.MCPOAuthClient{}, &model.MCPOAuthToken{}))
	require.NoError(t, testDB.Create(&model.User{
		Base:     model.Base{ResourceID: "user-1"},
		Username: "user-1",
		Email:    "user-1@example.com",
		FullName: "user-1",
		Password: "x",
		Salt:     "x",
		Status:   model.UserStatusActive,
		Source:   model.UserSourceLocal,
	}).Error)
	svc := &mcpOAuthService{session: func(ctx context.Context) *gorm.DB {
		return testDB.WithContext(ctx)
	}}
	return svc, testDB
}

func testGrant() MCPOAuthGrant {
	return MCPOAuthGrant{
		UserID: "user-1", ClientID: "client-1", OrganizationID: "org-1",
		Resource: "https://console.example/api/mcp", Scope: "mcp",
	}
}

func TestIssueAndLookupAccessToken(t *testing.T) {
	svc := newTestMCPOAuthService(t)
	access, refresh, err := svc.IssueTokens(context.Background(), MCPOAuthGrant{
		UserID: "user-1", ClientID: "client-1", OrganizationID: "org-1",
		Resource: "https://console.example/api/mcp", Scope: "mcp",
	})
	if err != nil || access == "" || refresh == "" {
		t.Fatalf("issue failed: %v", err)
	}
	got, err := svc.LookupAccessToken(context.Background(), access)
	if err != nil || got.UserID != "user-1" || got.OrganizationID != "org-1" {
		t.Fatalf("lookup failed: %+v %v", got, err)
	}
}

func TestRefreshReuseRevokesGrant(t *testing.T) {
	svc := newTestMCPOAuthService(t)
	_, refresh, err := svc.IssueTokens(context.Background(), MCPOAuthGrant{
		UserID: "user-1", ClientID: "client-1", OrganizationID: "org-1",
		Resource: "https://console.example/api/mcp", Scope: "mcp",
	})
	if err != nil {
		t.Fatal(err)
	}
	if _, _, err := svc.RefreshTokens(context.Background(), refresh, "client-1", "https://console.example/api/mcp"); err != nil {
		t.Fatal(err)
	}
	if _, _, err := svc.RefreshTokens(context.Background(), refresh, "client-1", "https://console.example/api/mcp"); err == nil {
		t.Fatal("reused refresh token must fail")
	}
}

func TestCreateAndGetDCRClient(t *testing.T) {
	svc := newTestMCPOAuthService(t)
	created, err := svc.CreateDCRClient(context.Background(), "Cursor", []string{"http://127.0.0.1:6274/oauth/callback"})
	require.NoError(t, err)
	require.NotEmpty(t, created.ClientID)
	require.Equal(t, "Cursor", created.ClientName)
	require.Equal(t, []string{"http://127.0.0.1:6274/oauth/callback"}, created.RedirectURIs)

	got, err := svc.GetDCRClient(context.Background(), created.ClientID)
	require.NoError(t, err)
	require.Equal(t, created.ClientID, got.ClientID)
	require.Equal(t, "Cursor", got.ClientName)

	_, err = svc.GetDCRClient(context.Background(), "missing-client")
	require.Error(t, err)
}

func TestIssueTokensStoresHashesAndExpiry(t *testing.T) {
	svc, testDB := newTestMCPOAuthServiceDB(t)
	access, refresh, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)
	require.NotEmpty(t, access)
	require.NotEmpty(t, refresh)
	require.NotEqual(t, access, refresh)

	var row model.MCPOAuthToken
	require.NoError(t, testDB.First(&row).Error)
	require.Equal(t, hashMCPOAuthSecret(access), row.TokenHash)
	require.Equal(t, hashMCPOAuthSecret(refresh), row.RefreshTokenHash)
	require.NotEmpty(t, row.RefreshTokenHash)
	require.Equal(t, "user-1", row.UserID)
	require.Equal(t, "client-1", row.ClientID)
	require.Equal(t, "org-1", row.OrganizationID)
	require.Equal(t, "https://console.example/api/mcp", row.Resource)
	require.Equal(t, "mcp", row.Scope)
	require.False(t, row.Revoked)
	require.NotEmpty(t, row.SessionID)
	require.WithinDuration(t, time.Now().Add(time.Hour), row.ExpiresAt, 5*time.Second)
	require.WithinDuration(t, time.Now().Add(30*24*time.Hour), row.RefreshExpiresAt, 5*time.Second)

	var session model.Session
	require.NoError(t, testDB.Where("resource_id = ?", row.SessionID).First(&session).Error)
	require.Equal(t, model.SessionTypeMCP, session.Type)
	require.True(t, session.IsValid)
	require.True(t, strings.HasPrefix(session.Token, "mcp:"))
	require.Empty(t, session.IPAddress)

	sum := sha256.Sum256([]byte(access))
	require.Equal(t, hex.EncodeToString(sum[:]), row.TokenHash)
}

func TestIssueTokensStoresClientIPOnMCPSession(t *testing.T) {
	svc, testDB := newTestMCPOAuthServiceDB(t)
	grant := testGrant()
	grant.IPAddress = "203.0.113.10"
	_, _, err := svc.IssueTokens(context.Background(), grant)
	require.NoError(t, err)

	var session model.Session
	require.NoError(t, testDB.Where("type = ?", model.SessionTypeMCP).First(&session).Error)
	require.Equal(t, "203.0.113.10", session.IPAddress)
}

func TestLookupAccessTokenRejectsMissingExpiredRevoked(t *testing.T) {
	svc, testDB := newTestMCPOAuthServiceDB(t)
	_, err := svc.LookupAccessToken(context.Background(), "missing-token")
	require.Error(t, err)

	access, _, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)
	require.NoError(t, testDB.Model(&model.MCPOAuthToken{}).
		Where("token_hash = ?", hashMCPOAuthSecret(access)).
		Update("expires_at", time.Now().Add(-time.Minute)).Error)
	_, err = svc.LookupAccessToken(context.Background(), access)
	require.Error(t, err)

	access2, _, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)
	require.NoError(t, svc.RevokeToken(context.Background(), access2))
	_, err = svc.LookupAccessToken(context.Background(), access2)
	require.Error(t, err)
}

func TestRefreshTokensRotatesPair(t *testing.T) {
	svc := newTestMCPOAuthService(t)
	oldAccess, refresh, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)

	newAccess, newRefresh, err := svc.RefreshTokens(context.Background(), refresh, "client-1", "https://console.example/api/mcp")
	require.NoError(t, err)
	require.NotEmpty(t, newAccess)
	require.NotEmpty(t, newRefresh)
	require.NotEqual(t, oldAccess, newAccess)
	require.NotEqual(t, refresh, newRefresh)

	_, err = svc.LookupAccessToken(context.Background(), oldAccess)
	require.Error(t, err)
	got, err := svc.LookupAccessToken(context.Background(), newAccess)
	require.NoError(t, err)
	require.Equal(t, "user-1", got.UserID)
	require.Equal(t, "org-1", got.OrganizationID)
}

func TestRefreshReuseRevokesRemainingGrantTokens(t *testing.T) {
	svc := newTestMCPOAuthService(t)
	_, refresh, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)

	newAccess, newRefresh, err := svc.RefreshTokens(context.Background(), refresh, "client-1", "https://console.example/api/mcp")
	require.NoError(t, err)

	_, _, err = svc.RefreshTokens(context.Background(), refresh, "client-1", "https://console.example/api/mcp")
	require.Error(t, err)

	_, err = svc.LookupAccessToken(context.Background(), newAccess)
	require.Error(t, err)
	_, _, err = svc.RefreshTokens(context.Background(), newRefresh, "client-1", "https://console.example/api/mcp")
	require.Error(t, err)
}

func TestRefreshTokensRejectsMismatchedClientOrResource(t *testing.T) {
	svc := newTestMCPOAuthService(t)
	_, refresh, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)

	_, _, err = svc.RefreshTokens(context.Background(), refresh, "other-client", "https://console.example/api/mcp")
	require.Error(t, err)
	_, _, err = svc.RefreshTokens(context.Background(), refresh, "client-1", "https://other.example/api/mcp")
	require.Error(t, err)

	access, _, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)
	_, err = svc.LookupAccessToken(context.Background(), access)
	require.NoError(t, err)
}

func TestRevokeTokenByAccessOrRefresh(t *testing.T) {
	svc := newTestMCPOAuthService(t)
	access, refresh, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)
	require.NoError(t, svc.RevokeToken(context.Background(), access))
	_, err = svc.LookupAccessToken(context.Background(), access)
	require.Error(t, err)

	access2, refresh2, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)
	require.NoError(t, svc.RevokeToken(context.Background(), refresh2))
	_, err = svc.LookupAccessToken(context.Background(), access2)
	require.Error(t, err)
	_, _, err = svc.RefreshTokens(context.Background(), refresh2, "client-1", "https://console.example/api/mcp")
	require.Error(t, err)

	require.NoError(t, svc.RevokeToken(context.Background(), refresh))
}

func newConcurrentTestMCPOAuthService(t *testing.T) (MCPOAuthService, *gorm.DB) {
	t.Helper()
	dsn := fmt.Sprintf("file:mcp-oauth-concurrent-%d?mode=memory&cache=shared&_pragma=busy_timeout(5000)", time.Now().UnixNano())
	testDB, err := gorm.Open(sqlite.Open(dsn), &gorm.Config{})
	require.NoError(t, err)
	sqlDB, err := testDB.DB()
	require.NoError(t, err)
	sqlDB.SetMaxOpenConns(4)
	require.NoError(t, testDB.AutoMigrate(&model.User{}, &model.Session{}, &model.MCPOAuthClient{}, &model.MCPOAuthToken{}))
	require.NoError(t, testDB.Create(&model.User{
		Base:     model.Base{ResourceID: "user-1"},
		Username: "user-1",
		Email:    "user-1@example.com",
		FullName: "user-1",
		Password: "x",
		Salt:     "x",
		Status:   model.UserStatusActive,
		Source:   model.UserSourceLocal,
	}).Error)
	svc := &mcpOAuthService{session: func(ctx context.Context) *gorm.DB {
		return testDB.WithContext(ctx)
	}}
	return svc, testDB
}

func TestConcurrentRefresh(t *testing.T) {
	svc, testDB := newConcurrentTestMCPOAuthService(t)
	_, refresh, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)

	const callers = 2
	accesses := make([]string, callers)
	refreshes := make([]string, callers)
	errs := make([]error, callers)
	start := make(chan struct{})
	var wg sync.WaitGroup
	wg.Add(callers)
	for i := 0; i < callers; i++ {
		go func(i int) {
			defer wg.Done()
			<-start
			accesses[i], refreshes[i], errs[i] = svc.RefreshTokens(context.Background(), refresh, "client-1", "https://console.example/api/mcp")
		}(i)
	}
	close(start)
	wg.Wait()

	successes := 0
	var winnerAccess, winnerRefresh string
	for i, err := range errs {
		if err == nil {
			successes++
			winnerAccess, winnerRefresh = accesses[i], refreshes[i]
			continue
		}
		if !errors.Is(err, ErrMCPOAuthRefreshReuse) && !errors.Is(err, ErrMCPOAuthTokenInvalid) {
			t.Fatalf("loser must fail with a token error, got %v", err)
		}
	}
	if successes != 1 {
		t.Fatalf("expected exactly one concurrent refresh to succeed, got %d successes: %v", successes, errs)
	}

	_, _, err = svc.RefreshTokens(context.Background(), refresh, "client-1", "https://console.example/api/mcp")
	require.Error(t, err)

	_, err = svc.LookupAccessToken(context.Background(), winnerAccess)
	require.Error(t, err)
	_, _, err = svc.RefreshTokens(context.Background(), winnerRefresh, "client-1", "https://console.example/api/mcp")
	require.Error(t, err)

	var active int64
	require.NoError(t, testDB.Model(&model.MCPOAuthToken{}).Where("revoked = ?", false).Count(&active).Error)
	require.Equal(t, int64(0), active)
}

func TestRefreshKeepsSameMCPSession(t *testing.T) {
	svc, testDB := newTestMCPOAuthServiceDB(t)
	_, refresh, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)

	var first model.MCPOAuthToken
	require.NoError(t, testDB.First(&first).Error)
	require.NotEmpty(t, first.SessionID)

	_, _, err = svc.RefreshTokens(context.Background(), refresh, "client-1", "https://console.example/api/mcp")
	require.NoError(t, err)

	var next model.MCPOAuthToken
	require.NoError(t, testDB.Where("revoked = ?", false).First(&next).Error)
	require.Equal(t, first.SessionID, next.SessionID)

	var sessions int64
	require.NoError(t, testDB.Model(&model.Session{}).Where("type = ?", model.SessionTypeMCP).Count(&sessions).Error)
	require.Equal(t, int64(1), sessions)
}

func TestLookupRejectsTerminatedMCPSession(t *testing.T) {
	svc, testDB := newTestMCPOAuthServiceDB(t)
	access, _, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)

	var row model.MCPOAuthToken
	require.NoError(t, testDB.First(&row).Error)
	require.NoError(t, testDB.Model(&model.Session{}).Where("resource_id = ?", row.SessionID).Update("is_valid", false).Error)

	_, err = svc.LookupAccessToken(context.Background(), access)
	require.Error(t, err)
}

func TestRefreshReuseRevokesOnlyThatSession(t *testing.T) {
	svc, testDB := newTestMCPOAuthServiceDB(t)
	_, refreshA, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)
	accessB, _, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)

	_, _, err = svc.RefreshTokens(context.Background(), refreshA, "client-1", "https://console.example/api/mcp")
	require.NoError(t, err)
	_, _, err = svc.RefreshTokens(context.Background(), refreshA, "client-1", "https://console.example/api/mcp")
	require.Error(t, err)

	got, err := svc.LookupAccessToken(context.Background(), accessB)
	require.NoError(t, err)
	require.Equal(t, "user-1", got.UserID)

	var active int64
	require.NoError(t, testDB.Model(&model.MCPOAuthToken{}).Where("revoked = ?", false).Count(&active).Error)
	require.Equal(t, int64(1), active)
}

func TestRefreshTokensRejectsExpiredPassword(t *testing.T) {
	svc, testDB := newTestMCPOAuthServiceDB(t)
	_, refresh, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)
	require.NoError(t, testDB.Model(&model.User{}).Where("resource_id = ?", "user-1").
		Update("status", model.UserStatusPasswordExpired).Error)

	_, _, err = svc.RefreshTokens(context.Background(), refresh, "client-1", "https://console.example/api/mcp")
	require.Error(t, err)
}

func TestRefreshTokensRecordsDelayedLastActive(t *testing.T) {
	svc, testDB := newTestMCPOAuthServiceDB(t)
	cache.SetDelayedWriteDB(func(ctx context.Context) *gorm.DB {
		return testDB.WithContext(ctx)
	})
	RegisterSessionDelayedWriteChannels()
	t.Cleanup(func() {
		cache.SetDelayedWriteDB(nil)
	})

	_, refresh, err := svc.IssueTokens(context.Background(), testGrant())
	require.NoError(t, err)

	var token model.MCPOAuthToken
	require.NoError(t, testDB.First(&token).Error)
	require.NotEmpty(t, token.SessionID)

	created := time.Now().Add(-time.Hour)
	nearExpiry := time.Now().Add(time.Minute)
	require.NoError(t, testDB.Model(&model.Session{}).Where("resource_id = ?", token.SessionID).
		Updates(map[string]interface{}{
			"last_active_at": created,
			"expired_at":     nearExpiry,
		}).Error)

	_, _, err = svc.RefreshTokens(context.Background(), refresh, "client-1", "https://console.example/api/mcp")
	require.NoError(t, err)

	var stored model.Session
	require.NoError(t, testDB.Where("resource_id = ?", token.SessionID).First(&stored).Error)
	require.Equal(t, created.Unix(), stored.LastActiveAt.Unix())
	require.True(t, stored.ExpiredAt.After(nearExpiry))

	pending, ok := cache.PendingDelayedWrite(cache.DelayedWriteSessionLastActive, token.SessionID)
	require.True(t, ok)
	require.True(t, pending.After(created))

	require.NoError(t, cache.FlushDelayedWrites(context.Background()))
	require.NoError(t, testDB.Where("resource_id = ?", token.SessionID).First(&stored).Error)
	require.Equal(t, pending.Unix(), stored.LastActiveAt.Unix())
}
