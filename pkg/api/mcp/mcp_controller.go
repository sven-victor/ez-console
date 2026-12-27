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
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"sync"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-kit/log/level"
	"github.com/modelcontextprotocol/go-sdk/mcp"
	"github.com/spf13/viper"
	"github.com/sven-victor/ez-console/pkg/cache"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/service"
	"github.com/sven-victor/ez-console/pkg/toolset"
	"github.com/sven-victor/ez-console/pkg/util"
	"github.com/sven-victor/ez-utils/log"
)

const mcpServerCacheTTL = 10 * time.Minute

// mcpServerCache holds one MCP server per account and organization. The server
// freezes the authorized tool list, so permission changes must invalidate the
// account's organization keys.
var (
	mcpServerCache     *cache.TypedCache[*mcp.Server]
	mcpServerCacheOnce sync.Once
)

func mcpServerCacheKey(accountID, organizationID, grantID string) string {
	if grantID == "" {
		return accountID + ":" + organizationID
	}
	return accountID + ":" + organizationID + ":" + grantID
}

// mcpGinContextKey carries the Gin context across the MCP SDK handler.
// SDK v1.9 wraps the request context, so a type assertion to *gin.Context fails.
type mcpGinContextKey struct{}

func ginContextFromRequest(r *http.Request) (*gin.Context, bool) {
	if r == nil {
		return nil, false
	}
	if ctx, ok := r.Context().Value(mcpGinContextKey{}).(*gin.Context); ok && ctx != nil {
		return ctx, true
	}
	ctx, ok := r.Context().(*gin.Context)
	return ctx, ok
}

// mcpServerLogicalCache invalidates every organization entry for an account ID.
type mcpServerLogicalCache struct {
	servers *cache.TypedCache[*mcp.Server]
}

func (c mcpServerLogicalCache) Clear() { c.servers.Clear() }
func (c mcpServerLogicalCache) GC()    { c.servers.GC() }

func (c mcpServerLogicalCache) InvalidateByKey(ctx context.Context, key string) {
	if key == "*" {
		c.servers.Clear()
		return
	}
	_ = c.servers.Delete(ctx, key)
	c.servers.DeleteByPrefix(key + ":")
}

func getMCPServerCache() *cache.TypedCache[*mcp.Server] {
	mcpServerCacheOnce.Do(func() {
		mcpServerCache = cache.NewTypedCache[*mcp.Server]("mcp_server:", mcpServerCacheTTL, nil, time.Minute)
		cache.RegisterLogicalCache(cache.CacheNameMCPServers, mcpServerLogicalCache{servers: mcpServerCache})
	})
	return mcpServerCache
}

// MCPController handles MCP protocol endpoints
type MCPController struct {
	service     *service.Service
	handler     *mcp.StreamableHTTPHandler
	serverCache *cache.TypedCache[*mcp.Server]
}

// NewMCPController creates a new MCP controller
func NewMCPController(svc *service.Service) *MCPController {
	serviceName := viper.GetString("service_name")
	version := viper.GetString("service.version")
	servers := getMCPServerCache()
	handler := mcp.NewStreamableHTTPHandler(func(r *http.Request) *mcp.Server {
		logger := log.GetContextLogger(r.Context())
		ctx, ok := ginContextFromRequest(r)
		if !ok {
			level.Error(logger).Log("msg", "Failed to get context from request")
			return nil
		}
		accountID := ctx.GetString("service_account_id")
		if accountID == "" {
			accountID = ctx.GetString("user_id")
		}
		if accountID == "" {
			level.Error(logger).Log("msg", "Account not authenticated")
			return nil
		}
		organizationID := ctx.GetString("organization_id")
		if organizationID == "" {
			level.Error(logger).Log("msg", "Organization not authenticated")
			return nil
		}

		grantID := ctx.GetString(mcpOAuthSessionContextKey)
		cacheKey := mcpServerCacheKey(accountID, organizationID, grantID)
		server, err := servers.Get(r.Context(), cacheKey)
		if errors.Is(err, cache.ErrCacheMiss) {
			server = mcp.NewServer(&mcp.Implementation{Name: serviceName, Version: version}, nil)
			var toolSets toolset.ToolSets
			var toolSetErr error
			if svc != nil && svc.BaseService != nil {
				toolSets, toolSetErr = svc.GetAuthorizedToolSets(ctx, organizationID)
			}
			if toolSetErr != nil {
				level.Error(logger).Log("msg", "Failed to get tool sets", "error", toolSetErr)
				return nil
			}
			if allowed, ok := ctx.Get(mcpOAuthAllowedToolsContextKey); ok {
				if tools, ok := allowed.([]model.MCPOAuthAllowedTool); ok {
					toolSets = filterMCPToolSetsByAllowlist(ctx, toolSets, tools)
				}
			}
			tools, toolsErr := exposeMCPTools(ctx, toolSets)
			if toolsErr != nil {
				level.Error(logger).Log("msg", "Failed to expose MCP tools", "error", toolsErr)
			}
			for _, tool := range tools {
				mcp.AddTool[json.RawMessage, any](server, &mcp.Tool{
					Name:        tool.Name,
					Description: tool.Description,
					InputSchema: tool.InputSchema,
				}, func(ctx context.Context, request *mcp.CallToolRequest, input json.RawMessage) (*mcp.CallToolResult, any, error) {
					ctx = mcpToolAuditContext(ctx)
					result, callErr := callExposedMCPTool(ctx, toolSets, tool.Name, input)
					if callErr != nil {
						return nil, nil, callErr
					}

					return &mcp.CallToolResult{Content: []mcp.Content{&mcp.TextContent{Text: result}}}, nil, nil
				})
			}
			if setErr := servers.Set(r.Context(), cacheKey, server); setErr != nil {
				level.Error(logger).Log("msg", "Failed to cache MCP server", "error", setErr)
			}
		} else if err != nil {
			level.Error(logger).Log("msg", "Failed to load MCP server cache", "error", err)
			return nil
		}
		return server
	}, &mcp.StreamableHTTPOptions{Stateless: true})

	return &MCPController{
		service:     svc,
		handler:     handler,
		serverCache: servers,
	}
}

func mcpToolAuditContext(ctx context.Context) context.Context {
	if _, ok := toolset.ToolAuditMetaFrom(ctx); ok {
		return ctx
	}
	ginCtx, ok := ctx.Value(mcpGinContextKey{}).(*gin.Context)
	if !ok || ginCtx == nil {
		return ctx
	}
	meta, ok := service.ToolAuditMetaFromGin(ginCtx, toolset.ToolAuditSourceMCP, "", ginCtx.GetString(mcpOAuthSessionContextKey))
	if !ok {
		return ctx
	}
	return toolset.WithToolAuditMeta(ctx, meta)
}

func mcpRequestWithAuditContext(ctx *gin.Context) *http.Request {
	service.AttachToolAuditMeta(ctx, toolset.ToolAuditSourceMCP, "", ctx.GetString(mcpOAuthSessionContextKey))
	reqCtx := context.WithValue(ctx.Request.Context(), mcpGinContextKey{}, ctx)
	if meta, ok := toolset.ToolAuditMetaFrom(ctx.Request.Context()); ok {
		reqCtx = toolset.WithToolAuditMeta(reqCtx, meta)
	}
	return ctx.Request.WithContext(reqCtx)
}

// RegisterRoutes registers MCP routes
func (c *MCPController) RegisterRoutes(router *gin.RouterGroup) {
	mcpGroup := router.Group("/mcp")
	{
		mcpGroup.Any("", func(ctx *gin.Context) {
			if ctx.GetBool(mcpOAuthAuthenticatedKey) && ctx.GetString(mcpOAuthScopeContextKey) != "mcp" {
				ctx.Header("WWW-Authenticate", middleware.MCPInsufficientScopeChallenge(ctx))
				util.RespondWithError(ctx, util.NewErrorMessage("E4031", "Insufficient scope"))
				return
			}
			organizationID, err := ResolveMCPOrganization(ctx)
			if err != nil {
				if ctx.GetString("user_id") == "" && ctx.GetString("service_account_id") == "" {
					middleware.WriteMCPUnauthorizedChallenge(ctx)
				}
				util.RespondWithError(ctx, err)
				return
			}
			ctx.Set("organization_id", organizationID)
			service.AttachToolAuditMeta(ctx, toolset.ToolAuditSourceMCP, "", ctx.GetString(mcpOAuthSessionContextKey))
			req := mcpRequestWithAuditContext(ctx)
			c.handler.ServeHTTP(ctx.Writer, req)
		})
	}
}
