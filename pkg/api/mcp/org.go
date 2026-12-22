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

package mcpapi

import (
	"github.com/gin-gonic/gin"
	"github.com/sven-victor/ez-console/pkg/db"
	"github.com/sven-victor/ez-console/pkg/middleware"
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

// ResolveMCPOrganization selects exactly one organization for an /api/mcp request.
// Order: X-Scope-OrgID, MCP token organization, default organization when multi-org
// is disabled, then an organization service account's organization.
func ResolveMCPOrganization(c *gin.Context) (string, error) {
	headerOrgID := c.GetHeader("X-Scope-OrgID")
	mcpOrgID := c.GetString(mcpOAuthOrganizationContextKey)
	if headerOrgID != "" && mcpOrgID != "" && headerOrgID != mcpOrgID {
		return "", util.NewErrorMessage("E4012", "Organization not authenticated")
	}

	orgID := headerOrgID
	if orgID == "" {
		orgID = mcpOrgID
	}
	if orgID == "" {
		multiOrg, err := mcpMultiOrgEnabled(c)
		if err != nil {
			return "", err
		}
		if !multiOrg {
			orgID, err = mcpDefaultOrganizationID(c)
			if err != nil {
				return "", err
			}
		}
	}
	if orgID == "" {
		orgID = organizationServiceAccountOrganizationID(c)
	}
	if orgID == "" {
		return "", util.NewErrorMessage("E4012", "Organization not authenticated")
	}
	if err := validateResolvedMCPOrganization(c, orgID); err != nil {
		return "", err
	}
	c.Set("organization_id", orgID)
	return orgID, nil
}

func mcpMultiOrgEnabled(c *gin.Context) (bool, error) {
	settings := middleware.GetSettingService()
	if settings == nil {
		return false, util.NewErrorMessage("E4012", "System configuration error")
	}
	enabled, err := settings.GetBoolSetting(c, model.SettingSystemEnableMultiOrg, false)
	if err != nil {
		return false, util.NewErrorMessage("E4012", "System configuration error", err)
	}
	return enabled, nil
}

func mcpDefaultOrganizationID(c *gin.Context) (string, error) {
	settings := middleware.GetSettingService()
	if settings == nil {
		return "", util.NewErrorMessage("E4012", "System configuration error")
	}
	orgID, err := settings.GetStringSetting(c, model.SettingSystemDefaultOrganizationID, model.DefaultOrganizationID)
	if err != nil {
		return "", util.NewErrorMessage("E4012", "System configuration error", err)
	}
	if orgID == "" {
		return model.DefaultOrganizationID, nil
	}
	return orgID, nil
}

func organizationServiceAccountOrganizationID(c *gin.Context) string {
	if sa, ok := c.Get("service_account"); ok {
		if account, ok := sa.(*model.ServiceAccount); ok && account != nil && account.OrganizationID != nil && *account.OrganizationID != "" {
			return *account.OrganizationID
		}
	}
	saID := c.GetString("service_account_id")
	if saID == "" {
		return ""
	}
	var account model.ServiceAccount
	if err := db.Session(c).Where("resource_id = ?", saID).First(&account).Error; err != nil {
		return ""
	}
	if account.OrganizationID == nil {
		return ""
	}
	return *account.OrganizationID
}

func validateResolvedMCPOrganization(c *gin.Context, orgID string) error {
	org, err := middleware.LoadOrganization(c, orgID)
	if err != nil {
		return util.NewErrorMessage("E4012", "Organization not authenticated", err)
	}
	if org.ResourceID == "" || !org.IsActive() {
		return util.NewErrorMessage("E4012", "Organization not authenticated")
	}

	if saID := c.GetString("service_account_id"); saID != "" {
		saOrgID := organizationServiceAccountOrganizationID(c)
		if saOrgID != "" && saOrgID != orgID {
			return util.NewErrorMessage("E4012", "Organization not authenticated")
		}
		return nil
	}

	if c.GetString("user_id") == "" {
		return util.NewErrorMessage("E4012", "Organization not authenticated")
	}
	multiOrg, err := mcpMultiOrgEnabled(c)
	if err != nil {
		return err
	}
	if !multiOrg {
		defaultOrgID, defaultErr := mcpDefaultOrganizationID(c)
		if defaultErr != nil {
			return defaultErr
		}
		if orgID == defaultOrgID {
			return nil
		}
	}
	roles := middleware.GetRolesFromContext(c)
	if middleware.UserIsGlobalAdmin(roles) || middleware.UserCanSwitchToOrganization(roles, orgID) {
		return nil
	}
	return util.NewErrorMessage("E4012", "Organization not authenticated")
}
