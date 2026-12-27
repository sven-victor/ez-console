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
	"github.com/gin-gonic/gin"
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
		meta.Username = saID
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
