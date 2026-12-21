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

package mcpapi

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/glebarez/sqlite"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/config"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/ratelimit"
	"github.com/sven-victor/ez-console/pkg/service"
	"gorm.io/gorm"
)

func newDCRTestRouter(t *testing.T) (*gin.Engine, *gorm.DB) {
	t.Helper()
	gin.SetMode(gin.TestMode)

	dsn := fmt.Sprintf("file:mcp-oauth-dcr-%d?mode=memory&cache=shared", time.Now().UnixNano())
	testDB, err := gorm.Open(sqlite.Open(dsn), &gorm.Config{})
	require.NoError(t, err)
	require.NoError(t, testDB.AutoMigrate(&model.MCPOAuthClient{}, &model.MCPOAuthToken{}))

	svc := &service.Service{MCPOAuthService: service.NewMCPOAuthServiceWithDB(testDB)}
	r := gin.New()
	api := r.Group("/api")
	api.Use(middleware.AuthenticationMiddleware())
	NewController(svc).RegisterRoutes(context.Background(), api)
	return r, testDB
}

func TestDCRRegister(t *testing.T) {
	r, testDB := newDCRTestRouter(t)

	body := []byte(`{"client_name":"Inspector","redirect_uris":["http://127.0.0.1:6274/oauth/callback"],"token_endpoint_auth_method":"none","application_type":"native"}`)
	req := httptest.NewRequest(http.MethodPost, "/api/mcp/oauth/register", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	require.Equal(t, http.StatusCreated, w.Code)
	var resp map[string]any
	require.NoError(t, json.Unmarshal(w.Body.Bytes(), &resp))
	clientID, _ := resp["client_id"].(string)
	require.Regexp(t, `^mcp-[A-Z0-9]{32}$`, clientID)
	require.Equal(t, "none", resp["token_endpoint_auth_method"])
	_, hasSecret := resp["client_secret"]
	require.False(t, hasSecret)
	_, hasCode := resp["code"]
	require.False(t, hasCode, "DCR responses must use OAuth JSON, not the console envelope")

	var stored model.MCPOAuthClient
	require.NoError(t, testDB.Where("client_id = ?", clientID).First(&stored).Error)
	require.Equal(t, "Inspector", stored.ClientName)
	require.Equal(t, []string{"http://127.0.0.1:6274/oauth/callback"}, stored.RedirectURIs)

	badBody := []byte(`{"client_name":"Inspector","redirect_uris":["http://example.com/callback"],"token_endpoint_auth_method":"none","application_type":"native"}`)
	badReq := httptest.NewRequest(http.MethodPost, "/api/mcp/oauth/register", bytes.NewReader(badBody))
	badReq.Header.Set("Content-Type", "application/json")
	badW := httptest.NewRecorder()
	r.ServeHTTP(badW, badReq)

	require.Equal(t, http.StatusBadRequest, badW.Code)
	var errResp map[string]any
	require.NoError(t, json.Unmarshal(badW.Body.Bytes(), &errResp))
	require.Equal(t, "invalid_redirect_uri", errResp["error"])
}

func newDCRRateLimitTestRouter(t *testing.T) *gin.Engine {
	t.Helper()
	gin.SetMode(gin.TestMode)

	dsn := fmt.Sprintf("file:mcp-oauth-dcr-rl-%d?mode=memory&cache=shared", time.Now().UnixNano())
	testDB, err := gorm.Open(sqlite.Open(dsn), &gorm.Config{})
	require.NoError(t, err)
	require.NoError(t, testDB.AutoMigrate(&model.MCPOAuthClient{}, &model.MCPOAuthToken{}))

	svc := &service.Service{MCPOAuthService: service.NewMCPOAuthServiceWithDB(testDB)}
	r := gin.New()
	api := r.Group("/api")
	api.Use(middleware.AuthenticationMiddleware())
	api.Use(middleware.RateLimitMiddleware())
	NewController(svc).RegisterRoutes(context.Background(), api)
	return r
}

func TestDCRRegisterRateLimitReturnsOAuthJSON(t *testing.T) {
	ratelimit.ResetCodeRulesForTest()
	t.Cleanup(ratelimit.ResetCodeRulesForTest)

	prev := middleware.GetRateLimiter()
	t.Cleanup(func() { middleware.RegisterRateLimiter(prev) })

	enabled := true
	lim := ratelimit.NewLimiter(
		ratelimit.NewMemoryStore(),
		config.RateLimitConfig{Enabled: &enabled},
		nil,
		func(context.Context) bool { return true },
	)
	middleware.RegisterRateLimiter(lim)

	r := newDCRRateLimitTestRouter(t)
	body := []byte(`{"client_name":"Inspector","redirect_uris":["http://127.0.0.1:6274/oauth/callback"],"token_endpoint_auth_method":"none","application_type":"native"}`)

	// DCR allows burst 10; the 11th request from the same client IP must be limited.
	for i := 0; i < 10; i++ {
		req := httptest.NewRequest(http.MethodPost, "/api/mcp/oauth/register", bytes.NewReader(body))
		req.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		r.ServeHTTP(w, req)
		require.Equal(t, http.StatusCreated, w.Code, "request %d", i+1)
	}

	req := httptest.NewRequest(http.MethodPost, "/api/mcp/oauth/register", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	require.Equal(t, http.StatusTooManyRequests, w.Code)
	var resp map[string]any
	require.NoError(t, json.Unmarshal(w.Body.Bytes(), &resp))
	require.Equal(t, "temporarily_unavailable", resp["error"], "rate-limited DCR responses must use OAuth JSON")
	require.Equal(t, "Rate limit exceeded", resp["error_description"])
	_, hasCode := resp["code"]
	require.False(t, hasCode, "rate-limited DCR responses must not use the console envelope")
	_, hasErr := resp["err"]
	require.False(t, hasErr, "rate-limited DCR responses must not use the console envelope")
}
