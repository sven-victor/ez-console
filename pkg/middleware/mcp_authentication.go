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

package middleware

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/sven-victor/ez-console/pkg/db"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/util"
)

const (
	mcpOAuthScopeContextKey        = "mcp_oauth_scope"
	mcpOAuthOrganizationContextKey = "mcp_oauth_organization_id"
	mcpOAuthAuthenticatedKey       = "mcp_oauth_authenticated"
	mcpOAuthSessionContextKey      = "mcp_oauth_session_id"
	mcpOAuthAllowedToolsContextKey = "mcp_oauth_allowed_tools"
)

// MCPAccessTokenLookup looks up a raw MCP OAuth access token.
type MCPAccessTokenLookup func(ctx context.Context, raw string) (*model.MCPOAuthToken, error)

var mcpAccessTokenLookup MCPAccessTokenLookup

// RegisterMCPAccessTokenLookup registers the MCP access-token lookup used on /api/mcp.
// Middleware cannot import pkg/service, so the application wires LookupAccessToken here.
func RegisterMCPAccessTokenLookup(lookup MCPAccessTokenLookup) {
	mcpAccessTokenLookup = lookup
}

func isMCPResourcePath(c *gin.Context) bool {
	path := c.Request.URL.Path
	return path == "/api/mcp" || path == "/api/mcp/"
}

func mcpProtectedResourceMetadataURL(c *gin.Context) string {
	return MCPOAuthIssuer(c) + "/.well-known/oauth-protected-resource/api/mcp"
}

// WriteMCPUnauthorizedChallenge writes the MCP resource-server Bearer challenge.
func WriteMCPUnauthorizedChallenge(c *gin.Context) {
	c.Header("WWW-Authenticate", `Bearer resource_metadata="`+mcpProtectedResourceMetadataURL(c)+`", scope="mcp"`)
}

func writeMCPUnauthorized(c *gin.Context, err error) {
	WriteMCPUnauthorizedChallenge(c)
	if err == nil {
		err = util.NewErrorMessage("E4011", "Unauthorized")
	}
	util.RespondWithError(c, err)
}

func hashMCPAccessToken(raw string) string {
	sum := sha256.Sum256([]byte(raw))
	return hex.EncodeToString(sum[:])
}

func lookupMCPAccessToken(ctx context.Context, raw string) (*model.MCPOAuthToken, error) {
	if mcpAccessTokenLookup != nil {
		return mcpAccessTokenLookup(ctx, raw)
	}
	return lookupMCPAccessTokenFromDB(ctx, raw)
}

func lookupMCPAccessTokenFromDB(ctx context.Context, raw string) (*model.MCPOAuthToken, error) {
	if raw == "" {
		return nil, util.NewErrorMessage("E4011", "Invalid token")
	}
	var row model.MCPOAuthToken
	err := db.Session(ctx).Where("token_hash = ?", hashMCPAccessToken(raw)).First(&row).Error
	if err != nil {
		return nil, util.NewErrorMessage("E4011", "Invalid token", err)
	}
	if row.Revoked || !row.ExpiresAt.After(time.Now()) {
		return nil, util.NewErrorMessage("E4011", "Invalid token")
	}
	if row.SessionID != "" {
		var session model.Session
		if err := db.Session(ctx).Where("resource_id = ? AND type = ?", row.SessionID, model.SessionTypeMCP).First(&session).Error; err != nil {
			return nil, util.NewErrorMessage("E4011", "Invalid token", err)
		}
		if !session.IsValid || session.IsExpired() {
			return nil, util.NewErrorMessage("E4011", "Invalid token")
		}
	}
	return &row, nil
}

func mcpResourceAuthentication(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	if authHeader == "" {
		if ginWithoutAuthentication, ok := c.Get("gin_without_authentication"); ok {
			if ginWithoutAuthentication.(bool) {
				c.Next()
				return
			}
		}
		writeMCPUnauthorized(c, util.NewErrorMessage("E4011", "Unauthorized"))
		return
	}

	scheme, tokenString, ok := strings.Cut(authHeader, " ")
	if !ok || scheme != "Bearer" || tokenString == "" {
		writeMCPUnauthorized(c, util.NewErrorMessage("E4011", "Invalid token format"))
		return
	}

	if rec, err := lookupMCPAccessToken(c, tokenString); err == nil && rec != nil {
		if err := acceptMCPAccessToken(c, rec); err != nil {
			writeMCPUnauthorized(c, err)
			return
		}
		if !c.IsAborted() {
			c.Next()
		}
		return
	}

	if err := jwtMiddleware(c, tokenString); err != nil {
		writeMCPUnauthorized(c, err)
		return
	}
	if !c.IsAborted() {
		c.Next()
	}
}

func acceptMCPAccessToken(c *gin.Context, rec *model.MCPOAuthToken) error {
	if rec.Resource != MCPOAuthIssuer(c)+"/api/mcp" {
		return util.NewErrorMessage("E4011", "Invalid token")
	}

	var user model.User
	if err := db.Session(c).Where("resource_id = ?", rec.UserID).First(&user).Error; err != nil {
		return util.NewErrorMessage("E4011", "Invalid token", err)
	}
	if user.Status != model.UserStatusActive || user.IsLocked() {
		return util.NewErrorMessage("E4011", "Invalid token")
	}
	expired, expiryErr := MCPUserPasswordExpired(c, &user)
	if expiryErr != nil || expired {
		return util.NewErrorMessage("E4011", "Invalid token", expiryErr)
	}

	var roleIDs []string
	if err := db.Session(c).Table("t_user_roles").
		Joins("join `t_role` on `t_role`.id = t_user_roles.role_id").
		Select("t_role.resource_id").
		Where("user_id = ?", user.ID).
		Pluck("t_role.resource_id", &roleIDs).Error; err != nil {
		return util.NewErrorMessage("E4011", "Invalid token", err)
	}
	roles := loadRolesFromCache(c, roleIDs)
	user.Roles = roles

	if err := validateMCPTokenOrganization(c, rec.OrganizationID, roles); err != nil {
		return err
	}

	c.Set("user", user)
	c.Set("user_id", user.ResourceID)
	c.Set("roles", roles)
	c.Set("organization_id", rec.OrganizationID)
	c.Set(mcpOAuthAuthenticatedKey, true)
	c.Set(mcpOAuthScopeContextKey, rec.Scope)
	c.Set(mcpOAuthOrganizationContextKey, rec.OrganizationID)
	c.Set(mcpOAuthSessionContextKey, rec.SessionID)
	c.Set(mcpOAuthAllowedToolsContextKey, rec.AllowedTools)
	return nil
}

// MCPUserPasswordExpired reports whether the user cannot use MCP OAuth tokens
// because the password is expired. OAuth-sourced users are exempt. LDAP users
// are exempt when password management is disabled. Setting read errors fail closed.
func MCPUserPasswordExpired(ctx context.Context, user *model.User) (bool, error) {
	if user == nil {
		return true, nil
	}
	if user.Source == model.UserSourceOAuth {
		return false, nil
	}
	if user.Status == model.UserStatusPasswordExpired {
		return true, nil
	}
	settings := GetSettingService()
	if settings == nil {
		return false, nil
	}
	passwordExpiryDays, err := settings.GetIntSetting(ctx, model.SettingPasswordExpiryDays, 0)
	if err != nil {
		return false, err
	}
	if user.IsLDAPUser() {
		allowChangePassword, ldapErr := settings.GetBoolSetting(ctx, model.SettingLDAPAllowManageUserPassword, false)
		if ldapErr != nil {
			return false, ldapErr
		}
		if !allowChangePassword {
			passwordExpiryDays = 0
		}
	}
	if passwordExpiryDays > 0 && !user.PasswordChangedAt.IsZero() && user.IsPasswordExpired(passwordExpiryDays) {
		return true, nil
	}
	return false, nil
}

func validateMCPTokenOrganization(c *gin.Context, orgID string, roles []model.Role) error {
	if orgID == "" {
		return util.NewErrorMessage("E4011", "Invalid token")
	}
	org, err := LoadOrganization(c, orgID)
	if err != nil || org.ResourceID == "" || !org.IsActive() {
		return util.NewErrorMessage("E4011", "Invalid token")
	}
	if UserIsGlobalAdmin(roles) || UserCanSwitchToOrganization(roles, orgID) {
		return nil
	}
	settings := GetSettingService()
	if settings == nil {
		return util.NewErrorMessage("E4011", "Invalid token")
	}
	multiOrg, err := settings.GetBoolSetting(c, model.SettingSystemEnableMultiOrg, false)
	if err != nil {
		return util.NewErrorMessage("E4011", "Invalid token", err)
	}
	if !multiOrg {
		defaultOrgID, orgErr := settings.GetStringSetting(c, model.SettingSystemDefaultOrganizationID, model.DefaultOrganizationID)
		if defaultOrgID == "" {
			defaultOrgID = model.DefaultOrganizationID
		}
		if orgErr == nil && defaultOrgID == orgID {
			return nil
		}
	}
	return util.NewErrorMessage("E4011", "Invalid token")
}

// MCPInsufficientScopeChallenge is written by the MCP handler when a valid token lacks mcp scope.
func MCPInsufficientScopeChallenge(c *gin.Context) string {
	return `Bearer error="insufficient_scope", scope="mcp", resource_metadata="` + mcpProtectedResourceMetadataURL(c) + `"`
}

func abortMCPAuthIfNeeded(c *gin.Context, err error) bool {
	if !isMCPResourcePath(c) {
		return false
	}
	writeMCPUnauthorized(c, err)
	return true
}
