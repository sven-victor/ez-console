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

package systemapi

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/service"
	"github.com/sven-victor/ez-console/pkg/util"
)

// OAuthSettingController OAuth settings controller
type OAuthSettingController struct {
	service *service.Service
}

// NewOAuthSettingController Create OAuth settings controller
func NewOAuthSettingController(service *service.Service) *OAuthSettingController {
	return &OAuthSettingController{service: service}
}

// RegisterRoutes Register routes
func (c *OAuthSettingController) RegisterRoutes(router *gin.RouterGroup) {
	oauth := router.Group("/oauth-settings")
	{
		oauth.GET("", middleware.RequirePermission("system:settings:view"), c.GetOAuthSettings)
		oauth.PUT("", middleware.RequirePermission("system:settings:update"), c.UpdateOAuthSettings)
		oauth.POST("/test", middleware.RequirePermission("system:settings:update"), c.TestOAuthConnection)
		oauth.POST("/test-callback", middleware.RequirePermission("system:settings:update"), c.TestOAuthCallback)
	}
}

// GetOAuthSettings Get OAuth settings
//
//	@Summary		Get OAuth settings
//	@Description	Get OAuth settings
//	@ID             getOauthSettings
//	@Tags			System Settings/OAuth
//	@Accept			json
//	@Produce		json
//	@Success		200	{object}	util.Response[model.OAuthSettings]
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/oauth-settings [get]
func (c *OAuthSettingController) GetOAuthSettings(ctx *gin.Context) {
	settings, err := c.service.GetOAuthSettings(ctx)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}
	settings.ClientSecret = nil
	util.RespondWithSuccess(ctx, http.StatusOK, settings)
}

// UpdateOAuthSettingsRequest updates OAuth settings.
// ClientSecret nil=keep, ""=clear, plaintext=replace.
type UpdateOAuthSettingsRequest struct {
	model.OAuthSettings
	ClientSecret *string `json:"client_secret"`
}

// UpdateOAuthSettings Update OAuth settings
//
//	@Summary		Update OAuth settings
//	@Description	Update OAuth settings
//	@ID             updateOauthSettings
//	@Tags			System Settings/OAuth
//	@Accept			json
//	@Produce		json
//	@Param			request	body		UpdateOAuthSettingsRequest	true	"Update OAuth settings request"
//	@Success		200	{object}	util.Response[model.OAuthSettings]
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/oauth-settings [put]
func (c *OAuthSettingController) UpdateOAuthSettings(ctx *gin.Context) {
	var req UpdateOAuthSettingsRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		util.RespondWithError(ctx, util.NewError("E4002", err))
		return
	}

	existing, err := c.service.GetOAuthSettings(ctx)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	oldDest := util.OAuthSecretDestination(existing.TokenEndpoint, existing.AuthEndpoint)
	newDest := util.OAuthSecretDestination(req.TokenEndpoint, req.AuthEndpoint)
	req.OAuthSettings.ClientSecret = nil
	secret, err := util.ApplyBoundPointerSecret(req.ClientSecret, existing.ClientSecret, oldDest, newDest)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E4001", err))
		return
	}
	req.OAuthSettings.ClientSecret = secret

	err = c.service.AuditLogService.StartAudit(
		ctx,
		"",
		func(auditLog *model.AuditLog) error {
			err := c.service.UpdateOAuthSettings(ctx, &req.OAuthSettings)
			if err != nil {
				return util.ErrorResponse{
					HTTPCode: http.StatusInternalServerError,
					Code:     "E5002",
					Err:      err,
				}
			}

			util.RespondWithSuccess(ctx, http.StatusOK, gin.H{"message": "OAuth settings updated successfully"})
			return nil
		},
		service.WithBeforeFilters(func(auditLog *model.AuditLog) {
			auditLog.Details.OldData = util.RedactSecrets(existing)
			auditLog.Details.NewData = util.RedactSecrets(req)
			auditLog.Action = "system:oauth_settings:update"
			auditLog.ActionName = "Update OAuth settings"
		}),
	)

	if err != nil {
		util.RespondWithError(ctx, err)
	}
}

// TestOAuthConnection Test OAuth connection
//
//	@Summary		Test OAuth connection
//	@Description	Test OAuth connection
//	@ID             testOauthConnection
//	@Tags			System Settings/OAuth
//	@Accept			json
//	@Produce		json
//	@Param			request	body		UpdateOAuthSettingsRequest	true	"Update OAuth settings request"
//	@Success		200	{object}	util.Response[service.OAuthLoginURLResponse]
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/oauth-settings/test [post]
func (c *OAuthSettingController) TestOAuthConnection(ctx *gin.Context) {
	var req UpdateOAuthSettingsRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		util.RespondWithError(ctx, util.NewError("E4002", err))
		return
	}

	existing, err := c.service.GetOAuthSettings(ctx)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	oldDest := util.OAuthSecretDestination(existing.TokenEndpoint, existing.AuthEndpoint)
	newDest := util.OAuthSecretDestination(req.TokenEndpoint, req.AuthEndpoint)
	req.OAuthSettings.ClientSecret = nil
	secret, err := util.ApplyBoundPointerSecret(req.ClientSecret, existing.ClientSecret, oldDest, newDest)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E4001", err))
		return
	}
	if secret == nil {
		req.OAuthSettings.ClientSecret = existing.ClientSecret
	} else {
		req.OAuthSettings.ClientSecret = secret
	}

	resp, err := c.service.TestOAuthConnection(ctx, &req.OAuthSettings)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5004", err))
		return
	}
	util.RespondWithSuccess(ctx, http.StatusOK, resp)
}

// TestOAuthCallback Test OAuth callback
//
//	@Summary		Test OAuth callback
//	@Description	Test OAuth callback
//	@ID             testOauthCallback
//	@Tags			System Settings/OAuth
//	@Accept			json
//	@Produce		json
//	@Param			request	body		service.OAuthCallbackRequest	true	"OAuth callback request"
//	@Success		200	{object}	util.Response[service.TestOAuthCallbackResponse]
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/oauth-settings/test-callback [post]
func (c *OAuthSettingController) TestOAuthCallback(ctx *gin.Context) {
	var req service.OAuthCallbackRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		util.RespondWithError(ctx, util.NewError("E4002", err))
		return
	}
	resp, err := c.service.TestOAuthCallback(ctx, &req)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5005", err))
		return
	}
	util.RespondWithSuccess(ctx, http.StatusOK, resp)
}
