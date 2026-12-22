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
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/service"
	"github.com/sven-victor/ez-console/pkg/util"
)

func (e *authorizeTestEnv) postFormWithAuth(t *testing.T, path, authorization string, form url.Values) *httptest.ResponseRecorder {
	t.Helper()
	req := httptest.NewRequest(http.MethodPost, path, strings.NewReader(form.Encode()))
	req.Host = authorizeTestHost
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	if authorization != "" {
		req.Header.Set("Authorization", authorization)
	}
	w := httptest.NewRecorder()
	e.router.ServeHTTP(w, req)
	return w
}

func TestPublicOAuthRoutesIgnoreStrayAuthorizationHeader(t *testing.T) {
	env := newAuthorizeTestEnv(t)
	stray := "Bearer not-a-console-jwt"

	registerBody := []byte(`{"client_name":"Inspector","redirect_uris":["http://127.0.0.1:6274/oauth/callback"],"token_endpoint_auth_method":"none","application_type":"native"}`)
	registerReq := httptest.NewRequest(http.MethodPost, "/api/mcp/oauth/register", bytes.NewReader(registerBody))
	registerReq.Header.Set("Content-Type", "application/json")
	registerReq.Header.Set("Authorization", stray)
	registerW := httptest.NewRecorder()
	env.router.ServeHTTP(registerW, registerReq)
	require.Equal(t, http.StatusCreated, registerW.Code, registerW.Body.String())
	var registerResp map[string]any
	require.NoError(t, json.Unmarshal(registerW.Body.Bytes(), &registerResp))
	clientID, _ := registerResp["client_id"].(string)
	require.NotEmpty(t, clientID)
	_, hasCode := registerResp["code"]
	require.False(t, hasCode, "register must keep OAuth JSON when Authorization is present")

	authorizeReq := httptest.NewRequest(http.MethodGet, authorizeURL(clientID, authorizeTestRedirectURI, "S256"), nil)
	authorizeReq.Host = authorizeTestHost
	authorizeReq.Header.Set("Authorization", stray)
	authorizeW := httptest.NewRecorder()
	env.router.ServeHTTP(authorizeW, authorizeReq)
	require.Equal(t, http.StatusFound, authorizeW.Code, authorizeW.Body.String())
	require.Contains(t, authorizeW.Header().Get("Location"), "/console/mcp/oauth/authorize?request_id=")
	require.NotContains(t, authorizeW.Body.String(), `"code":"E4011"`)

	issuedClientID, code := env.issueAuthorizationCode(t)
	tokenW := env.postFormWithAuth(t, "/api/mcp/oauth/token", stray, tokenForm(
		issuedClientID, code, authorizeTestVerifier, authorizeTestRedirectURI, authorizeTestResource,
	))
	require.Equal(t, http.StatusOK, tokenW.Code, tokenW.Body.String())
	tokenBody := decodeOAuthJSON(t, tokenW)
	access, _ := tokenBody["access_token"].(string)
	refresh, _ := tokenBody["refresh_token"].(string)
	require.NotEmpty(t, access)
	require.NotEmpty(t, refresh)

	refreshForm := url.Values{}
	refreshForm.Set("grant_type", "refresh_token")
	refreshForm.Set("refresh_token", refresh)
	refreshForm.Set("client_id", issuedClientID)
	refreshForm.Set("resource", authorizeTestResource)
	refreshW := env.postFormWithAuth(t, "/api/mcp/oauth/token", stray, refreshForm)
	require.Equal(t, http.StatusOK, refreshW.Code, refreshW.Body.String())
	refreshBody := decodeOAuthJSON(t, refreshW)
	require.NotEmpty(t, refreshBody["access_token"])

	revokeForm := url.Values{}
	revokeForm.Set("token", access)
	revokeW := env.postFormWithAuth(t, "/api/mcp/oauth/revoke", stray, revokeForm)
	require.Equal(t, http.StatusOK, revokeW.Code, revokeW.Body.String())
	if revokeW.Body.Len() > 0 {
		require.NotContains(t, revokeW.Body.String(), `"code"`)
		require.NotContains(t, revokeW.Body.String(), `"err"`)
	}

	badToken := env.postFormWithAuth(t, "/api/mcp/oauth/token", stray, tokenForm(
		issuedClientID, "missing-code", authorizeTestVerifier, authorizeTestRedirectURI, authorizeTestResource,
	))
	require.Equal(t, http.StatusBadRequest, badToken.Code, badToken.Body.String())
	require.Equal(t, "invalid_grant", decodeOAuthJSON(t, badToken)["error"])

	user := env.createUser(t, "88888888-8888-8888-8888-888888888888", "consent-user", model.UserStatusActive, false, false)
	token := env.loginJWT(t, user)
	approveReq := env.get(t, authorizeURL(clientID, authorizeTestRedirectURI, "S256"), "")
	require.Equal(t, http.StatusFound, approveReq.Code)
	requestID := requestIDFromAuthorizeRedirect(t, approveReq.Header().Get("Location"))

	unauthLookup := env.get(t, "/api/mcp/oauth/request/"+requestID, "")
	require.Equal(t, http.StatusUnauthorized, unauthLookup.Code)
	lookup := env.get(t, "/api/mcp/oauth/request/"+requestID, token)
	require.Equal(t, http.StatusOK, lookup.Code, lookup.Body.String())

	unauthConsent := env.postJSON(t, "/api/mcp/oauth/consent", "", map[string]any{
		"request_id": requestID,
		"approve":    false,
	})
	require.Equal(t, http.StatusUnauthorized, unauthConsent.Code)
}

type failingPasswordExpirySettingService struct {
	stubSettingService
}

func (s failingPasswordExpirySettingService) GetIntSetting(context.Context, model.SettingKey, int) (int, error) {
	return 0, errors.New("settings unavailable")
}

type failingSelectedBoolSettingService struct {
	stubSettingService
	failKey model.SettingKey
}

func (s failingSelectedBoolSettingService) GetBoolSetting(ctx context.Context, key model.SettingKey, defaultValue bool) (bool, error) {
	if key == s.failKey {
		return false, errors.New("settings unavailable")
	}
	return s.stubSettingService.GetBoolSetting(ctx, key, defaultValue)
}

func consentUserErrorCode(t *testing.T, userID string) string {
	t.Helper()
	w := httptest.NewRecorder()
	ctx, _ := gin.CreateTestContext(w)
	ctx.Request = httptest.NewRequest(http.MethodGet, "/api/mcp/oauth/request/unused", nil)
	ctx.Set("user_id", userID)
	_, err := NewMCPOAuthController(nil).requireConsentUser(ctx)
	require.Error(t, err)
	var resp util.ErrorResponse
	require.ErrorAs(t, err, &resp)
	return resp.Code
}

func TestConsentFailsClosedWhenSettingsCannotBeRead(t *testing.T) {
	env := newAuthorizeTestEnv(t)
	user := env.createUser(t, authorizeTestUserID, "alice", model.UserStatusActive, false, false)

	base := stubSettingService{
		bools: map[model.SettingKey]bool{
			model.SettingSystemEnableMultiOrg: false,
			model.SettingMFAEnforced:          false,
		},
		strings: map[model.SettingKey]string{
			model.SettingSystemDefaultOrganizationID: authorizeTestOrgID,
		},
	}

	middleware.RegisterSettingService(failingPasswordExpirySettingService{stubSettingService: base})
	require.Equal(t, "E5001", consentUserErrorCode(t, user.ResourceID))

	middleware.RegisterSettingService(failingSelectedBoolSettingService{stubSettingService: base, failKey: model.SettingMFAEnforced})
	require.Equal(t, "E5001", consentUserErrorCode(t, user.ResourceID))

	oauthUser := env.createUser(t, "99999999-9999-9999-9999-999999999999", "oauth-user", model.UserStatusActive, true, false)
	require.NoError(t, env.db.Model(oauthUser).Update("source", model.UserSourceOAuth).Error)
	middleware.RegisterSettingService(failingSelectedBoolSettingService{
		stubSettingService: stubSettingService{
			bools: map[model.SettingKey]bool{
				model.SettingSystemEnableMultiOrg: false,
				model.SettingMFAEnforced:          true,
			},
			strings: map[model.SettingKey]string{
				model.SettingSystemDefaultOrganizationID: authorizeTestOrgID,
			},
		},
		failKey: model.SettingOAuthMFAEnabled,
	})
	w := httptest.NewRecorder()
	ctx, _ := gin.CreateTestContext(w)
	ctx.Request = httptest.NewRequest(http.MethodGet, "/api/mcp/oauth/request/unused", nil)
	ctx.Request.Header.Set("Authorization", "Bearer "+env.loginJWTWithIssuer(t, oauthUser, middleware.JWTIssuerOAuth))
	ctx.Set("user_id", oauthUser.ResourceID)
	_, err := NewMCPOAuthController(nil).requireConsentUser(ctx)
	require.Error(t, err)
	var resp util.ErrorResponse
	require.ErrorAs(t, err, &resp)
	require.Equal(t, "E5001", resp.Code)
}

type failCreateCodeService struct {
	service.MCPOAuthService
}

func (s failCreateCodeService) CreateAuthorizationCode(context.Context, service.MCPOAuthCodePayload) (string, error) {
	return "", errors.New("code store unavailable")
}

func TestConsentApproveKeepsRequestWhenCodeCreateFails(t *testing.T) {
	authorizeTestOAuthServiceWrap = func(inner service.MCPOAuthService) service.MCPOAuthService {
		return failCreateCodeService{MCPOAuthService: inner}
	}
	t.Cleanup(func() { authorizeTestOAuthServiceWrap = nil })

	env := newAuthorizeTestEnv(t)
	user := env.createUser(t, authorizeTestUserID, "alice", model.UserStatusActive, false, false)
	env.ensureConsentAccess(t, user)
	token := env.loginJWT(t, user)
	clientID := env.registerDCRClient(t)
	approveReq := env.get(t, authorizeURL(clientID, authorizeTestRedirectURI, "S256"), "")
	require.Equal(t, http.StatusFound, approveReq.Code)
	requestID := requestIDFromAuthorizeRedirect(t, approveReq.Header().Get("Location"))

	failed := env.postJSON(t, "/api/mcp/oauth/consent", token, map[string]any{
		"request_id":      requestID,
		"approve":         true,
		"organization_id": authorizeTestOrgID,
		"tools":           defaultConsentTools(),
	})
	require.Equal(t, http.StatusInternalServerError, failed.Code, failed.Body.String())

	lookup := env.get(t, "/api/mcp/oauth/request/"+requestID, token)
	require.Equal(t, http.StatusOK, lookup.Code, lookup.Body.String())
	var lookupBody map[string]any
	require.NoError(t, json.Unmarshal(lookup.Body.Bytes(), &lookupBody))
	require.Equal(t, "0", lookupBody["code"])
}

func TestMCPAccessTokenAndRefreshRejectExpiredPassword(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	access := env.issueMCPAccessToken(t)
	clientID, code := env.issueAuthorizationCode(t)
	ok := env.postForm(t, "/api/mcp/oauth/token", tokenForm(
		clientID, code, authorizeTestVerifier, authorizeTestRedirectURI, authorizeTestResource,
	))
	require.Equal(t, http.StatusOK, ok.Code, ok.Body.String())
	refresh, _ := decodeOAuthJSON(t, ok)["refresh_token"].(string)
	require.NotEmpty(t, refresh)

	middleware.RegisterSettingService(stubSettingService{
		bools: map[model.SettingKey]bool{
			model.SettingSystemEnableMultiOrg: false,
			model.SettingMFAEnforced:          false,
		},
		strings: map[model.SettingKey]string{
			model.SettingSystemDefaultOrganizationID: authorizeTestOrgID,
		},
		ints: map[model.SettingKey]int{
			model.SettingPasswordExpiryDays: 30,
		},
	})
	require.NoError(t, env.db.Model(&model.User{}).Where("resource_id = ?", authorizeTestUserID).
		Update("password_changed_at", time.Now().AddDate(0, 0, -90)).Error)

	mcp := env.get(t, "/api/mcp", access)
	require.Equal(t, http.StatusUnauthorized, mcp.Code, mcp.Body.String())

	refreshForm := url.Values{}
	refreshForm.Set("grant_type", "refresh_token")
	refreshForm.Set("refresh_token", refresh)
	refreshForm.Set("client_id", clientID)
	refreshForm.Set("resource", authorizeTestResource)
	refreshed := env.postForm(t, "/api/mcp/oauth/token", refreshForm)
	require.Equal(t, http.StatusBadRequest, refreshed.Code, refreshed.Body.String())
	require.Equal(t, "invalid_grant", decodeOAuthJSON(t, refreshed)["error"])
}

func TestMCPAccessTokenAllowsLDAPPasswordExpiryException(t *testing.T) {
	env := newMCPAuthTestEnv(t)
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

	user := env.createUser(t, authorizeTestUserID, "alice", model.UserStatusActive, false, false)
	user.Source = model.UserSourceLDAP
	user.LDAPDN = "cn=alice,dc=example,dc=com"
	user.PasswordChangedAt = time.Now().AddDate(0, 0, -90)
	require.NoError(t, env.db.Model(user).Updates(map[string]any{
		"source":              user.Source,
		"ldap_dn":             user.LDAPDN,
		"password_changed_at": user.PasswordChangedAt,
	}).Error)
	env.ensureOrgMemberRole(t, user)

	clientID, code := env.issueAuthorizationCode(t)
	ok := env.postForm(t, "/api/mcp/oauth/token", tokenForm(
		clientID, code, authorizeTestVerifier, authorizeTestRedirectURI, authorizeTestResource,
	))
	require.Equal(t, http.StatusOK, ok.Code, ok.Body.String())
	access, _ := decodeOAuthJSON(t, ok)["access_token"].(string)
	require.NotEmpty(t, access)

	w := env.get(t, "/api/mcp", access)
	require.NotEqual(t, http.StatusUnauthorized, w.Code, w.Body.String())
	require.NotContains(t, w.Body.String(), "E4011")
}
