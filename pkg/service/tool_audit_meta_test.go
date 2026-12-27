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
	"context"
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

func TestToolAuditMetaFromGinServiceAccountUsesName(t *testing.T) {
	gin.SetMode(gin.TestMode)
	w := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(w)
	c.Request = httptest.NewRequest(http.MethodPost, "/api/mcp", nil)
	c.Set("service_account_id", "sa-9")
	c.Set("service_account", &model.ServiceAccount{Base: model.Base{ResourceID: "sa-9"}, Name: "audit-mcp-sa"})
	c.Set("organization_id", "org-1")

	meta, ok := ToolAuditMetaFromGin(c, toolset.ToolAuditSourceMCP, "", "grant-3")
	require.True(t, ok)
	require.Equal(t, toolset.ToolAuditActorServiceAccount, meta.ActorType)
	require.Equal(t, "sa-9", meta.UserID)
	require.Equal(t, "audit-mcp-sa", meta.Username)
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

type auditWrapKey struct{}

func chatAuditUser() model.User {
	return model.User{Base: model.Base{ResourceID: "user-1"}, Username: "alice"}
}

func TestWithAIChatToolAuditMetaAssemblesUserFromContext(t *testing.T) {
	ctx := context.WithValue(context.Background(), "user", chatAuditUser())
	ctx = context.WithValue(ctx, "user_id", "user-1")
	ctx = context.WithValue(ctx, "organization_id", "ctx-org")
	ctx = context.WithValue(ctx, "session_id", "login-sess")

	got := withAIChatToolAuditMeta(ctx, "org-1", "chat-sess")
	meta, ok := toolset.ToolAuditMetaFrom(got)
	require.True(t, ok)
	require.Equal(t, toolset.ToolAuditSourceAIChat, meta.Source)
	require.Equal(t, toolset.ToolAuditActorUser, meta.ActorType)
	require.Equal(t, "user-1", meta.UserID)
	require.Equal(t, "alice", meta.Username)
	require.Equal(t, "org-1", meta.OrganizationID)
	require.Equal(t, "chat-sess", meta.SessionID)
	require.Empty(t, meta.IP)
	require.Empty(t, meta.UserAgent)
}

func TestWithAIChatToolAuditMetaAssemblesServiceAccount(t *testing.T) {
	ctx := context.WithValue(context.Background(), "service_account_id", "sa-9")

	got := withAIChatToolAuditMeta(ctx, "org-1", "")
	meta, ok := toolset.ToolAuditMetaFrom(got)
	require.True(t, ok)
	require.Equal(t, toolset.ToolAuditActorServiceAccount, meta.ActorType)
	require.Equal(t, "sa-9", meta.UserID)
	require.Equal(t, "sa-9", meta.Username)
	require.Equal(t, "org-1", meta.OrganizationID)
	require.Empty(t, meta.SessionID)
}

func TestWithAIChatToolAuditMetaAssemblesServiceAccountNameFromGin(t *testing.T) {
	gin.SetMode(gin.TestMode)
	engine := gin.New()
	engine.ContextWithFallback = true
	w := httptest.NewRecorder()
	c := gin.CreateTestContextOnly(w, engine)
	c.Request = httptest.NewRequest(http.MethodPost, "/api/ai/chat", nil)
	c.Set("service_account_id", "sa-9")
	c.Set("service_account", &model.ServiceAccount{Base: model.Base{ResourceID: "sa-9"}, Name: "audit-mcp-sa"})
	c.Set("organization_id", "org-gin")

	got := withAIChatToolAuditMeta(c, "org-1", "chat-sess")
	meta, ok := toolset.ToolAuditMetaFrom(got)
	require.True(t, ok)
	require.Equal(t, toolset.ToolAuditActorServiceAccount, meta.ActorType)
	require.Equal(t, "sa-9", meta.UserID)
	require.Equal(t, "audit-mcp-sa", meta.Username)
	require.Equal(t, "org-1", meta.OrganizationID)
	require.Equal(t, "chat-sess", meta.SessionID)
}

func TestWithAIChatToolAuditMetaSkipsUserIDWithoutUsername(t *testing.T) {
	ctx := context.WithValue(context.Background(), "user_id", "user-1")

	got := withAIChatToolAuditMeta(ctx, "org-1", "chat-sess")
	_, ok := toolset.ToolAuditMetaFrom(got)
	require.False(t, ok)
}

func TestWithAIChatToolAuditMetaKeepsExistingMeta(t *testing.T) {
	existing := toolset.ToolAuditMeta{
		Source:         toolset.ToolAuditSourceAIChat,
		OrganizationID: "org-http",
		ActorType:      toolset.ToolAuditActorUser,
		UserID:         "user-1",
		Username:       "alice",
		IP:             "10.0.0.8",
		UserAgent:      "stream-agent",
		SessionID:      "http-sess",
	}
	ctx := toolset.WithToolAuditMeta(context.Background(), existing)
	ctx = context.WithValue(ctx, "user", chatAuditUser())

	got := withAIChatToolAuditMeta(ctx, "org-1", "other-sess")
	meta, ok := toolset.ToolAuditMetaFrom(got)
	require.True(t, ok)
	require.Equal(t, existing, meta)
}

func TestWithAIChatToolAuditMetaReadsWrappedGinContext(t *testing.T) {
	gin.SetMode(gin.TestMode)
	engine := gin.New()
	engine.ContextWithFallback = true
	w := httptest.NewRecorder()
	c := gin.CreateTestContextOnly(w, engine)
	c.Request = httptest.NewRequest(http.MethodPost, "/api/ai/chat", nil)
	c.Request.Header.Set("User-Agent", "wrap-agent")
	c.Set("user", chatAuditUser())
	c.Set("organization_id", "org-gin")

	wrapped := context.WithValue(c, auditWrapKey{}, "wrap")
	got := withAIChatToolAuditMeta(wrapped, "org-1", "chat-sess")
	meta, ok := toolset.ToolAuditMetaFrom(got)
	require.True(t, ok)
	require.Equal(t, "user-1", meta.UserID)
	require.Equal(t, "alice", meta.Username)
	require.Equal(t, "org-1", meta.OrganizationID)
	require.Equal(t, "chat-sess", meta.SessionID)
	require.Equal(t, "wrap-agent", meta.UserAgent)
	require.NotEmpty(t, meta.IP)
}

func TestWithAIChatToolAuditMetaReusesRequestContextMeta(t *testing.T) {
	gin.SetMode(gin.TestMode)
	w := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(w)
	c.Request = httptest.NewRequest(http.MethodPost, "/api/ai/chat/sessions/http-sess", nil)
	c.Set("user", chatAuditUser())
	c.Set("organization_id", "org-1")
	AttachToolAuditMeta(c, toolset.ToolAuditSourceAIChat, "http-sess", "")

	got := withAIChatToolAuditMeta(c, "org-1", "other-sess")
	meta, ok := toolset.ToolAuditMetaFrom(got)
	require.True(t, ok)
	require.Equal(t, "http-sess", meta.SessionID)
	require.Equal(t, "alice", meta.Username)
}

func TestWithAIChatToolAuditMetaIgnoresBareRequestContext(t *testing.T) {
	gin.SetMode(gin.TestMode)
	w := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(w)
	c.Request = httptest.NewRequest(http.MethodPost, "/api/ai/chat", nil)
	c.Set("user", chatAuditUser())

	got := withAIChatToolAuditMeta(c.Request.Context(), "org-1", "chat-sess")
	_, ok := toolset.ToolAuditMetaFrom(got)
	require.False(t, ok)
}
