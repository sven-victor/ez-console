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

package mcpapi

import (
	"bytes"
	"context"
	"net/http"
	"net/http/httptest"
	"net/url"
	"testing"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/cache"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/service"
	"github.com/sven-victor/ez-console/pkg/util"
)

func newMCPAuthTestEnv(t *testing.T) *authorizeTestEnv {
	t.Helper()
	env := newAuthorizeTestEnv(t)
	middleware.RegisterSettingService(stubSettingService{
		bools: map[model.SettingKey]bool{
			model.SettingSystemEnableMultiOrg: false,
			model.SettingMFAEnforced:          false,
		},
		strings: map[model.SettingKey]string{
			model.SettingSystemDefaultOrganizationID: authorizeTestOrgID,
		},
	})
	require.NoError(t, env.db.AutoMigrate(&model.ToolSet{}, &model.ServiceAccount{}, &model.ServiceAccountAccessKey{}))

	env.router.GET("/api/authorization/users", middleware.AuthenticationMiddleware(), func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"code": "0"})
	})
	return env
}

func (e *authorizeTestEnv) ensureOrgMemberRole(t *testing.T, user *model.User) {
	t.Helper()
	orgID := authorizeTestOrgID
	role := model.Role{
		Base:           model.Base{ResourceID: authorizeTestOrgRoleID},
		Name:           "org-member",
		OrganizationID: &orgID,
		RoleType:       model.RoleTypeUser,
	}
	var existing model.Role
	if err := e.db.Where("resource_id = ?", authorizeTestOrgRoleID).First(&existing).Error; err != nil {
		require.NoError(t, e.db.Create(&role).Error)
		existing = role
	}
	require.NoError(t, e.db.Model(user).Association("Roles").Append(&existing))
}

func (e *authorizeTestEnv) issueMCPAccessToken(t *testing.T) string {
	t.Helper()
	var user model.User
	if err := e.db.Where("resource_id = ?", authorizeTestUserID).First(&user).Error; err != nil {
		created := e.createUser(t, authorizeTestUserID, "alice", model.UserStatusActive, false, false)
		user = *created
	}
	e.ensureOrgMemberRole(t, &user)
	e.ensureConsentAccess(t, &user)
	clientID, code := e.issueAuthorizationCode(t)
	ok := e.postForm(t, "/api/mcp/oauth/token", tokenForm(
		clientID, code, authorizeTestVerifier, authorizeTestRedirectURI, authorizeTestResource,
	))
	require.Equal(t, http.StatusOK, ok.Code, ok.Body.String())
	okBody := decodeOAuthJSON(t, ok)
	access, _ := okBody["access_token"].(string)
	require.NotEmpty(t, access)
	return access
}

func (e *authorizeTestEnv) getWithOrg(t *testing.T, path, token, orgID string) *httptest.ResponseRecorder {
	t.Helper()
	req := httptest.NewRequest(http.MethodGet, path, nil)
	req.Host = authorizeTestHost
	if token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}
	if orgID != "" {
		req.Header.Set("X-Scope-OrgID", orgID)
	}
	w := httptest.NewRecorder()
	e.router.ServeHTTP(w, req)
	return w
}

func (e *authorizeTestEnv) postMCPInitialize(t *testing.T, token, orgID string) *httptest.ResponseRecorder {
	t.Helper()
	body := []byte(`{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"cache-test","version":"0"}}}`)
	req := httptest.NewRequest(http.MethodPost, "/api/mcp", bytes.NewReader(body))
	req.Host = authorizeTestHost
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json, text/event-stream")
	if token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}
	if orgID != "" {
		req.Header.Set("X-Scope-OrgID", orgID)
	}
	w := httptest.NewRecorder()
	e.router.ServeHTTP(w, req)
	return w
}

func TestMCPUnauthorizedChallenge(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	w := env.get(t, "/api/mcp", "")
	require.Equal(t, http.StatusUnauthorized, w.Code, w.Body.String())
	challenge := w.Header().Get("WWW-Authenticate")
	require.Contains(t, challenge, "resource_metadata=")
	require.Contains(t, challenge, `scope="mcp"`)
}

func TestMCPAccessTokenCanCallMCP(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	access := env.issueMCPAccessToken(t)

	w := env.get(t, "/api/mcp", access)
	require.NotEqual(t, http.StatusUnauthorized, w.Code, w.Body.String())
	require.NotContains(t, w.Body.String(), "E4011")
}

func TestMCPAccessTokenCannotCallOtherAPI(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	access := env.issueMCPAccessToken(t)

	mcp := env.get(t, "/api/mcp", access)
	require.NotEqual(t, http.StatusUnauthorized, mcp.Code, mcp.Body.String())
	require.NotContains(t, mcp.Body.String(), "E4011")

	other := env.get(t, "/api/authorization/users", access)
	require.Equal(t, http.StatusUnauthorized, other.Code, other.Body.String())
}

func TestMCPConsoleJWTWithoutOrgHeaderWhenMultiOrgDisabled(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	user := env.createUser(t, authorizeTestUserID, "alice", model.UserStatusActive, false, false)
	token := env.loginJWT(t, user)

	w := env.getWithOrg(t, "/api/mcp", token, "")
	require.NotEqual(t, http.StatusUnauthorized, w.Code, w.Body.String())
	require.NotContains(t, w.Body.String(), "E4011")
	require.NotContains(t, w.Body.String(), "Organization not authenticated")
}

func TestMCPInsufficientScope(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	user := env.createUser(t, authorizeTestUserID, "alice", model.UserStatusActive, false, false)
	orgID := authorizeTestOrgID
	role := model.Role{
		Base:           model.Base{ResourceID: authorizeTestOrgRoleID},
		Name:           "org-member",
		OrganizationID: &orgID,
		RoleType:       model.RoleTypeUser,
	}
	require.NoError(t, env.db.Create(&role).Error)
	require.NoError(t, env.db.Model(user).Association("Roles").Append(&role))

	access, _, err := service.NewMCPOAuthService().IssueTokens(context.Background(), service.MCPOAuthGrant{
		UserID:         user.ResourceID,
		ClientID:       "mcp-insufficient-scope-client",
		OrganizationID: authorizeTestOrgID,
		Resource:       authorizeTestResource,
		Scope:          "other",
	})
	require.NoError(t, err)

	w := env.get(t, "/api/mcp", access)
	require.Equal(t, http.StatusForbidden, w.Code, w.Body.String())
	challenge := w.Header().Get("WWW-Authenticate")
	require.Contains(t, challenge, `error="insufficient_scope"`)
}

func TestMCPInvalidTokenChallenge(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	w := env.get(t, "/api/mcp", "not-a-valid-token")
	require.Equal(t, http.StatusUnauthorized, w.Code, w.Body.String())
	challenge := w.Header().Get("WWW-Authenticate")
	require.Contains(t, challenge, "resource_metadata=")
	require.Contains(t, challenge, `scope="mcp"`)
}

func TestMCPAccessTokenRejectedWhenUserDisabled(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	access := env.issueMCPAccessToken(t)
	require.NoError(t, env.db.Model(&model.User{}).Where("resource_id = ?", authorizeTestUserID).
		Update("status", model.UserStatusDisabled).Error)

	w := env.get(t, "/api/mcp", access)
	require.Equal(t, http.StatusUnauthorized, w.Code, w.Body.String())
}

func lockAuthorizeTestUser(t *testing.T, env *authorizeTestEnv) {
	t.Helper()
	require.NoError(t, env.db.Model(&model.User{}).Where("resource_id = ?", authorizeTestUserID).
		Update("locked_until", time.Now().Add(time.Hour)).Error)
	cache.InvalidateUserSessions(context.Background(), env.db, authorizeTestUserID)
}

func TestConsoleSessionStillWorksWhenUserLocked(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	user := env.createUser(t, authorizeTestUserID, "alice", model.UserStatusActive, false, false)
	token := env.loginJWT(t, user)

	before := env.get(t, "/api/authorization/users", token)
	require.Equal(t, http.StatusOK, before.Code, before.Body.String())

	lockAuthorizeTestUser(t, env)

	after := env.get(t, "/api/authorization/users", token)
	require.Equal(t, http.StatusOK, after.Code, after.Body.String())
	require.NotContains(t, after.Body.String(), "E4012")
}

func TestMCPAccessTokenStillWorksWhenUserLocked(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	access := env.issueMCPAccessToken(t)

	before := env.get(t, "/api/mcp", access)
	require.NotEqual(t, http.StatusUnauthorized, before.Code, before.Body.String())

	lockAuthorizeTestUser(t, env)

	after := env.get(t, "/api/mcp", access)
	require.NotEqual(t, http.StatusUnauthorized, after.Code, after.Body.String())
	require.NotContains(t, after.Body.String(), "E4011")
}

func TestMCPRefreshStillWorksWhenUserLocked(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	clientID, code := env.issueAuthorizationCode(t)
	ok := env.postForm(t, "/api/mcp/oauth/token", tokenForm(
		clientID, code, authorizeTestVerifier, authorizeTestRedirectURI, authorizeTestResource,
	))
	require.Equal(t, http.StatusOK, ok.Code, ok.Body.String())
	refresh, _ := decodeOAuthJSON(t, ok)["refresh_token"].(string)
	require.NotEmpty(t, refresh)

	lockAuthorizeTestUser(t, env)

	refreshForm := url.Values{}
	refreshForm.Set("grant_type", "refresh_token")
	refreshForm.Set("refresh_token", refresh)
	refreshForm.Set("client_id", clientID)
	refreshForm.Set("resource", authorizeTestResource)
	refreshed := env.postForm(t, "/api/mcp/oauth/token", refreshForm)
	require.Equal(t, http.StatusOK, refreshed.Code, refreshed.Body.String())
	require.NotEmpty(t, decodeOAuthJSON(t, refreshed)["access_token"])
}

func TestConsentAllowedWhenUserLocked(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	user := env.createUser(t, authorizeTestUserID, "alice", model.UserStatusActive, false, false)
	require.NoError(t, env.db.Model(user).Update("locked_until", time.Now().Add(time.Hour)).Error)

	w := httptest.NewRecorder()
	ctx, _ := gin.CreateTestContext(w)
	ctx.Request = httptest.NewRequest(http.MethodGet, "/api/mcp/oauth/request/unused", nil)
	ctx.Set("user_id", user.ResourceID)
	got, err := NewMCPOAuthController(nil).requireConsentUser(ctx)
	require.NoError(t, err)
	require.Equal(t, user.ResourceID, got.ResourceID)
}

func TestMCPHeaderTokenOrgMismatchRejected(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	middleware.RegisterSettingService(stubSettingService{
		bools: map[model.SettingKey]bool{
			model.SettingSystemEnableMultiOrg: true,
			model.SettingMFAEnforced:          false,
		},
		strings: map[model.SettingKey]string{
			model.SettingSystemDefaultOrganizationID: authorizeTestOrgID,
		},
	})
	otherOrg := model.Organization{
		Base:   model.Base{ResourceID: authorizeTestOtherOrgID},
		Name:   "Other",
		Status: model.OrganizationStatusActive,
	}
	require.NoError(t, env.db.Create(&otherOrg).Error)

	access := env.issueMCPAccessToken(t)
	w := env.getWithOrg(t, "/api/mcp", access, authorizeTestOtherOrgID)
	require.Equal(t, http.StatusUnauthorized, w.Code, w.Body.String())
}

func TestMCPServiceAccountBasicAuthStillWorks(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	user := env.createUser(t, authorizeTestUserID, "alice", model.UserStatusActive, false, false)
	_ = user

	sa := model.ServiceAccount{
		Base:   model.Base{ResourceID: "sa-mcp-auth-000000000000000001"},
		Name:   "mcp-sa",
		Status: model.ServiceAccountStatusActive,
	}
	orgID := authorizeTestOrgID
	sa.OrganizationID = &orgID
	require.NoError(t, env.db.Create(&sa).Error)

	secret := "mcp-sa-secret"
	key := model.ServiceAccountAccessKey{
		Base:             model.Base{ResourceID: "sak-mcp-auth-00000000000000001"},
		Name:             "mcp-key",
		ServiceAccountID: sa.ResourceID,
		AccessKeyID:      "AKMCPTEST0001",
		SecretAccessKey:  util.EncryptString(secret),
		Status:           model.ServiceAccountAccessKeyStatusActive,
	}
	require.NoError(t, env.db.Create(&key).Error)

	req := httptest.NewRequest(http.MethodGet, "/api/mcp", nil)
	req.Host = authorizeTestHost
	req.SetBasicAuth(key.AccessKeyID, secret)
	w := httptest.NewRecorder()
	env.router.ServeHTTP(w, req)
	require.NotEqual(t, http.StatusUnauthorized, w.Code, w.Body.String())
	require.NotContains(t, w.Body.String(), "E4011")
	require.NotContains(t, w.Body.String(), "Organization not authenticated")
}

func TestMCPTwoOrganizationsDoNotShareCachedServer(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	middleware.RegisterSettingService(stubSettingService{
		bools: map[model.SettingKey]bool{
			model.SettingSystemEnableMultiOrg: true,
			model.SettingMFAEnforced:          false,
		},
		strings: map[model.SettingKey]string{
			model.SettingSystemDefaultOrganizationID: authorizeTestOrgID,
		},
	})

	otherOrg := model.Organization{
		Base:   model.Base{ResourceID: authorizeTestOtherOrgID},
		Name:   "Other",
		Status: model.OrganizationStatusActive,
	}
	require.NoError(t, env.db.Create(&otherOrg).Error)

	user := env.createUser(t, authorizeTestUserID, "alice", model.UserStatusActive, false, false)
	adminRole := model.Role{
		Base:     model.Base{ResourceID: "99999999-9999-9999-9999-999999999997"},
		Name:     "admin",
		RoleType: model.RoleTypeSystem,
	}
	require.NoError(t, env.db.Create(&adminRole).Error)
	require.NoError(t, env.db.Model(user).Association("Roles").Append(&adminRole))
	token := env.loginJWT(t, user)

	first := env.postMCPInitialize(t, token, authorizeTestOrgID)
	require.NotEqual(t, http.StatusUnauthorized, first.Code, first.Body.String())
	require.NotContains(t, first.Body.String(), "Organization not authenticated")
	require.Equal(t, http.StatusOK, first.Code, first.Body.String())

	second := env.postMCPInitialize(t, token, authorizeTestOtherOrgID)
	require.NotEqual(t, http.StatusUnauthorized, second.Code, second.Body.String())
	require.NotContains(t, second.Body.String(), "Organization not authenticated")
	require.Equal(t, http.StatusOK, second.Code, second.Body.String())

	servers := getMCPServerCache()
	_, err := servers.Get(context.Background(), user.ResourceID+":"+authorizeTestOrgID)
	require.NoError(t, err, "first organization must have its own cached MCP server")
	_, err = servers.Get(context.Background(), user.ResourceID+":"+authorizeTestOtherOrgID)
	require.NoError(t, err, "second organization must have its own cached MCP server")
	_, err = servers.Get(context.Background(), user.ResourceID)
	require.Error(t, err, "account-only cache key must not be used")
}
