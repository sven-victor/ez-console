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
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/toolset"
)

// ToolAuditMetaFromGin builds tool-call audit metadata from the authenticated request.
func ToolAuditMetaFromGin(ctx *gin.Context, source, sessionID, mcpSessionID string) (toolset.ToolAuditMeta, bool) {
	if ctx == nil {
		return toolset.ToolAuditMeta{}, false
	}
	meta := toolset.ToolAuditMeta{
		Source:         source,
		OrganizationID: ctx.GetString("organization_id"),
		IP:             ctx.ClientIP(),
		SessionID:      sessionID,
		MCPSessionID:   mcpSessionID,
	}
	if ctx.Request != nil {
		meta.UserAgent = ctx.Request.UserAgent()
	}
	if userInterface, ok := ctx.Get("user"); ok {
		if user, ok := userInterface.(model.User); ok && user.ResourceID != "" {
			meta.ActorType = toolset.ToolAuditActorUser
			meta.UserID = user.ResourceID
			meta.Username = user.Username
			return meta, true
		}
	}
	if saID := ctx.GetString("service_account_id"); saID != "" {
		meta.ActorType = toolset.ToolAuditActorServiceAccount
		meta.UserID = saID
		meta.Username = serviceAccountAuditUsername(saID, serviceAccountNameFromGin(ctx))
		return meta, true
	}
	return meta, false
}

// AttachToolAuditMeta copies audit metadata onto the Gin request context.
func AttachToolAuditMeta(ctx *gin.Context, source, sessionID, mcpSessionID string) {
	if ctx == nil || ctx.Request == nil {
		return
	}
	meta, ok := ToolAuditMetaFromGin(ctx, source, sessionID, mcpSessionID)
	if !ok {
		return
	}
	ctx.Request = ctx.Request.WithContext(toolset.WithToolAuditMeta(ctx.Request.Context(), meta))
}

// ginContextFrom recovers a Gin context from ctx or a wrapper around it.
func ginContextFrom(ctx context.Context) *gin.Context {
	if ctx == nil {
		return nil
	}
	if ginCtx, ok := ctx.(*gin.Context); ok {
		return ginCtx
	}
	if ginCtx, ok := ctx.Value(gin.ContextKey).(*gin.Context); ok {
		return ginCtx
	}
	return nil
}

// existingToolAuditMeta returns audit metadata already stored on ctx or the Gin request.
func existingToolAuditMeta(ctx context.Context) (toolset.ToolAuditMeta, bool) {
	if meta, ok := toolset.ToolAuditMetaFrom(ctx); ok {
		return meta, true
	}
	if ginCtx := ginContextFrom(ctx); ginCtx != nil && ginCtx.Request != nil {
		return toolset.ToolAuditMetaFrom(ginCtx.Request.Context())
	}
	return toolset.ToolAuditMeta{}, false
}

// toolAuditMetaFromContext builds AI chat audit metadata from a generic context.
// organizationID and sessionID come from the completion call, not the login session.
func toolAuditMetaFromContext(ctx context.Context, organizationID, sessionID string) (toolset.ToolAuditMeta, bool) {
	if ctx == nil {
		return toolset.ToolAuditMeta{}, false
	}
	meta := toolset.ToolAuditMeta{
		Source:         toolset.ToolAuditSourceAIChat,
		OrganizationID: organizationID,
		SessionID:      sessionID,
	}
	if ginCtx := ginContextFrom(ctx); ginCtx != nil {
		meta.IP = ginCtx.ClientIP()
		if ginCtx.Request != nil {
			meta.UserAgent = ginCtx.Request.UserAgent()
		}
		if meta.OrganizationID == "" {
			meta.OrganizationID = ginCtx.GetString("organization_id")
		}
	}
	if meta.OrganizationID == "" {
		if org, _ := ctx.Value("organization_id").(string); org != "" {
			meta.OrganizationID = org
		}
	}

	if user := middleware.GetUserFromContext(ctx); user != nil && user.ResourceID != "" && user.Username != "" {
		meta.ActorType = toolset.ToolAuditActorUser
		meta.UserID = user.ResourceID
		meta.Username = user.Username
		return meta, true
	}
	if saID := serviceAccountIDFromContext(ctx); saID != "" {
		meta.ActorType = toolset.ToolAuditActorServiceAccount
		meta.UserID = saID
		meta.Username = serviceAccountAuditUsername(saID, serviceAccountNameFromContext(ctx))
		return meta, true
	}
	return meta, false
}

func serviceAccountIDFromContext(ctx context.Context) string {
	if ginCtx := ginContextFrom(ctx); ginCtx != nil {
		if saID := ginCtx.GetString("service_account_id"); saID != "" {
			return saID
		}
	}
	saID, _ := ctx.Value("service_account_id").(string)
	return saID
}

func serviceAccountNameFromContext(ctx context.Context) string {
	if ginCtx := ginContextFrom(ctx); ginCtx != nil {
		if name := serviceAccountNameFromGin(ginCtx); name != "" {
			return name
		}
	}
	return serviceAccountName(ctx.Value("service_account"))
}

func serviceAccountNameFromGin(ctx *gin.Context) string {
	if ctx == nil {
		return ""
	}
	if value, ok := ctx.Get("service_account"); ok {
		return serviceAccountName(value)
	}
	return ""
}

func serviceAccountName(value any) string {
	switch account := value.(type) {
	case *model.ServiceAccount:
		if account != nil {
			return account.Name
		}
	case model.ServiceAccount:
		return account.Name
	}
	return ""
}

func serviceAccountAuditUsername(saID, name string) string {
	if trimmed := strings.TrimSpace(name); trimmed != "" {
		return trimmed
	}
	return saID
}

// withAIChatToolAuditMeta attaches AI chat audit metadata when it is missing.
// Existing metadata, including StreamChat request metadata, is preserved.
func withAIChatToolAuditMeta(ctx context.Context, organizationID, sessionID string) context.Context {
	if ctx == nil {
		ctx = context.Background()
	}
	if meta, ok := existingToolAuditMeta(ctx); ok {
		return toolset.WithToolAuditMeta(ctx, meta)
	}
	meta, ok := toolAuditMetaFromContext(ctx, organizationID, sessionID)
	if !ok {
		return ctx
	}
	return toolset.WithToolAuditMeta(ctx, meta)
}
