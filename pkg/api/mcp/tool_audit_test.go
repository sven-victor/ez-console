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
	"context"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/service"
	"github.com/sven-victor/ez-console/pkg/toolset"
)

func TestMCPRequestContextAttachesAuditMeta(t *testing.T) {
	gin.SetMode(gin.TestMode)
	w := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(w)
	c.Request = httptest.NewRequest(http.MethodPost, "/api/mcp", nil)
	c.Request.Header.Set("User-Agent", "mcp-client")
	c.Set("user", model.User{Base: model.Base{ResourceID: "user-1"}, Username: "alice"})
	c.Set("organization_id", "org-1")
	c.Set(mcpOAuthSessionContextKey, "grant-4")

	req := mcpRequestWithAuditContext(c)
	got, ok := ginContextFromRequest(req)
	require.True(t, ok)
	require.Equal(t, c, got)

	meta, ok := toolset.ToolAuditMetaFrom(req.Context())
	require.True(t, ok)
	require.Equal(t, toolset.ToolAuditSourceMCP, meta.Source)
	require.Equal(t, "user-1", meta.UserID)
	require.Equal(t, "org-1", meta.OrganizationID)
	require.Equal(t, "grant-4", meta.MCPSessionID)
	require.Equal(t, "mcp-client", meta.UserAgent)
}

func TestMCPRequestContextUsesServiceAccountName(t *testing.T) {
	gin.SetMode(gin.TestMode)
	w := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(w)
	c.Request = httptest.NewRequest(http.MethodPost, "/api/mcp", nil)
	c.Set("service_account_id", "sa-9")
	c.Set("service_account", &model.ServiceAccount{Base: model.Base{ResourceID: "sa-9"}, Name: "audit-mcp-sa"})
	c.Set("organization_id", "org-1")

	req := mcpRequestWithAuditContext(c)
	meta, ok := toolset.ToolAuditMetaFrom(req.Context())
	require.True(t, ok)
	require.Equal(t, toolset.ToolAuditActorServiceAccount, meta.ActorType)
	require.Equal(t, "sa-9", meta.UserID)
	require.Equal(t, "audit-mcp-sa", meta.Username)
}

func TestAllowlistKeepsBindingAwareAroundAuditingToolSet(t *testing.T) {
	inner := &toolset.UtilsToolSet{}
	audited := service.NewAuditingToolSet(inner, "ts-1")
	sets := toolset.ToolSets{
		"utils1": toolset.NewBindingAwareToolSet(audited, "ts-1", "utils"),
	}
	filtered := filterMCPToolSetsByAllowlist(context.Background(), sets, []model.MCPOAuthAllowedTool{
		{ToolSetID: "ts-1", ToolName: "now"},
	})
	require.Len(t, filtered, 1)
	require.Equal(t, "ts-1", resourceIDOf(filtered["utils1"]))

	_, err := filtered["utils1"].Call(context.Background(), "sleep", `{"seconds":1}`)
	require.Error(t, err)
}
