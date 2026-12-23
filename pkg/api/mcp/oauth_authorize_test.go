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
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/cache"
	"github.com/sven-victor/ez-console/pkg/config"
	"github.com/sven-victor/ez-console/pkg/db"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/service"
	"github.com/sven-victor/ez-utils/safe"
	"gorm.io/gorm"
)

const (
	authorizeTestHost           = "console.example"
	authorizeTestRedirectURI    = "http://127.0.0.1:6274/oauth/callback"
	authorizeTestChallenge      = "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM"
	authorizeTestResource       = "http://console.example/api/mcp"
	authorizeTestOrgID          = "00000000000000000000000000000000"
	authorizeTestUserID         = "11111111-1111-1111-1111-111111111111"
	authorizeTestUtilsToolSetID = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb"
	authorizeTestAdminRoleID    = "cccccccc-cccc-cccc-cccc-cccccccccccc"
)

type authorizeTestBaseService struct {
	service.SettingService
	service.EmailService
	service.GeoIPService
	service.ToolSetService
	service.InboxService
}

type authorizeTestEnv struct {
	router *gin.Engine
	db     *gorm.DB
}

// authorizeTestOAuthServiceWrap lets a test replace the MCP OAuth service.
var authorizeTestOAuthServiceWrap func(service.MCPOAuthService) service.MCPOAuthService

type stubSettingService struct {
	bools   map[model.SettingKey]bool
	strings map[model.SettingKey]string
	ints    map[model.SettingKey]int
}

func (s stubSettingService) GetIntSetting(_ context.Context, key model.SettingKey, defaultValue int) (int, error) {
	if s.ints != nil {
		if v, ok := s.ints[key]; ok {
			return v, nil
		}
	}
	return defaultValue, nil
}

func (s stubSettingService) GetBoolSetting(_ context.Context, key model.SettingKey, defaultValue bool) (bool, error) {
	if s.bools != nil {
		if v, ok := s.bools[key]; ok {
			return v, nil
		}
	}
	return defaultValue, nil
}

func (s stubSettingService) GetStringSetting(_ context.Context, key model.SettingKey, defaultValue string) (string, error) {
	if s.strings != nil {
		if v, ok := s.strings[key]; ok {
			return v, nil
		}
	}
	return defaultValue, nil
}

func newAuthorizeTestEnv(t *testing.T) *authorizeTestEnv {
	t.Helper()
	gin.SetMode(gin.TestMode)

	dir := t.TempDir()
	dbPath := filepath.Join(dir, "authorize.db")
	cfgPath := filepath.Join(dir, "config.yaml")
	cfgYAML := fmt.Sprintf(`
global:
  encrypt-key: "1234567890abcdef"
database:
  driver: sqlite
  path: %q
jwt:
  algorithm: HS256
  private_key: "mcp-oauth-authorize-test-secret"
tracing:
  service_name: ez-console-test
server:
  root_url: ""
`, dbPath)
	require.NoError(t, os.WriteFile(cfgPath, []byte(cfgYAML), 0o600))
	require.NoError(t, os.Setenv(safe.SecretEnvName, "1234567890abcdef"))

	_, err := config.LoadConfig("ez-console-test", cfgPath)
	require.NoError(t, err)
	require.NoError(t, db.InitDB(context.Background(), config.GetConfig()))
	require.NoError(t, cache.Init(&config.GetConfig().Cache, db.Session))
	service.RegisterSessionDelayedWriteChannels()
	service.RegisterServiceAccountDelayedWriteChannels()

	gdb := db.Session(context.Background())
	require.NoError(t, gdb.AutoMigrate(
		&model.User{},
		&model.Role{},
		&model.Permission{},
		&model.Session{},
		&model.Setting{},
		&model.Organization{},
		&model.EphemeralToken{},
		&model.MCPOAuthClient{},
		&model.MCPOAuthToken{},
		&model.RoleAIToolPermission{},
		&model.ToolSet{},
	))

	settings := stubSettingService{
		bools: map[model.SettingKey]bool{
			model.SettingSystemEnableMultiOrg: false,
			model.SettingMFAEnforced:          false,
		},
		strings: map[model.SettingKey]string{
			model.SettingSystemDefaultOrganizationID: authorizeTestOrgID,
		},
	}
	middleware.RegisterSettingService(settings)

	org := model.Organization{
		Base:   model.Base{ResourceID: authorizeTestOrgID},
		Name:   "Default",
		Status: model.OrganizationStatusActive,
	}
	require.NoError(t, gdb.Create(&org).Error)
	require.NoError(t, gdb.Create(&model.ToolSet{
		Base:           model.Base{ResourceID: authorizeTestUtilsToolSetID},
		OrganizationID: authorizeTestOrgID,
		Name:           "Utils",
		Type:           "utils",
		Status:         model.ToolSetStatusEnabled,
		CreatedBy:      authorizeTestUserID,
	}).Error)

	oauthSvc := service.MCPOAuthService(service.NewMCPOAuthService())
	if authorizeTestOAuthServiceWrap != nil {
		oauthSvc = authorizeTestOAuthServiceWrap(oauthSvc)
	}
	svc := &service.Service{
		MCPOAuthService:     oauthSvc,
		OrganizationService: service.NewOrganizationService(context.Background(), nil),
		BaseService: authorizeTestBaseService{
			SettingService: service.NewSettingService(context.Background()),
			EmailService:   service.NewEmailService(service.NewSettingService(context.Background())),
			GeoIPService:   service.NewGeoIPService(context.Background()),
			ToolSetService: service.NewToolSetService(),
			InboxService:   service.NewInboxService(context.Background()),
		},
	}
	r := gin.New()
	api := r.Group("/api")
	api.Use(middleware.AuthenticationMiddleware())
	NewController(svc).RegisterRoutes(context.Background(), api)
	return &authorizeTestEnv{router: r, db: gdb}
}

func (e *authorizeTestEnv) registerDCRClient(t *testing.T) string {
	t.Helper()
	body := []byte(`{"client_name":"Inspector","redirect_uris":["http://127.0.0.1:6274/oauth/callback"],"token_endpoint_auth_method":"none","application_type":"native"}`)
	req := httptest.NewRequest(http.MethodPost, "/api/mcp/oauth/register", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	e.router.ServeHTTP(w, req)
	require.Equal(t, http.StatusCreated, w.Code, w.Body.String())
	var resp map[string]any
	require.NoError(t, json.Unmarshal(w.Body.Bytes(), &resp))
	clientID, _ := resp["client_id"].(string)
	require.NotEmpty(t, clientID)
	return clientID
}

func (e *authorizeTestEnv) createUser(t *testing.T, id, username, status string, mfaEnforced, mfaEnabled bool) *model.User {
	t.Helper()
	user := &model.User{
		Base:        model.Base{ResourceID: id},
		Username:    username,
		Email:       username + "@example.com",
		FullName:    username,
		Password:    "x",
		Salt:        "x",
		Status:      status,
		Source:      model.UserSourceLocal,
		MFAEnforced: mfaEnforced,
		MFAEnabled:  mfaEnabled,
	}
	require.NoError(t, e.db.Create(user).Error)
	return user
}

func defaultConsentTools() []map[string]any {
	return []map[string]any{
		{"toolset_id": authorizeTestUtilsToolSetID, "tool_name": "now"},
		{"toolset_id": authorizeTestUtilsToolSetID, "tool_name": "sleep"},
		{"toolset_id": authorizeTestUtilsToolSetID, "tool_name": "random_string"},
	}
}

func (e *authorizeTestEnv) ensureConsentAccess(t *testing.T, user *model.User) {
	t.Helper()
	var loaded model.User
	require.NoError(t, e.db.Preload("Roles").Where("resource_id = ?", user.ResourceID).First(&loaded).Error)
	for _, role := range loaded.Roles {
		if role.Name == "admin" {
			return
		}
	}
	if len(loaded.Roles) == 0 {
		role := model.Role{
			Base:     model.Base{ResourceID: authorizeTestAdminRoleID},
			Name:     "admin",
			RoleType: model.RoleTypeSystem,
		}
		var existing model.Role
		if err := e.db.Where("resource_id = ?", authorizeTestAdminRoleID).First(&existing).Error; err != nil {
			require.NoError(t, e.db.Create(&role).Error)
			existing = role
		}
		require.NoError(t, e.db.Model(user).Association("Roles").Append(&existing))
		return
	}
	for _, role := range loaded.Roles {
		for _, tool := range defaultConsentTools() {
			perm := model.RoleAIToolPermission{
				RoleID:         role.ResourceID,
				ToolSetID:      tool["toolset_id"].(string),
				ToolName:       tool["tool_name"].(string),
				OrganizationID: authorizeTestOrgID,
			}
			var existing model.RoleAIToolPermission
			if err := e.db.Where("role_id = ? AND tool_set_id = ? AND tool_name = ?", perm.RoleID, perm.ToolSetID, perm.ToolName).
				First(&existing).Error; err != nil {
				require.NoError(t, e.db.Create(&perm).Error)
			}
		}
	}
}

func (e *authorizeTestEnv) loginJWT(t *testing.T, user *model.User) string {
	t.Helper()
	return e.loginJWTWithIssuer(t, user, middleware.JWTIssuerLogin)
}

func (e *authorizeTestEnv) loginJWTWithIssuer(t *testing.T, user *model.User, issuer middleware.JWTIssuer) string {
	t.Helper()
	token, err := middleware.GenerateToken(context.Background(), issuer, user.ResourceID, user.Username, time.Hour)
	require.NoError(t, err)
	session := &model.Session{
		UserID:       user.ResourceID,
		Token:        safe.NewHash(sha256.New, []byte(token)).HexString(64),
		LastActiveAt: time.Now(),
		ExpiredAt:    time.Now().Add(time.Hour),
		IsValid:      true,
		Source:       user.Source,
	}
	require.NoError(t, e.db.Create(session).Error)
	return token
}

func authorizeURL(clientID, redirectURI, challengeMethod string) string {
	q := url.Values{}
	q.Set("response_type", "code")
	q.Set("client_id", clientID)
	q.Set("redirect_uri", redirectURI)
	q.Set("code_challenge", authorizeTestChallenge)
	q.Set("code_challenge_method", challengeMethod)
	q.Set("resource", authorizeTestResource)
	q.Set("state", "abc")
	return "/api/mcp/oauth/authorize?" + q.Encode()
}

func (e *authorizeTestEnv) get(t *testing.T, path, token string) *httptest.ResponseRecorder {
	t.Helper()
	req := httptest.NewRequest(http.MethodGet, path, nil)
	req.Host = authorizeTestHost
	if token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}
	w := httptest.NewRecorder()
	e.router.ServeHTTP(w, req)
	return w
}

func (e *authorizeTestEnv) postJSON(t *testing.T, path, token string, body any) *httptest.ResponseRecorder {
	t.Helper()
	raw, err := json.Marshal(body)
	require.NoError(t, err)
	req := httptest.NewRequest(http.MethodPost, path, bytes.NewReader(raw))
	req.Host = authorizeTestHost
	req.Header.Set("Content-Type", "application/json")
	if token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}
	w := httptest.NewRecorder()
	e.router.ServeHTTP(w, req)
	return w
}

func requestIDFromAuthorizeRedirect(t *testing.T, location string) string {
	t.Helper()
	require.Contains(t, location, "/console/mcp/oauth/authorize?request_id=")
	u, err := url.Parse(location)
	require.NoError(t, err)
	id := u.Query().Get("request_id")
	require.NotEmpty(t, id)
	return id
}

func TestAuthorizeAndConsent(t *testing.T) {
	env := newAuthorizeTestEnv(t)
	clientID := env.registerDCRClient(t)

	req := httptest.NewRequest(http.MethodGet, "/api/mcp/oauth/authorize?response_type=code&client_id="+clientID+"&redirect_uri="+url.QueryEscape("http://127.0.0.1:6274/oauth/callback")+"&code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM&code_challenge_method=S256&resource="+url.QueryEscape("http://console.example/api/mcp")+"&state=abc", nil)
	req.Host = authorizeTestHost
	w := httptest.NewRecorder()
	env.router.ServeHTTP(w, req)
	require.Equal(t, http.StatusFound, w.Code, w.Body.String())
	require.Contains(t, w.Header().Get("Location"), "/console/mcp/oauth/authorize?request_id=")
	requestID := requestIDFromAuthorizeRedirect(t, w.Header().Get("Location"))

	plain := env.get(t, authorizeURL(clientID, authorizeTestRedirectURI, "plain"), "")
	require.Equal(t, http.StatusFound, plain.Code)
	require.Contains(t, plain.Header().Get("Location"), "/console/mcp/oauth/error")
	require.NotContains(t, plain.Header().Get("Location"), authorizeTestRedirectURI)

	mismatch := env.get(t, authorizeURL(clientID, "http://127.0.0.1:6274/oauth/other", "S256"), "")
	require.Equal(t, http.StatusFound, mismatch.Code)
	require.NotContains(t, mismatch.Header().Get("Location"), "127.0.0.1:6274/oauth/other")
	require.Contains(t, mismatch.Header().Get("Location"), "/console/mcp/oauth/error")

	user := env.createUser(t, authorizeTestUserID, "alice", model.UserStatusActive, false, false)
	env.ensureConsentAccess(t, user)
	token := env.loginJWT(t, user)

	var beforeLookup model.EphemeralToken
	require.NoError(t, env.db.Where("purpose = ?", model.EphemeralTokenMCPOAuthRequest).Order("id DESC").First(&beforeLookup).Error)
	lookup := env.get(t, "/api/mcp/oauth/request/"+requestID, token)
	require.Equal(t, http.StatusOK, lookup.Code, lookup.Body.String())
	var afterLookup model.EphemeralToken
	require.NoError(t, env.db.Where("id = ?", beforeLookup.ID).First(&afterLookup).Error)
	require.Equal(t, beforeLookup.Payload, afterLookup.Payload)
	require.True(t, beforeLookup.UpdatedAt.Equal(afterLookup.UpdatedAt))
	var lookupBody map[string]any
	require.NoError(t, json.Unmarshal(lookup.Body.Bytes(), &lookupBody))
	require.Equal(t, "0", lookupBody["code"])
	lookupData, _ := lookupBody["data"].(map[string]any)
	require.Equal(t, "Inspector", lookupData["client_name"])
	require.Equal(t, authorizeTestRedirectURI, lookupData["redirect_uri"])

	unauthLookup := env.get(t, "/api/mcp/oauth/request/"+requestID, "")
	require.Equal(t, http.StatusUnauthorized, unauthLookup.Code)

	deny := env.postJSON(t, "/api/mcp/oauth/consent", token, map[string]any{
		"request_id": requestID,
		"approve":    false,
	})
	require.Equal(t, http.StatusOK, deny.Code, deny.Body.String())
	var denyBody map[string]any
	require.NoError(t, json.Unmarshal(deny.Body.Bytes(), &denyBody))
	require.Equal(t, "0", denyBody["code"])
	denyData, _ := denyBody["data"].(map[string]any)
	redirectTo, _ := denyData["redirect_to"].(string)
	require.Contains(t, redirectTo, "error=access_denied")
	require.Contains(t, redirectTo, "state=abc")
	require.Contains(t, redirectTo, "iss=")

	approveReq := env.get(t, authorizeURL(clientID, authorizeTestRedirectURI, "S256"), "")
	require.Equal(t, http.StatusFound, approveReq.Code)
	approveRequestID := requestIDFromAuthorizeRedirect(t, approveReq.Header().Get("Location"))

	disabled := env.createUser(t, "22222222-2222-2222-2222-222222222222", "disabled", model.UserStatusActive, false, false)
	disabledToken := env.loginJWT(t, disabled)
	require.NoError(t, env.db.Model(&model.User{}).Where("resource_id = ?", disabled.ResourceID).Update("status", model.UserStatusDisabled).Error)

	disabledConsent := env.postJSON(t, "/api/mcp/oauth/consent", disabledToken, map[string]any{
		"request_id":      approveRequestID,
		"approve":         true,
		"organization_id": authorizeTestOrgID,
	})
	require.NotEqual(t, http.StatusOK, disabledConsent.Code)
	var codeCount int64
	require.NoError(t, env.db.Model(&model.EphemeralToken{}).Where("purpose = ?", model.EphemeralTokenMCPOAuthCode).Count(&codeCount).Error)
	require.Equal(t, int64(0), codeCount)

	mfaUser := env.createUser(t, "33333333-3333-3333-3333-333333333333", "mfa-user", model.UserStatusActive, true, false)
	mfaToken := env.loginJWT(t, mfaUser)
	mfaConsent := env.postJSON(t, "/api/mcp/oauth/consent", mfaToken, map[string]any{
		"request_id":      approveRequestID,
		"approve":         true,
		"organization_id": authorizeTestOrgID,
	})
	require.NotEqual(t, http.StatusOK, mfaConsent.Code)
	require.NoError(t, env.db.Model(&model.EphemeralToken{}).Where("purpose = ?", model.EphemeralTokenMCPOAuthCode).Count(&codeCount).Error)
	require.Equal(t, int64(0), codeCount)

	require.NoError(t, env.db.Model(&model.User{}).Where("resource_id = ?", mfaUser.ResourceID).Updates(map[string]any{
		"mfa_enabled": true,
		"mfa_type":    "totp",
	}).Error)
	_ = cache.Sessions.Delete(context.Background(), safe.NewHash(sha256.New, []byte(mfaToken)).HexString(64))
	mfaToken = env.loginJWT(t, mfaUser)
	require.NoError(t, env.db.Model(&model.User{}).Where("resource_id = ?", mfaUser.ResourceID).Updates(map[string]any{
		"mfa_enabled": true,
		"mfa_type":    "totp",
	}).Error)

	okConsent := env.postJSON(t, "/api/mcp/oauth/consent", token, map[string]any{
		"request_id":      approveRequestID,
		"approve":         true,
		"organization_id": authorizeTestOrgID,
		"tools":           defaultConsentTools(),
	})
	require.Equal(t, http.StatusOK, okConsent.Code, okConsent.Body.String())
	var okBody map[string]any
	require.NoError(t, json.Unmarshal(okConsent.Body.Bytes(), &okBody))
	okData, _ := okBody["data"].(map[string]any)
	okRedirect, _ := okData["redirect_to"].(string)
	require.Contains(t, okRedirect, "code=")
	require.Contains(t, okRedirect, "state=abc")
	require.Contains(t, okRedirect, "iss=")
	require.True(t, strings.HasPrefix(okRedirect, authorizeTestRedirectURI))
	require.NoError(t, env.db.Model(&model.EphemeralToken{}).Where("purpose = ?", model.EphemeralTokenMCPOAuthCode).Count(&codeCount).Error)
	require.Equal(t, int64(1), codeCount)
}

const (
	authorizeTestOtherOrgID = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa"
	authorizeTestOrgUserID  = "44444444-4444-4444-4444-444444444444"
	authorizeTestOrgRoleID  = "55555555-5555-5555-5555-555555555555"
)

func TestConsentMultiOrgSwitchableOrganization(t *testing.T) {
	env := newAuthorizeTestEnv(t)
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

	user := env.createUser(t, authorizeTestOrgUserID, "org-user", model.UserStatusActive, false, false)
	orgID := authorizeTestOrgID
	role := model.Role{
		Base:           model.Base{ResourceID: authorizeTestOrgRoleID},
		Name:           "org-member",
		OrganizationID: &orgID,
		RoleType:       model.RoleTypeUser,
	}
	require.NoError(t, env.db.Create(&role).Error)
	require.NoError(t, env.db.Model(user).Association("Roles").Append(&role))
	// Membership in the other org must not grant consent access; the console
	// switcher uses role-based organizations, not t_user_organizations.
	require.NoError(t, env.db.Model(user).Association("Organizations").Append(&otherOrg))
	env.ensureConsentAccess(t, user)

	clientID := env.registerDCRClient(t)
	token := env.loginJWT(t, user)

	denyReq := env.get(t, authorizeURL(clientID, authorizeTestRedirectURI, "S256"), "")
	require.Equal(t, http.StatusFound, denyReq.Code)
	denyRequestID := requestIDFromAuthorizeRedirect(t, denyReq.Header().Get("Location"))
	denied := env.postJSON(t, "/api/mcp/oauth/consent", token, map[string]any{
		"request_id":      denyRequestID,
		"approve":         true,
		"organization_id": authorizeTestOtherOrgID,
	})
	require.NotEqual(t, http.StatusOK, denied.Code, denied.Body.String())
	var deniedBody map[string]any
	require.NoError(t, json.Unmarshal(denied.Body.Bytes(), &deniedBody))
	require.Equal(t, "E4031", deniedBody["code"])
	var codeCount int64
	require.NoError(t, env.db.Model(&model.EphemeralToken{}).Where("purpose = ?", model.EphemeralTokenMCPOAuthCode).Count(&codeCount).Error)
	require.Equal(t, int64(0), codeCount)

	allowReq := env.get(t, authorizeURL(clientID, authorizeTestRedirectURI, "S256"), "")
	require.Equal(t, http.StatusFound, allowReq.Code)
	allowRequestID := requestIDFromAuthorizeRedirect(t, allowReq.Header().Get("Location"))
	allowed := env.postJSON(t, "/api/mcp/oauth/consent", token, map[string]any{
		"request_id":      allowRequestID,
		"approve":         true,
		"organization_id": authorizeTestOrgID,
		"tools":           defaultConsentTools(),
	})
	require.Equal(t, http.StatusOK, allowed.Code, allowed.Body.String())
	var allowedBody map[string]any
	require.NoError(t, json.Unmarshal(allowed.Body.Bytes(), &allowedBody))
	require.Equal(t, "0", allowedBody["code"])
	allowedData, _ := allowedBody["data"].(map[string]any)
	redirectTo, _ := allowedData["redirect_to"].(string)
	require.Contains(t, redirectTo, "code=")
	require.NoError(t, env.db.Model(&model.EphemeralToken{}).Where("purpose = ?", model.EphemeralTokenMCPOAuthCode).Count(&codeCount).Error)
	require.Equal(t, int64(1), codeCount)
}

func TestConsentLDAPPasswordExpirySkipped(t *testing.T) {
	env := newAuthorizeTestEnv(t)
	middleware.RegisterSettingService(stubSettingService{
		bools: map[model.SettingKey]bool{
			model.SettingSystemEnableMultiOrg:        false,
			model.SettingMFAEnforced:                 false,
			model.SettingLDAPAllowManageUserPassword: false,
		},
		strings: map[model.SettingKey]string{
			model.SettingSystemDefaultOrganizationID: authorizeTestOrgID,
		},
		ints: map[model.SettingKey]int{
			model.SettingPasswordExpiryDays: 30,
		},
	})

	user := env.createUser(t, "66666666-6666-6666-6666-666666666666", "ldap-user", model.UserStatusActive, false, false)
	user.Source = model.UserSourceLDAP
	user.LDAPDN = "cn=ldap-user,dc=example,dc=com"
	user.PasswordChangedAt = time.Now().AddDate(0, 0, -90)
	require.NoError(t, env.db.Model(user).Updates(map[string]any{
		"source":              user.Source,
		"ldap_dn":             user.LDAPDN,
		"password_changed_at": user.PasswordChangedAt,
	}).Error)
	env.ensureConsentAccess(t, user)

	clientID := env.registerDCRClient(t)
	token := env.loginJWT(t, user)
	approveReq := env.get(t, authorizeURL(clientID, authorizeTestRedirectURI, "S256"), "")
	require.Equal(t, http.StatusFound, approveReq.Code)
	requestID := requestIDFromAuthorizeRedirect(t, approveReq.Header().Get("Location"))

	consent := env.postJSON(t, "/api/mcp/oauth/consent", token, map[string]any{
		"request_id":      requestID,
		"approve":         true,
		"organization_id": authorizeTestOrgID,
		"tools":           defaultConsentTools(),
	})
	require.Equal(t, http.StatusOK, consent.Code, consent.Body.String())
	var body map[string]any
	require.NoError(t, json.Unmarshal(consent.Body.Bytes(), &body))
	require.Equal(t, "0", body["code"])
	data, _ := body["data"].(map[string]any)
	redirectTo, _ := data["redirect_to"].(string)
	require.Contains(t, redirectTo, "code=")
}

func TestConsentOAuthIssuerMFANotRequired(t *testing.T) {
	env := newAuthorizeTestEnv(t)
	middleware.RegisterSettingService(stubSettingService{
		bools: map[model.SettingKey]bool{
			model.SettingSystemEnableMultiOrg: false,
			model.SettingMFAEnforced:          true,
			model.SettingOAuthMFAEnabled:      false,
		},
		strings: map[model.SettingKey]string{
			model.SettingSystemDefaultOrganizationID: authorizeTestOrgID,
		},
	})

	user := env.createUser(t, "77777777-7777-7777-7777-777777777777", "oauth-user", model.UserStatusActive, true, false)
	env.ensureConsentAccess(t, user)
	clientID := env.registerDCRClient(t)
	token := env.loginJWTWithIssuer(t, user, middleware.JWTIssuerOAuth)
	approveReq := env.get(t, authorizeURL(clientID, authorizeTestRedirectURI, "S256"), "")
	require.Equal(t, http.StatusFound, approveReq.Code)
	requestID := requestIDFromAuthorizeRedirect(t, approveReq.Header().Get("Location"))

	consent := env.postJSON(t, "/api/mcp/oauth/consent", token, map[string]any{
		"request_id":      requestID,
		"approve":         true,
		"organization_id": authorizeTestOrgID,
		"tools":           defaultConsentTools(),
	})
	require.Equal(t, http.StatusOK, consent.Code, consent.Body.String())
	var body map[string]any
	require.NoError(t, json.Unmarshal(consent.Body.Bytes(), &body))
	require.Equal(t, "0", body["code"])
	data, _ := body["data"].(map[string]any)
	redirectTo, _ := data["redirect_to"].(string)
	require.Contains(t, redirectTo, "code=")
}

func TestConsentToolsAndAllowlistValidation(t *testing.T) {
	env := newAuthorizeTestEnv(t)
	user := env.createUser(t, authorizeTestUserID, "alice", model.UserStatusActive, false, false)
	env.ensureConsentAccess(t, user)
	token := env.loginJWT(t, user)
	clientID := env.registerDCRClient(t)
	approveReq := env.get(t, authorizeURL(clientID, authorizeTestRedirectURI, "S256"), "")
	require.Equal(t, http.StatusFound, approveReq.Code)
	requestID := requestIDFromAuthorizeRedirect(t, approveReq.Header().Get("Location"))

	toolsResp := env.get(t, "/api/mcp/oauth/request/"+requestID+"/tools?organization_id="+authorizeTestOrgID, token)
	require.Equal(t, http.StatusOK, toolsResp.Code, toolsResp.Body.String())
	var toolsBody map[string]any
	require.NoError(t, json.Unmarshal(toolsResp.Body.Bytes(), &toolsBody))
	require.Equal(t, "0", toolsBody["code"])
	data, _ := toolsBody["data"].(map[string]any)
	toolsets, _ := data["toolsets"].([]any)
	require.NotEmpty(t, toolsets)

	empty := env.postJSON(t, "/api/mcp/oauth/consent", token, map[string]any{
		"request_id":      requestID,
		"approve":         true,
		"organization_id": authorizeTestOrgID,
		"tools":           []map[string]any{},
	})
	require.Equal(t, http.StatusBadRequest, empty.Code, empty.Body.String())
	var emptyBody map[string]any
	require.NoError(t, json.Unmarshal(empty.Body.Bytes(), &emptyBody))
	require.Equal(t, "E4001", emptyBody["code"])
	require.Equal(t, "Select at least one tool", emptyBody["err"])

	deniedTool := env.postJSON(t, "/api/mcp/oauth/consent", token, map[string]any{
		"request_id":      requestID,
		"approve":         true,
		"organization_id": authorizeTestOrgID,
		"tools": []map[string]any{
			{"toolset_id": authorizeTestUtilsToolSetID, "tool_name": "not-a-real-tool"},
		},
	})
	require.Equal(t, http.StatusBadRequest, deniedTool.Code, deniedTool.Body.String())
	var deniedBody map[string]any
	require.NoError(t, json.Unmarshal(deniedTool.Body.Bytes(), &deniedBody))
	require.Equal(t, "Selected tool is not allowed", deniedBody["err"])
}
