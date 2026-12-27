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

package api

import (
	"context"

	"github.com/gin-gonic/gin"
	aiapi "github.com/sven-victor/ez-console/pkg/api/ai"
	authorizationapi "github.com/sven-victor/ez-console/pkg/api/authorization"
	fileapi "github.com/sven-victor/ez-console/pkg/api/files"
	inboxapi "github.com/sven-victor/ez-console/pkg/api/inbox"
	mcpapi "github.com/sven-victor/ez-console/pkg/api/mcp"
	searchapi "github.com/sven-victor/ez-console/pkg/api/search"
	statisticsapi "github.com/sven-victor/ez-console/pkg/api/statistics"
	systemapi "github.com/sven-victor/ez-console/pkg/api/system"
	taskapi "github.com/sven-victor/ez-console/pkg/api/task"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/service"
)

type Controller interface {
	RegisterRoutes(ctx context.Context, router *gin.RouterGroup)
}

type ControllerGenerator func(ctx context.Context, svc *service.Service) Controller

var controllers = []ControllerGenerator{
	func(ctx context.Context, svc *service.Service) Controller {
		return authorizationapi.NewController(svc)
	},
	func(ctx context.Context, svc *service.Service) Controller {
		return systemapi.NewController(svc)
	},
	func(ctx context.Context, svc *service.Service) Controller {
		return fileapi.NewController(svc)
	},
	func(ctx context.Context, svc *service.Service) Controller {
		return statisticsapi.NewController(svc)
	},
	func(ctx context.Context, svc *service.Service) Controller {
		return aiapi.NewController(svc)
	},
	func(ctx context.Context, svc *service.Service) Controller {
		return mcpapi.NewController(svc)
	},
	func(ctx context.Context, svc *service.Service) Controller {
		return taskapi.NewTaskController(svc)
	},
	func(ctx context.Context, svc *service.Service) Controller {
		return inboxapi.NewController(svc)
	},
	func(ctx context.Context, svc *service.Service) Controller {
		return searchapi.NewController()
	},
}

// RegisterControllers registers all API controllers to the routing engine.
func RegisterControllers(ctx context.Context, router *gin.Engine, svc *service.Service) {
	if svc != nil && svc.MCPOAuthService != nil {
		middleware.RegisterMCPAccessTokenLookup(func(ctx context.Context, raw string) (*model.MCPOAuthToken, error) {
			return svc.MCPOAuthService.LookupAccessToken(ctx, raw)
		})
	}

	api := router.Group("/api")
	api.Use(middleware.AuthenticationMiddleware())
	api.Use(middleware.RateLimitMiddleware())

	for _, controller := range controllers {
		controller(ctx, svc).RegisterRoutes(ctx, api)
	}
}

// AddControllers adds API controllers.
func AddControllers(controller ...ControllerGenerator) {
	controllers = append(controllers, controller...)
}
