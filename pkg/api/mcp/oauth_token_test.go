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
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"

	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/model"
)

const authorizeTestVerifier = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"

func (e *authorizeTestEnv) postForm(t *testing.T, path string, form url.Values) *httptest.ResponseRecorder {
	t.Helper()
	req := httptest.NewRequest(http.MethodPost, path, strings.NewReader(form.Encode()))
	req.Host = authorizeTestHost
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	w := httptest.NewRecorder()
	e.router.ServeHTTP(w, req)
	return w
}

func (e *authorizeTestEnv) issueAuthorizationCode(t *testing.T) (clientID, code string) {
	t.Helper()
	clientID = e.registerDCRClient(t)
	var user model.User
	if err := e.db.Where("resource_id = ?", authorizeTestUserID).First(&user).Error; err != nil {
		created := e.createUser(t, authorizeTestUserID, "alice", model.UserStatusActive, false, false)
		user = *created
	}
	e.ensureConsentAccess(t, &user)
	token := e.loginJWT(t, &user)

	approveReq := e.get(t, authorizeURL(clientID, authorizeTestRedirectURI, "S256"), "")
	require.Equal(t, http.StatusFound, approveReq.Code, approveReq.Body.String())
	requestID := requestIDFromAuthorizeRedirect(t, approveReq.Header().Get("Location"))

	consent := e.postJSON(t, "/api/mcp/oauth/consent", token, map[string]any{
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
	u, err := url.Parse(redirectTo)
	require.NoError(t, err)
	code = u.Query().Get("code")
	require.NotEmpty(t, code)
	return clientID, code
}

func tokenForm(clientID, code, verifier, redirectURI, resource string) url.Values {
	form := url.Values{}
	form.Set("grant_type", "authorization_code")
	form.Set("code", code)
	form.Set("code_verifier", verifier)
	form.Set("client_id", clientID)
	form.Set("redirect_uri", redirectURI)
	form.Set("resource", resource)
	return form
}

func decodeOAuthJSON(t *testing.T, w *httptest.ResponseRecorder) map[string]any {
	t.Helper()
	var body map[string]any
	require.NoError(t, json.Unmarshal(w.Body.Bytes(), &body), w.Body.String())
	_, hasCode := body["code"]
	require.False(t, hasCode, "token responses must use OAuth JSON, not the console envelope")
	_, hasErr := body["err"]
	require.False(t, hasErr, "token responses must use OAuth JSON, not the console envelope")
	return body
}

func TestTokenEndpoint(t *testing.T) {
	env := newAuthorizeTestEnv(t)

	wrongClientID, wrongCode := env.issueAuthorizationCode(t)
	wrongVerifier := env.postForm(t, "/api/mcp/oauth/token", tokenForm(
		wrongClientID, wrongCode, "wrong-verifier-value-that-does-not-match", authorizeTestRedirectURI, authorizeTestResource,
	))
	require.Equal(t, http.StatusBadRequest, wrongVerifier.Code, wrongVerifier.Body.String())
	wrongVerifierBody := decodeOAuthJSON(t, wrongVerifier)
	require.Equal(t, "invalid_grant", wrongVerifierBody["error"])

	clientID, code := env.issueAuthorizationCode(t)

	mismatchClient := env.postForm(t, "/api/mcp/oauth/token", tokenForm(
		"mcp-OTHERCLIENTID000000000000000", code, authorizeTestVerifier, authorizeTestRedirectURI, authorizeTestResource,
	))
	require.Equal(t, http.StatusBadRequest, mismatchClient.Code, mismatchClient.Body.String())
	require.Equal(t, "invalid_grant", decodeOAuthJSON(t, mismatchClient)["error"])

	clientID, code = env.issueAuthorizationCode(t)
	mismatchRedirect := env.postForm(t, "/api/mcp/oauth/token", tokenForm(
		clientID, code, authorizeTestVerifier, "http://127.0.0.1:6274/oauth/other", authorizeTestResource,
	))
	require.Equal(t, http.StatusBadRequest, mismatchRedirect.Code, mismatchRedirect.Body.String())
	require.Equal(t, "invalid_grant", decodeOAuthJSON(t, mismatchRedirect)["error"])

	clientID, code = env.issueAuthorizationCode(t)
	mismatchResource := env.postForm(t, "/api/mcp/oauth/token", tokenForm(
		clientID, code, authorizeTestVerifier, authorizeTestRedirectURI, "http://console.example/api/other",
	))
	require.Equal(t, http.StatusBadRequest, mismatchResource.Code, mismatchResource.Body.String())
	require.Equal(t, "invalid_grant", decodeOAuthJSON(t, mismatchResource)["error"])

	clientID, code = env.issueAuthorizationCode(t)
	ok := env.postForm(t, "/api/mcp/oauth/token", tokenForm(
		clientID, code, authorizeTestVerifier, authorizeTestRedirectURI, authorizeTestResource,
	))
	require.Equal(t, http.StatusOK, ok.Code, ok.Body.String())
	okBody := decodeOAuthJSON(t, ok)
	access, _ := okBody["access_token"].(string)
	refresh, _ := okBody["refresh_token"].(string)
	require.NotEmpty(t, access)
	require.NotEmpty(t, refresh)
	require.Equal(t, "Bearer", okBody["token_type"])
	require.Equal(t, float64(3600), okBody["expires_in"])
	require.Equal(t, "mcp", okBody["scope"])
	require.Equal(t, "no-store", ok.Header().Get("Cache-Control"))
	require.Equal(t, "no-cache", ok.Header().Get("Pragma"))

	var session model.Session
	require.NoError(t, env.db.Where("type = ?", model.SessionTypeMCP).Order("id DESC").First(&session).Error)
	require.Equal(t, "192.0.2.1", session.IPAddress)

	reuseCode := env.postForm(t, "/api/mcp/oauth/token", tokenForm(
		clientID, code, authorizeTestVerifier, authorizeTestRedirectURI, authorizeTestResource,
	))
	require.Equal(t, http.StatusBadRequest, reuseCode.Code, reuseCode.Body.String())
	require.Equal(t, "invalid_grant", decodeOAuthJSON(t, reuseCode)["error"])

	refreshForm := url.Values{}
	refreshForm.Set("grant_type", "refresh_token")
	refreshForm.Set("refresh_token", refresh)
	refreshForm.Set("client_id", clientID)
	refreshForm.Set("resource", authorizeTestResource)
	refreshed := env.postForm(t, "/api/mcp/oauth/token", refreshForm)
	require.Equal(t, http.StatusOK, refreshed.Code, refreshed.Body.String())
	refreshedBody := decodeOAuthJSON(t, refreshed)
	newAccess, _ := refreshedBody["access_token"].(string)
	newRefresh, _ := refreshedBody["refresh_token"].(string)
	require.NotEmpty(t, newAccess)
	require.NotEmpty(t, newRefresh)
	require.NotEqual(t, access, newAccess)
	require.NotEqual(t, refresh, newRefresh)
	require.Equal(t, "Bearer", refreshedBody["token_type"])
	require.Equal(t, float64(3600), refreshedBody["expires_in"])
	require.Equal(t, "mcp", refreshedBody["scope"])
	require.Equal(t, "no-store", refreshed.Header().Get("Cache-Control"))
	require.Equal(t, "no-cache", refreshed.Header().Get("Pragma"))

	reuseRefresh := env.postForm(t, "/api/mcp/oauth/token", refreshForm)
	require.Equal(t, http.StatusBadRequest, reuseRefresh.Code, reuseRefresh.Body.String())
	require.Equal(t, "invalid_grant", decodeOAuthJSON(t, reuseRefresh)["error"])

	refreshForm.Set("refresh_token", newRefresh)
	afterReuse := env.postForm(t, "/api/mcp/oauth/token", refreshForm)
	require.Equal(t, http.StatusBadRequest, afterReuse.Code, afterReuse.Body.String())
	require.Equal(t, "invalid_grant", decodeOAuthJSON(t, afterReuse)["error"])
}

func TestRevokeEndpoint(t *testing.T) {
	env := newAuthorizeTestEnv(t)
	clientID, code := env.issueAuthorizationCode(t)
	ok := env.postForm(t, "/api/mcp/oauth/token", tokenForm(
		clientID, code, authorizeTestVerifier, authorizeTestRedirectURI, authorizeTestResource,
	))
	require.Equal(t, http.StatusOK, ok.Code, ok.Body.String())
	okBody := decodeOAuthJSON(t, ok)
	access, _ := okBody["access_token"].(string)
	refresh, _ := okBody["refresh_token"].(string)
	require.NotEmpty(t, access)
	require.NotEmpty(t, refresh)

	revokeForm := url.Values{}
	revokeForm.Set("token", access)
	revoked := env.postForm(t, "/api/mcp/oauth/revoke", revokeForm)
	require.Equal(t, http.StatusOK, revoked.Code, revoked.Body.String())
	if revoked.Body.Len() > 0 {
		_ = decodeOAuthJSON(t, revoked)
	}

	refreshForm := url.Values{}
	refreshForm.Set("grant_type", "refresh_token")
	refreshForm.Set("refresh_token", refresh)
	refreshForm.Set("client_id", clientID)
	refreshForm.Set("resource", authorizeTestResource)
	afterRevoke := env.postForm(t, "/api/mcp/oauth/token", refreshForm)
	require.Equal(t, http.StatusBadRequest, afterRevoke.Code, afterRevoke.Body.String())
	require.Equal(t, "invalid_grant", decodeOAuthJSON(t, afterRevoke)["error"])

	unknown := url.Values{}
	unknown.Set("token", "not-a-real-token")
	unknownRevoke := env.postForm(t, "/api/mcp/oauth/revoke", unknown)
	require.Equal(t, http.StatusOK, unknownRevoke.Code, unknownRevoke.Body.String())
}
