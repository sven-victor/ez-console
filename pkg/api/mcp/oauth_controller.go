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
	"encoding/json"
	"errors"
	"net/http"
	"net/url"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"github.com/sven-victor/ez-console/pkg/config"
	"github.com/sven-victor/ez-console/pkg/db"
	dbdialect "github.com/sven-victor/ez-console/pkg/db/dialect"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/ratelimit"
	"github.com/sven-victor/ez-console/pkg/service"
	"github.com/sven-victor/ez-console/pkg/util"
	"gorm.io/gorm"
)

// dcrRegisterLimit is a conservative anonymous limit for public DCR.
// Rate is 10 requests per minute with burst 10, keyed by client IP.
var dcrRegisterLimit = ratelimit.Limit{
	Rate:   10,
	Period: time.Minute,
	Burst:  10,
}

// MCPOAuthController handles MCP OAuth authorization-server endpoints.
type MCPOAuthController struct {
	service *service.Service
}

// NewMCPOAuthController creates a new MCP OAuth controller.
func NewMCPOAuthController(svc *service.Service) *MCPOAuthController {
	return &MCPOAuthController{service: svc}
}

// RegisterRoutes registers MCP OAuth routes. Authorize, register, token, and revoke are public.
// Request lookup and consent require a console login JWT.
func (c *MCPOAuthController) RegisterRoutes(router *gin.RouterGroup) {
	oauth := router.Group("/mcp/oauth")

	public := oauth.Group("")
	middleware.WithoutAuthentication(public)
	// Public protocol routes ignore Authorization entirely so a stray or invalid
	// credential cannot trigger console JWT validation or the {code,err} envelope.
	public.GET("/authorize", c.Authorize)
	public.POST("/register",
		middleware.RateLimitRoute(http.MethodPost, "/api/mcp/oauth/register", dcrRegisterLimit, model.RateLimitSubjectAnonymous),
		c.RegisterClient,
	)
	public.POST("/token", c.Token)
	public.POST("/revoke", c.Revoke)

	oauth.GET("/request/:request_id", c.GetAuthorizationRequest)
	oauth.GET("/request/:request_id/tools", c.GetConsentTools)
	oauth.POST("/consent", c.Consent)
}

type dcrRegisterRequest struct {
	ClientName              string   `json:"client_name"`
	RedirectURIs            []string `json:"redirect_uris"`
	TokenEndpointAuthMethod string   `json:"token_endpoint_auth_method"`
	ApplicationType         string   `json:"application_type"`
}

type dcrRegisterResponse struct {
	ClientID                string   `json:"client_id"`
	ClientName              string   `json:"client_name,omitempty"`
	RedirectURIs            []string `json:"redirect_uris"`
	TokenEndpointAuthMethod string   `json:"token_endpoint_auth_method"`
	ApplicationType         string   `json:"application_type,omitempty"`
}

type oauthErrorResponse struct {
	Error            string `json:"error"`
	ErrorDescription string `json:"error_description,omitempty"`
}

// RegisterClient handles OAuth 2.0 Dynamic Client Registration.
func (c *MCPOAuthController) RegisterClient(ctx *gin.Context) {
	var req dcrRegisterRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		writeOAuthError(ctx, http.StatusBadRequest, "invalid_client_metadata", "Invalid client metadata")
		return
	}
	if len(req.RedirectURIs) == 0 {
		writeOAuthError(ctx, http.StatusBadRequest, "invalid_redirect_uri", "redirect_uris is required")
		return
	}
	for _, uri := range req.RedirectURIs {
		if !ValidMCPOAuthRedirectURI(uri) {
			writeOAuthError(ctx, http.StatusBadRequest, "invalid_redirect_uri", "Redirect URI is not allowed")
			return
		}
	}
	if req.TokenEndpointAuthMethod != "" && req.TokenEndpointAuthMethod != "none" {
		writeOAuthError(ctx, http.StatusBadRequest, "invalid_client_metadata", "token_endpoint_auth_method must be none")
		return
	}
	if req.ApplicationType != "" && req.ApplicationType != "native" && req.ApplicationType != "web" {
		writeOAuthError(ctx, http.StatusBadRequest, "invalid_client_metadata", "application_type must be native or web")
		return
	}
	if c.service == nil || c.service.MCPOAuthService == nil {
		writeOAuthError(ctx, http.StatusInternalServerError, "server_error", "MCP OAuth service is unavailable")
		return
	}

	client, err := c.service.MCPOAuthService.CreateDCRClient(ctx, req.ClientName, req.RedirectURIs)
	if err != nil {
		if errors.Is(err, service.ErrMCPOAuthInvalidRedirectURI) {
			writeOAuthError(ctx, http.StatusBadRequest, "invalid_redirect_uri", "Redirect URI is not allowed")
			return
		}
		writeOAuthError(ctx, http.StatusInternalServerError, "server_error", "Failed to register client")
		return
	}

	ctx.JSON(http.StatusCreated, dcrRegisterResponse{
		ClientID:                client.ClientID,
		ClientName:              client.ClientName,
		RedirectURIs:            client.RedirectURIs,
		TokenEndpointAuthMethod: "none",
		ApplicationType:         req.ApplicationType,
	})
}

func writeOAuthError(ctx *gin.Context, status int, code, description string) {
	ctx.JSON(status, oauthErrorResponse{
		Error:            code,
		ErrorDescription: description,
	})
}

const (
	mcpOAuthConsentPath = "/console/mcp/oauth/authorize"
	mcpOAuthErrorPath   = "/console/mcp/oauth/error"
)

type authorizationRequestView struct {
	ClientID    string `json:"client_id"`
	ClientName  string `json:"client_name"`
	RedirectURI string `json:"redirect_uri"`
	Scope       string `json:"scope"`
	Resource    string `json:"resource"`
}

type consentRequest struct {
	RequestID      string                      `json:"request_id" binding:"required"`
	Approve        bool                        `json:"approve"`
	OrganizationID string                      `json:"organization_id"`
	Tools          []model.MCPOAuthAllowedTool `json:"tools"`
}

type consentResponse struct {
	RedirectTo string `json:"redirect_to"`
}

// Authorize validates an OAuth authorization request and redirects to the consent page.
func (c *MCPOAuthController) Authorize(ctx *gin.Context) {
	if err := c.validateAuthorizeRequest(ctx); err != nil {
		ctx.Redirect(http.StatusFound, mcpOAuthErrorPath)
		return
	}

	client, err := c.service.MCPOAuthService.ResolveClient(ctx, ctx.Query("client_id"))
	if err != nil {
		ctx.Redirect(http.StatusFound, mcpOAuthErrorPath)
		return
	}
	redirectURI := ctx.Query("redirect_uri")
	if !service.MCPOAuthRedirectURIAllowed(redirectURI, client.RedirectURIs) {
		ctx.Redirect(http.StatusFound, mcpOAuthErrorPath)
		return
	}

	scope := ctx.Query("scope")
	if scope == "" {
		scope = "mcp"
	}
	requestID, err := c.service.MCPOAuthService.CreateAuthorizationRequest(ctx, service.MCPOAuthPendingRequest{
		ClientID:      client.ClientID,
		ClientName:    client.ClientName,
		RedirectURI:   redirectURI,
		State:         ctx.Query("state"),
		CodeChallenge: ctx.Query("code_challenge"),
		Resource:      ctx.Query("resource"),
		Scope:         scope,
	})
	if err != nil {
		ctx.Redirect(http.StatusFound, mcpOAuthErrorPath)
		return
	}
	ctx.Redirect(http.StatusFound, mcpOAuthConsentPath+"?request_id="+url.QueryEscape(requestID))
}

func (c *MCPOAuthController) validateAuthorizeRequest(ctx *gin.Context) error {
	if c.service == nil || c.service.MCPOAuthService == nil {
		return errors.New("MCP OAuth service is unavailable")
	}
	if ctx.Query("response_type") != "code" {
		return errors.New("response_type must be code")
	}
	if ctx.Query("client_id") == "" {
		return errors.New("client_id is required")
	}
	if ctx.Query("redirect_uri") == "" {
		return errors.New("redirect_uri is required")
	}
	if ctx.Query("code_challenge") == "" {
		return errors.New("code_challenge is required")
	}
	if ctx.Query("code_challenge_method") != "S256" {
		return errors.New("code_challenge_method must be S256")
	}
	issuer := MCPOAuthIssuer(ctx)
	if ctx.Query("resource") != issuer+"/api/mcp" {
		return errors.New("resource is invalid")
	}
	if scope := ctx.Query("scope"); scope != "" && scope != "mcp" {
		return errors.New("scope is invalid")
	}
	return nil
}

// GetAuthorizationRequest returns the pending authorize request for the consent page.
//
//	@Summary		Get MCP OAuth authorization request
//	@Description	Returns the pending MCP OAuth authorization request for the consent page. Requires a console login JWT.
//	@ID				getMCPOAuthAuthorizationRequest
//	@Tags			MCP/OAuth
//	@Accept			json
//	@Produce		json
//	@Param			request_id	path		string	true	"Authorization request ID"
//	@Success		200			{object}	util.Response[authorizationRequestView]
//	@Failure		401			{object}	util.ErrorResponse
//	@Failure		404			{object}	util.ErrorResponse
//	@Router			/api/mcp/oauth/request/{request_id} [get]
//	@Security		ApiKeyAuth
func (c *MCPOAuthController) GetAuthorizationRequest(ctx *gin.Context) {
	if _, err := c.requireConsentUser(ctx); err != nil {
		util.RespondWithError(ctx, err)
		return
	}
	if c.service == nil || c.service.MCPOAuthService == nil {
		util.RespondWithError(ctx, util.NewErrorMessage("E5001", "MCP OAuth service is unavailable"))
		return
	}
	pending, err := c.service.MCPOAuthService.GetAuthorizationRequest(ctx, ctx.Param("request_id"))
	if err != nil {
		respondMCPOAuthRequestError(ctx, err)
		return
	}
	util.RespondWithSuccess(ctx, http.StatusOK, authorizationRequestView{
		ClientID:    pending.ClientID,
		ClientName:  pending.ClientName,
		RedirectURI: pending.RedirectURI,
		Scope:       pending.Scope,
		Resource:    pending.Resource,
	})
}

// GetConsentTools returns the tools the signed-in user may grant for the selected organization.
//
//	@Summary		List MCP OAuth consent tools
//	@Description	Returns the current user's role-allowed tools for the selected organization. Requires a console login JWT.
//	@ID				getMCPOAuthConsentTools
//	@Tags			MCP/OAuth
//	@Accept			json
//	@Produce		json
//	@Param			request_id		path		string	true	"Authorization request ID"
//	@Param			organization_id	query		string	false	"Organization ID"
//	@Success		200				{object}	util.Response[consentToolsResponse]
//	@Failure		401				{object}	util.ErrorResponse
//	@Failure		404				{object}	util.ErrorResponse
//	@Router			/api/mcp/oauth/request/{request_id}/tools [get]
//	@Security		ApiKeyAuth
func (c *MCPOAuthController) GetConsentTools(ctx *gin.Context) {
	if _, err := c.requireConsentUser(ctx); err != nil {
		util.RespondWithError(ctx, err)
		return
	}
	if c.service == nil || c.service.MCPOAuthService == nil {
		util.RespondWithError(ctx, util.NewErrorMessage("E5001", "MCP OAuth service is unavailable"))
		return
	}
	if _, err := c.service.MCPOAuthService.GetAuthorizationRequest(ctx, ctx.Param("request_id")); err != nil {
		respondMCPOAuthRequestError(ctx, err)
		return
	}
	orgID, err := c.resolveConsentOrganization(ctx, ctx.Query("organization_id"))
	if err != nil {
		util.RespondWithError(ctx, err)
		return
	}
	tools, err := c.authorizedConsentTools(ctx, orgID)
	if err != nil {
		util.RespondWithError(ctx, err)
		return
	}
	util.RespondWithSuccess(ctx, http.StatusOK, consentToolsResponse{ToolSets: tools})
}

// Consent records the user's approval or denial of an MCP OAuth authorization request.
//
//	@Summary		Submit MCP OAuth consent
//	@Description	Approves or denies a pending MCP OAuth authorization request. Requires a console login JWT. Approve requires organization_id.
//	@ID				submitMCPOAuthConsent
//	@Tags			MCP/OAuth
//	@Accept			json
//	@Produce		json
//	@Param			request	body		consentRequest	true	"Consent decision"
//	@Success		200		{object}	util.Response[consentResponse]
//	@Failure		400		{object}	util.ErrorResponse
//	@Failure		401		{object}	util.ErrorResponse
//	@Failure		403		{object}	util.ErrorResponse
//	@Router			/api/mcp/oauth/consent [post]
//	@Security		ApiKeyAuth
func (c *MCPOAuthController) Consent(ctx *gin.Context) {
	user, err := c.requireConsentUser(ctx)
	if err != nil {
		util.RespondWithError(ctx, err)
		return
	}
	var req consentRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Invalid consent request"))
		return
	}
	if c.service == nil || c.service.MCPOAuthService == nil {
		util.RespondWithError(ctx, util.NewErrorMessage("E5001", "MCP OAuth service is unavailable"))
		return
	}

	pending, err := c.service.MCPOAuthService.GetAuthorizationRequest(ctx, req.RequestID)
	if err != nil {
		respondMCPOAuthRequestError(ctx, err)
		return
	}

	issuer := MCPOAuthIssuer(ctx)
	if !req.Approve {
		if _, err := c.service.MCPOAuthService.ConsumeAuthorizationRequest(ctx, req.RequestID); err != nil {
			respondMCPOAuthRequestError(ctx, err)
			return
		}
		util.RespondWithSuccess(ctx, http.StatusOK, consentResponse{
			RedirectTo: mcpOAuthClientRedirect(pending.RedirectURI, url.Values{
				"error": {"access_denied"},
				"state": {pending.State},
				"iss":   {issuer},
			}),
		})
		return
	}

	orgID, err := c.resolveConsentOrganization(ctx, req.OrganizationID)
	if err != nil {
		util.RespondWithError(ctx, err)
		return
	}
	allowed, err := c.authorizedConsentTools(ctx, orgID)
	if err != nil {
		util.RespondWithError(ctx, err)
		return
	}
	selected, err := validateConsentTools(req.Tools, flattenConsentTools(allowed))
	if err != nil {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", err.Error()))
		return
	}
	// Create the authorization code before consuming the pending request so a
	// code-store failure leaves the same request_id retryable. Consume only
	// after the code exists so a successful issue cannot be replayed.
	code, err := c.service.MCPOAuthService.CreateAuthorizationCode(ctx, service.MCPOAuthCodePayload{
		UserID:         user.ResourceID,
		ClientID:       pending.ClientID,
		RedirectURI:    pending.RedirectURI,
		CodeChallenge:  pending.CodeChallenge,
		OrganizationID: orgID,
		Resource:       pending.Resource,
		Scope:          pending.Scope,
		ClientName:     pending.ClientName,
		AllowedTools:   selected,
	})
	if err != nil {
		util.RespondWithError(ctx, util.NewErrorMessage("E5001", "Failed to create authorization code", err))
		return
	}
	consumed, err := c.service.MCPOAuthService.ConsumeAuthorizationRequest(ctx, req.RequestID)
	if err != nil {
		_, _ = consumeMCPOAuthAuthorizationCode(ctx, code)
		respondMCPOAuthRequestError(ctx, err)
		return
	}
	util.RespondWithSuccess(ctx, http.StatusOK, consentResponse{
		RedirectTo: mcpOAuthClientRedirect(consumed.RedirectURI, url.Values{
			"code":  {code},
			"state": {consumed.State},
			"iss":   {issuer},
		}),
	})
}

func (c *MCPOAuthController) requireConsentUser(ctx *gin.Context) (*model.User, error) {
	userID := middleware.GetUserIDFromContext(ctx)
	if userID == "" {
		return nil, util.NewErrorMessage("E4011", "Unauthorized")
	}
	var user model.User
	if err := db.Session(ctx).Where("resource_id = ?", userID).First(&user).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, util.NewErrorMessage("E4012", "User not found")
		}
		return nil, util.NewErrorMessage("E5001", "Failed to load user", err)
	}
	if user.Status == model.UserStatusDisabled {
		return nil, util.NewErrorMessage("E4012", "User is disabled")
	}
	if user.IsLocked() && user.Status != model.UserStatusPasswordExpired {
		return nil, util.NewErrorMessage("E4012", "User is disabled")
	}
	if user.Status == model.UserStatusPendingActivation || user.Status == model.UserStatusDeleted {
		return nil, util.NewErrorMessage("E4012", "User is disabled")
	}

	settings := middleware.GetSettingService()
	if settings == nil {
		return nil, util.NewErrorMessage("E5001", "System configuration error")
	}
	passwordExpiryDays, err := settings.GetIntSetting(ctx, model.SettingPasswordExpiryDays, 0)
	if err != nil {
		return nil, util.NewErrorMessage("E5001", "System configuration error", err)
	}
	if user.IsLDAPUser() {
		allowChangePassword, ldapErr := settings.GetBoolSetting(ctx, model.SettingLDAPAllowManageUserPassword, false)
		if ldapErr != nil {
			return nil, util.NewErrorMessage("E5001", "System configuration error", ldapErr)
		}
		if !allowChangePassword {
			passwordExpiryDays = 0
		}
	}
	mfaEnforced := user.MFAEnforced
	globalMFA, err := settings.GetBoolSetting(ctx, model.SettingMFAEnforced, false)
	if err != nil {
		return nil, util.NewErrorMessage("E5001", "System configuration error", err)
	}
	if globalMFA {
		mfaEnforced = true
	}
	if mfaEnforced && consentJWTIssuer(ctx) == string(middleware.JWTIssuerOAuth) {
		oauthMFAEnabled, oauthErr := settings.GetBoolSetting(ctx, model.SettingOAuthMFAEnabled, false)
		if oauthErr != nil {
			return nil, util.NewErrorMessage("E5001", "System configuration error", oauthErr)
		}
		mfaEnforced = oauthMFAEnabled
	}
	if user.Source != model.UserSourceOAuth && (user.Status == model.UserStatusPasswordExpired || user.IsPasswordExpired(passwordExpiryDays)) {
		return nil, util.NewErrorMessage("E4012", "Password expired")
	}
	if mfaEnforced && !user.MFAEnabled {
		return nil, util.NewErrorMessage("E4012", "MFA is required")
	}
	return &user, nil
}

// consentJWTIssuer returns the issuer of the console JWT already accepted by auth middleware.
func consentJWTIssuer(ctx *gin.Context) string {
	authHeader := ctx.GetHeader("Authorization")
	scheme, tokenString, ok := strings.Cut(authHeader, " ")
	if !ok || scheme != "Bearer" || tokenString == "" {
		return ""
	}
	cfg := config.GetConfig()
	if cfg == nil {
		return ""
	}
	token, err := cfg.JWT.ParseWithClaims(tokenString, jwt.MapClaims{})
	if err != nil {
		return ""
	}
	claims, ok := token.Claims.(jwt.MapClaims)
	if !ok {
		return ""
	}
	issuer, _ := claims.GetIssuer()
	return issuer
}

func (c *MCPOAuthController) resolveConsentOrganization(ctx *gin.Context, postedOrgID string) (string, error) {
	settings := middleware.GetSettingService()
	if settings == nil {
		return "", util.NewErrorMessage("E5001", "System configuration error")
	}
	multiOrg, err := settings.GetBoolSetting(ctx, model.SettingSystemEnableMultiOrg, false)
	if err != nil {
		return "", util.NewErrorMessage("E5001", "System configuration error", err)
	}
	defaultOrgID := model.DefaultOrganizationID
	if orgID, orgErr := settings.GetStringSetting(ctx, model.SettingSystemDefaultOrganizationID, model.DefaultOrganizationID); orgErr != nil {
		return "", util.NewErrorMessage("E5001", "System configuration error", orgErr)
	} else if orgID != "" {
		defaultOrgID = orgID
	}
	if !multiOrg {
		if err := requireActiveOrganization(ctx, defaultOrgID); err != nil {
			return "", err
		}
		return defaultOrgID, nil
	}
	if postedOrgID == "" {
		return "", util.NewErrorMessage("E4001", "organization_id is required")
	}
	if err := requireActiveOrganization(ctx, postedOrgID); err != nil {
		return "", err
	}
	roles := middleware.GetRolesFromContext(ctx)
	if middleware.UserIsGlobalAdmin(roles) || middleware.UserCanSwitchToOrganization(roles, postedOrgID) {
		return postedOrgID, nil
	}
	return "", util.NewErrorMessage("E4031", "Organization is not available for this user")
}

var (
	errSelectAtLeastOneTool   = errors.New("Select at least one tool")
	errSelectedToolNotAllowed = errors.New("Selected tool is not allowed")
)

func (c *MCPOAuthController) authorizedConsentTools(ctx *gin.Context, organizationID string) ([]consentToolSetView, error) {
	if c.service == nil || c.service.BaseService == nil {
		return nil, util.NewErrorMessage("E5001", "Toolset service is unavailable")
	}
	sets, err := c.service.GetAuthorizedToolSets(ctx, organizationID)
	if err != nil {
		return nil, util.NewErrorMessage("E5001", "Failed to list authorized tools", err)
	}
	return listConsentTools(ctx, sets), nil
}

func requireActiveOrganization(ctx *gin.Context, orgID string) error {
	org, err := middleware.LoadOrganization(ctx, orgID)
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return util.NewErrorMessage("E4001", "Organization not found")
		}
		return util.NewErrorMessage("E5001", "Failed to load organization", err)
	}
	if org.ResourceID == "" || !org.IsActive() {
		return util.NewErrorMessage("E4001", "Organization is disabled")
	}
	return nil
}

type tokenSuccessResponse struct {
	AccessToken  string `json:"access_token"`
	TokenType    string `json:"token_type"`
	ExpiresIn    int    `json:"expires_in"`
	RefreshToken string `json:"refresh_token"`
	Scope        string `json:"scope"`
}

const mcpOAuthAccessExpiresIn = 3600

// Token exchanges an authorization code or refresh token for an MCP token pair.
func (c *MCPOAuthController) Token(ctx *gin.Context) {
	if c.service == nil || c.service.MCPOAuthService == nil {
		writeOAuthError(ctx, http.StatusInternalServerError, "server_error", "MCP OAuth service is unavailable")
		return
	}
	switch ctx.PostForm("grant_type") {
	case "authorization_code":
		c.tokenAuthorizationCode(ctx)
	case "refresh_token":
		c.tokenRefresh(ctx)
	case "":
		writeOAuthError(ctx, http.StatusBadRequest, "invalid_request", "grant_type is required")
	default:
		writeOAuthError(ctx, http.StatusBadRequest, "unsupported_grant_type", "grant_type is not supported")
	}
}

func (c *MCPOAuthController) tokenAuthorizationCode(ctx *gin.Context) {
	code := ctx.PostForm("code")
	verifier := ctx.PostForm("code_verifier")
	clientID := ctx.PostForm("client_id")
	redirectURI := ctx.PostForm("redirect_uri")
	resource := ctx.PostForm("resource")
	if code == "" || verifier == "" || clientID == "" || redirectURI == "" || resource == "" {
		writeOAuthError(ctx, http.StatusBadRequest, "invalid_request", "code, code_verifier, client_id, redirect_uri, and resource are required")
		return
	}

	payload, err := consumeMCPOAuthAuthorizationCode(ctx, code)
	if err != nil {
		writeOAuthError(ctx, http.StatusBadRequest, "invalid_grant", "Authorization code is invalid or expired")
		return
	}
	if payload.ClientID != clientID || payload.RedirectURI != redirectURI || payload.Resource != resource {
		writeOAuthError(ctx, http.StatusBadRequest, "invalid_grant", "Authorization code binding does not match the token request")
		return
	}
	if !VerifyPKCES256(verifier, payload.CodeChallenge) {
		writeOAuthError(ctx, http.StatusBadRequest, "invalid_grant", "PKCE verification failed")
		return
	}

	scope := payload.Scope
	if scope == "" {
		scope = "mcp"
	}
	access, refresh, err := c.service.MCPOAuthService.IssueTokens(ctx, service.MCPOAuthGrant{
		UserID:         payload.UserID,
		ClientID:       payload.ClientID,
		OrganizationID: payload.OrganizationID,
		Resource:       payload.Resource,
		Scope:          scope,
		ClientName:     payload.ClientName,
		IPAddress:      ctx.ClientIP(),
		AllowedTools:   payload.AllowedTools,
	})
	if err != nil {
		writeOAuthError(ctx, http.StatusInternalServerError, "server_error", "Failed to issue tokens")
		return
	}
	writeTokenSuccess(ctx, tokenSuccessResponse{
		AccessToken:  access,
		TokenType:    "Bearer",
		ExpiresIn:    mcpOAuthAccessExpiresIn,
		RefreshToken: refresh,
		Scope:        scope,
	})
}

func (c *MCPOAuthController) tokenRefresh(ctx *gin.Context) {
	rawRefresh := ctx.PostForm("refresh_token")
	clientID := ctx.PostForm("client_id")
	resource := ctx.PostForm("resource")
	if rawRefresh == "" || clientID == "" || resource == "" {
		writeOAuthError(ctx, http.StatusBadRequest, "invalid_request", "refresh_token, client_id, and resource are required")
		return
	}
	access, refresh, err := c.service.MCPOAuthService.RefreshTokens(ctx, rawRefresh, clientID, resource)
	if err != nil {
		if errors.Is(err, service.ErrMCPOAuthRefreshReuse) || errors.Is(err, service.ErrMCPOAuthTokenInvalid) {
			writeOAuthError(ctx, http.StatusBadRequest, "invalid_grant", "Refresh token is invalid, expired, or reused")
			return
		}
		writeOAuthError(ctx, http.StatusInternalServerError, "server_error", "Failed to refresh tokens")
		return
	}
	writeTokenSuccess(ctx, tokenSuccessResponse{
		AccessToken:  access,
		TokenType:    "Bearer",
		ExpiresIn:    mcpOAuthAccessExpiresIn,
		RefreshToken: refresh,
		Scope:        "mcp",
	})
}

func writeTokenSuccess(ctx *gin.Context, body tokenSuccessResponse) {
	ctx.Header("Cache-Control", "no-store")
	ctx.Header("Pragma", "no-cache")
	ctx.JSON(http.StatusOK, body)
}

// Revoke marks a presented access or refresh token revoked. RFC 7009 requires HTTP 200
// even when the token is unknown.
func (c *MCPOAuthController) Revoke(ctx *gin.Context) {
	if c.service == nil || c.service.MCPOAuthService == nil {
		writeOAuthError(ctx, http.StatusInternalServerError, "server_error", "MCP OAuth service is unavailable")
		return
	}
	if err := c.service.MCPOAuthService.RevokeToken(ctx, ctx.PostForm("token")); err != nil {
		writeOAuthError(ctx, http.StatusInternalServerError, "server_error", "Failed to revoke token")
		return
	}
	ctx.Status(http.StatusOK)
}

// consumeMCPOAuthAuthorizationCode purpose-checks mcp_oauth_code, then consumes it atomically.
func consumeMCPOAuthAuthorizationCode(ctx *gin.Context, code string) (*service.MCPOAuthCodePayload, error) {
	var row model.EphemeralToken
	err := db.Session(ctx).Where(
		"token_hash = ? AND purpose = ? AND expires_at > ?",
		HashMCPOAuthToken(code),
		model.EphemeralTokenMCPOAuthCode,
		time.Now().UTC(),
	).First(&row).Error
	if err != nil {
		return nil, err
	}
	raw, err := service.GetEphemeralTokenService().ConsumeAndGetPayload(ctx, code)
	if err != nil {
		return nil, err
	}
	var payload service.MCPOAuthCodePayload
	if err := json.Unmarshal([]byte(raw), &payload); err != nil {
		return nil, err
	}
	if payload.UserID == "" || payload.ClientID == "" || payload.RedirectURI == "" || payload.CodeChallenge == "" || payload.OrganizationID == "" || payload.Resource == "" {
		return nil, errors.New("authorization code payload is incomplete")
	}
	return &payload, nil
}

func respondMCPOAuthRequestError(ctx *gin.Context, err error) {
	if dbdialect.IsLockError(err) {
		util.RespondWithError(ctx, util.NewErrorMessage("E5001", "Database is busy, retry the request", err))
		return
	}
	util.RespondWithError(ctx, util.NewErrorMessage("E4041", "Authorization request is invalid or expired", err))
}

func mcpOAuthClientRedirect(redirectURI string, params url.Values) string {
	u, err := url.Parse(redirectURI)
	if err != nil {
		return redirectURI
	}
	q := u.Query()
	for key, values := range params {
		if key == "state" && (len(values) == 0 || values[0] == "") {
			continue
		}
		for _, value := range values {
			q.Set(key, value)
		}
	}
	u.RawQuery = q.Encode()
	return u.String()
}
