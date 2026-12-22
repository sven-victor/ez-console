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
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/model"
)

func TestMCPServerSupportsLegacyAndModernProtocol(t *testing.T) {
	env := newMCPAuthTestEnv(t)
	user := env.createUser(t, authorizeTestUserID, "alice", model.UserStatusActive, false, false)
	token := env.loginJWT(t, user)

	legacyInit := env.postMCPJSON(t, token, map[string]any{
		"jsonrpc": "2.0",
		"id":      1,
		"method":  "initialize",
		"params": map[string]any{
			"protocolVersion": "2025-11-25",
			"capabilities":    map[string]any{},
			"clientInfo":      map[string]any{"name": "legacy-client", "version": "0"},
		},
	}, map[string]string{
		"MCP-Protocol-Version": "2025-11-25",
	})
	require.Equal(t, http.StatusOK, legacyInit.Code, legacyInit.Body.String())
	legacyInitBody := decodeMCPRPC(t, legacyInit.Body.String())
	require.Equal(t, "2025-11-25", legacyInitBody["result"].(map[string]any)["protocolVersion"])

	legacyList := env.postMCPJSON(t, token, map[string]any{
		"jsonrpc": "2.0",
		"id":      2,
		"method":  "tools/list",
		"params":  map[string]any{},
	}, map[string]string{
		"MCP-Protocol-Version": "2025-11-25",
	})
	require.Equal(t, http.StatusOK, legacyList.Code, legacyList.Body.String())
	legacyTools := decodeMCPRPC(t, legacyList.Body.String())["result"].(map[string]any)["tools"].([]any)
	require.NotNil(t, legacyTools)

	discover := env.postMCPJSON(t, token, map[string]any{
		"jsonrpc": "2.0",
		"id":      3,
		"method":  "server/discover",
		"params": map[string]any{
			"_meta": modernMCPMeta(),
		},
	}, map[string]string{
		"MCP-Protocol-Version": "2026-07-28",
		"Mcp-Method":           "server/discover",
	})
	require.Equal(t, http.StatusOK, discover.Code, discover.Body.String())
	discoverResult := decodeMCPRPC(t, discover.Body.String())["result"].(map[string]any)
	supported, _ := discoverResult["supportedVersions"].([]any)
	require.Contains(t, supported, "2026-07-28")
	require.Contains(t, supported, "2025-11-25")

	modernList := env.postMCPJSON(t, token, map[string]any{
		"jsonrpc": "2.0",
		"id":      4,
		"method":  "tools/list",
		"params": map[string]any{
			"_meta": modernMCPMeta(),
		},
	}, map[string]string{
		"MCP-Protocol-Version": "2026-07-28",
		"Mcp-Method":           "tools/list",
	})
	require.Equal(t, http.StatusOK, modernList.Code, modernList.Body.String())
	modernResult := decodeMCPRPC(t, modernList.Body.String())["result"].(map[string]any)
	require.Equal(t, "complete", modernResult["resultType"])
	require.NotNil(t, modernResult["tools"])
}

func modernMCPMeta() map[string]any {
	return map[string]any{
		"io.modelcontextprotocol/protocolVersion":    "2026-07-28",
		"io.modelcontextprotocol/clientInfo":         map[string]any{"name": "modern-client", "version": "0"},
		"io.modelcontextprotocol/clientCapabilities": map[string]any{},
	}
}

func (e *authorizeTestEnv) postMCPJSON(t *testing.T, token string, body map[string]any, headers map[string]string) *httptest.ResponseRecorder {
	t.Helper()
	raw, err := json.Marshal(body)
	require.NoError(t, err)
	req := httptest.NewRequest(http.MethodPost, "/api/mcp", bytes.NewReader(raw))
	req.Host = authorizeTestHost
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json, text/event-stream")
	req.Header.Set("Authorization", "Bearer "+token)
	for key, value := range headers {
		req.Header.Set(key, value)
	}
	w := httptest.NewRecorder()
	e.router.ServeHTTP(w, req)
	return w
}

func decodeMCPRPC(t *testing.T, raw string) map[string]any {
	t.Helper()
	payload := raw
	if strings.Contains(raw, "data:") {
		var chunks []string
		for _, line := range strings.Split(raw, "\n") {
			if strings.HasPrefix(line, "data:") {
				chunks = append(chunks, strings.TrimSpace(strings.TrimPrefix(line, "data:")))
			}
		}
		payload = strings.Join(chunks, "")
	}
	var decoded map[string]any
	require.NoError(t, json.Unmarshal([]byte(payload), &decoded), raw)
	require.Nil(t, decoded["error"], raw)
	return decoded
}
