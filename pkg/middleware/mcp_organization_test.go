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

package middleware

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/config"
	"github.com/sven-victor/ez-utils/safe"
)

func loadIssuerTestConfig(t *testing.T, rootURL string, trusted []string) {
	t.Helper()
	dir := t.TempDir()
	cfgPath := filepath.Join(dir, "config.yaml")
	trustedYAML := ""
	if len(trusted) > 0 {
		trustedYAML = "  trusted_proxies:\n"
		for _, proxy := range trusted {
			trustedYAML += fmt.Sprintf("    - %q\n", proxy)
		}
	}
	cfgYAML := fmt.Sprintf(`
global:
  encrypt-key: "1234567890abcdef"
database:
  driver: sqlite
  path: %q
jwt:
  algorithm: HS256
  private_key: "mcp-oauth-issuer-test-secret"
server:
  root_url: %q
%s`, filepath.Join(dir, "issuer.db"), rootURL, trustedYAML)
	require.NoError(t, os.WriteFile(cfgPath, []byte(cfgYAML), 0o600))
	require.NoError(t, os.Setenv(safe.SecretEnvName, "1234567890abcdef"))
	_, err := config.LoadConfig("ez-console-issuer-test", cfgPath)
	require.NoError(t, err)
}

func issuerFromRequest(t *testing.T, remoteAddr string, headers map[string]string) string {
	t.Helper()
	gin.SetMode(gin.TestMode)
	w := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(w)
	req := httptest.NewRequest(http.MethodGet, "http://console.example/.well-known/oauth-authorization-server", nil)
	req.Host = "console.example"
	req.RemoteAddr = remoteAddr
	for key, value := range headers {
		req.Header.Set(key, value)
	}
	c.Request = req
	return MCPOAuthIssuer(c)
}

func TestMCPOAuthIssuerIgnoresForwardedHeadersFromUntrustedClient(t *testing.T) {
	loadIssuerTestConfig(t, "", nil)
	got := issuerFromRequest(t, "203.0.113.10:1234", map[string]string{
		"X-Forwarded-Host":  "evil.example, other.example",
		"X-Forwarded-Proto": "https, http",
	})
	require.Equal(t, "http://console.example", got)
}

func TestMCPOAuthIssuerHonorsFirstForwardedValueFromTrustedProxy(t *testing.T) {
	loadIssuerTestConfig(t, "", []string{"192.0.2.0/24"})
	got := issuerFromRequest(t, "192.0.2.1:1234", map[string]string{
		"X-Forwarded-Host":  "public.example, evil.example",
		"X-Forwarded-Proto": "https, http",
	})
	require.Equal(t, "https://public.example", got)
}

func TestMCPOAuthIssuerPrefersRootURL(t *testing.T) {
	loadIssuerTestConfig(t, "https://console.example.com", []string{"192.0.2.0/24"})
	got := issuerFromRequest(t, "192.0.2.1:1234", map[string]string{
		"X-Forwarded-Host":  "evil.example",
		"X-Forwarded-Proto": "http",
	})
	require.Equal(t, "https://console.example.com", got)
}
