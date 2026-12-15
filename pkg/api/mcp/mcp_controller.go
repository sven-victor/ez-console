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
	"github.com/sven-victor/ez-console/pkg/service"
	"github.com/sven-victor/ez-console/pkg/util"
	"github.com/sven-victor/ez-utils/log"
)

const mcpServerCacheTTL = 10 * time.Minute

// mcpServerCache holds one MCP server per account. The server freezes the
// authorized tool list, so permission changes must invalidate the account key.
var (
	mcpServerCache     *cache.TypedCache[*mcp.Server]
	mcpServerCacheOnce sync.Once
)

func getMCPServerCache() *cache.TypedCache[*mcp.Server] {
	mcpServerCacheOnce.Do(func() {
		mcpServerCache = cache.NewTypedCache[*mcp.Server]("mcp_server:", mcpServerCacheTTL, nil, time.Minute)
		cache.RegisterLogicalCache(cache.CacheNameMCPServers, mcpServerCache)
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
		ctx, ok := r.Context().(*gin.Context)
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

		server, err := servers.Get(r.Context(), accountID)
		if errors.Is(err, cache.ErrCacheMiss) {
			server = mcp.NewServer(&mcp.Implementation{Name: serviceName, Version: version}, nil)
			toolSets, toolSetErr := svc.GetAuthorizedToolSets(ctx, organizationID)
			if toolSetErr != nil {
				level.Error(logger).Log("msg", "Failed to get tool sets", "error", toolSetErr)
				return nil
			}
			tools, toolsErr := toolSets.GetTools(ctx)
			if toolsErr != nil {
				level.Error(logger).Log("msg", "Failed to get tools", "error", toolsErr)
			}
			for _, tool := range tools {
				mcp.AddTool[json.RawMessage, any](server, &mcp.Tool{
					Name:        tool.Function.Name,
					Description: tool.Function.Description,
					InputSchema: tool.Function.Parameters,
				}, func(ctx context.Context, request *mcp.CallToolRequest, input json.RawMessage) (*mcp.CallToolResult, any, error) {
					result, callErr := toolSets.CallTool(ctx, tool.Function.Name, string(input))
					if callErr != nil {
						return nil, nil, callErr
					}

					return &mcp.CallToolResult{Content: []mcp.Content{&mcp.TextContent{Text: result}}}, nil, nil
				})
			}
			if setErr := servers.Set(r.Context(), accountID, server); setErr != nil {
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

// RegisterRoutes registers MCP routes
func (c *MCPController) RegisterRoutes(router *gin.RouterGroup) {
	mcpGroup := router.Group("/mcp")
	{
		mcpGroup.Any("", func(ctx *gin.Context) {
			organizationID := ctx.GetString("organization_id")
			if organizationID == "" {
				util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
				return
			}
			c.handler.ServeHTTP(ctx.Writer, ctx.Request.WithContext(ctx))
		})
	}
}
