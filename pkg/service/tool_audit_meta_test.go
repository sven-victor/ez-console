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

package service

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/toolset"
)

func TestToolAuditMetaFromGinUser(t *testing.T) {
	gin.SetMode(gin.TestMode)
	w := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(w)
	c.Request = httptest.NewRequest(http.MethodPost, "/api/ai/chat/sessions/sess-1", nil)
	c.Request.Header.Set("User-Agent", "chat-agent")
	c.Set("user", model.User{Base: model.Base{ResourceID: "user-1"}, Username: "alice"})
	c.Set("organization_id", "org-1")

	meta, ok := ToolAuditMetaFromGin(c, toolset.ToolAuditSourceAIChat, "sess-1", "")
	require.True(t, ok)
	require.Equal(t, toolset.ToolAuditActorUser, meta.ActorType)
	require.Equal(t, "user-1", meta.UserID)
	require.Equal(t, "alice", meta.Username)
	require.Equal(t, "org-1", meta.OrganizationID)
	require.Equal(t, "sess-1", meta.SessionID)
	require.Equal(t, "chat-agent", meta.UserAgent)
}

func TestToolAuditMetaFromGinServiceAccount(t *testing.T) {
	gin.SetMode(gin.TestMode)
	w := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(w)
	c.Request = httptest.NewRequest(http.MethodPost, "/api/mcp", nil)
	c.Set("service_account_id", "sa-9")
	c.Set("organization_id", "org-1")

	meta, ok := ToolAuditMetaFromGin(c, toolset.ToolAuditSourceMCP, "", "grant-3")
	require.True(t, ok)
	require.Equal(t, toolset.ToolAuditActorServiceAccount, meta.ActorType)
	require.Equal(t, "sa-9", meta.UserID)
	require.Equal(t, "sa-9", meta.Username)
	require.Equal(t, "grant-3", meta.MCPSessionID)
}

func TestAttachToolAuditMetaPutsMetaOnRequestContext(t *testing.T) {
	gin.SetMode(gin.TestMode)
	w := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(w)
	c.Request = httptest.NewRequest(http.MethodPost, "/api/mcp", nil)
	c.Set("user", model.User{Base: model.Base{ResourceID: "user-1"}, Username: "alice"})
	c.Set("organization_id", "org-1")

	AttachToolAuditMeta(c, toolset.ToolAuditSourceMCP, "", "grant-1")
	meta, ok := toolset.ToolAuditMetaFrom(c.Request.Context())
	require.True(t, ok)
	require.Equal(t, "user-1", meta.UserID)
	require.Equal(t, "grant-1", meta.MCPSessionID)
	require.Equal(t, toolset.ToolAuditSourceMCP, meta.Source)
}
