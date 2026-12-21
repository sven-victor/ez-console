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
	"context"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
)

type failingBoolSettingService struct {
	stubSettingService
}

func (s failingBoolSettingService) GetBoolSetting(_ context.Context, _ model.SettingKey, _ bool) (bool, error) {
	return false, errors.New("settings unavailable")
}

const (
	orgTestOtherOrgID = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb"
	orgTestUserID     = "88888888-8888-8888-8888-888888888888"
	orgTestRoleID     = "99999999-9999-9999-9999-999999999999"
	orgTestSAID       = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01"
	orgTestGlobalSAID = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa02"
)

func newOrgResolveContext(headerOrgID string) *gin.Context {
	gin.SetMode(gin.TestMode)
	w := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(w)
	req := httptest.NewRequest(http.MethodGet, "/api/mcp", nil)
	req.Host = authorizeTestHost
	if headerOrgID != "" {
		req.Header.Set("X-Scope-OrgID", headerOrgID)
	}
	c.Request = req
	return c
}

func TestResolveMCPOrganization(t *testing.T) {
	env := newAuthorizeTestEnv(t)
	require.NoError(t, env.db.AutoMigrate(&model.ServiceAccount{}))

	otherOrg := model.Organization{
		Base:   model.Base{ResourceID: orgTestOtherOrgID},
		Name:   "Other",
		Status: model.OrganizationStatusActive,
	}
	require.NoError(t, env.db.Create(&otherOrg).Error)

	user := env.createUser(t, orgTestUserID, "org-resolver", model.UserStatusActive, false, false)
	orgID := authorizeTestOrgID
	role := model.Role{
		Base:           model.Base{ResourceID: orgTestRoleID},
		Name:           "org-member",
		OrganizationID: &orgID,
		RoleType:       model.RoleTypeUser,
	}
	require.NoError(t, env.db.Create(&role).Error)
	require.NoError(t, env.db.Model(user).Association("Roles").Append(&role))

	saOrgID := authorizeTestOrgID
	orgSA := model.ServiceAccount{
		Base:           model.Base{ResourceID: orgTestSAID},
		Name:           "org-sa",
		Status:         model.ServiceAccountStatusActive,
		OrganizationID: &saOrgID,
	}
	require.NoError(t, env.db.Create(&orgSA).Error)
	globalSA := model.ServiceAccount{
		Base:   model.Base{ResourceID: orgTestGlobalSAID},
		Name:   "global-sa",
		Status: model.ServiceAccountStatusActive,
	}
	require.NoError(t, env.db.Create(&globalSA).Error)

	adminRole := model.Role{
		Base:     model.Base{ResourceID: "99999999-9999-9999-9999-999999999998"},
		Name:     "admin",
		RoleType: model.RoleTypeSystem,
	}

	tests := []struct {
		name        string
		multiOrg    bool
		headerOrgID string
		setup       func(c *gin.Context)
		wantOrg     string
		wantErr     bool
	}{
		{
			name:        "header X-Scope-OrgID wins",
			multiOrg:    true,
			headerOrgID: authorizeTestOrgID,
			setup: func(c *gin.Context) {
				c.Set("user_id", user.ResourceID)
				c.Set("roles", []model.Role{role})
			},
			wantOrg: authorizeTestOrgID,
		},
		{
			name:     "MCP token organization",
			multiOrg: true,
			setup: func(c *gin.Context) {
				c.Set("user_id", user.ResourceID)
				c.Set("roles", []model.Role{role})
				c.Set("mcp_oauth_organization_id", authorizeTestOrgID)
			},
			wantOrg: authorizeTestOrgID,
		},
		{
			name:     "default organization when multi-org is disabled",
			multiOrg: false,
			setup: func(c *gin.Context) {
				c.Set("user_id", user.ResourceID)
				c.Set("roles", []model.Role{role})
			},
			wantOrg: authorizeTestOrgID,
		},
		{
			name:     "organization service account organization",
			multiOrg: true,
			setup: func(c *gin.Context) {
				c.Set("service_account_id", orgTestSAID)
				c.Set("service_account", &orgSA)
			},
			wantOrg: authorizeTestOrgID,
		},
		{
			name:     "fail when no organization can be resolved",
			multiOrg: true,
			setup: func(c *gin.Context) {
				c.Set("user_id", user.ResourceID)
				c.Set("roles", []model.Role{role})
			},
			wantErr: true,
		},
		{
			name:        "header and MCP token organization mismatch",
			multiOrg:    true,
			headerOrgID: orgTestOtherOrgID,
			setup: func(c *gin.Context) {
				c.Set("user_id", user.ResourceID)
				c.Set("roles", []model.Role{role, adminRole})
				c.Set("mcp_oauth_organization_id", authorizeTestOrgID)
			},
			wantErr: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			middleware.RegisterSettingService(stubSettingService{
				bools: map[model.SettingKey]bool{
					model.SettingSystemEnableMultiOrg: tt.multiOrg,
				},
				strings: map[model.SettingKey]string{
					model.SettingSystemDefaultOrganizationID: authorizeTestOrgID,
				},
			})
			c := newOrgResolveContext(tt.headerOrgID)
			tt.setup(c)
			got, err := ResolveMCPOrganization(c)
			if tt.wantErr {
				require.Error(t, err)
				return
			}
			require.NoError(t, err)
			require.Equal(t, tt.wantOrg, got)
		})
	}
}

func TestResolveMCPOrganizationRejectsInactiveOrUnauthorizedOrg(t *testing.T) {
	env := newAuthorizeTestEnv(t)

	disabledOrg := model.Organization{
		Base:   model.Base{ResourceID: orgTestOtherOrgID},
		Name:   "Disabled",
		Status: model.OrganizationStatusDisabled,
	}
	require.NoError(t, env.db.Create(&disabledOrg).Error)

	user := env.createUser(t, orgTestUserID, "org-resolver", model.UserStatusActive, false, false)
	orgID := authorizeTestOrgID
	role := model.Role{
		Base:           model.Base{ResourceID: orgTestRoleID},
		Name:           "org-member",
		OrganizationID: &orgID,
		RoleType:       model.RoleTypeUser,
	}
	require.NoError(t, env.db.Create(&role).Error)

	middleware.RegisterSettingService(stubSettingService{
		bools: map[model.SettingKey]bool{
			model.SettingSystemEnableMultiOrg: true,
		},
		strings: map[model.SettingKey]string{
			model.SettingSystemDefaultOrganizationID: authorizeTestOrgID,
		},
	})

	c := newOrgResolveContext(orgTestOtherOrgID)
	c.Set("user_id", user.ResourceID)
	c.Set("roles", []model.Role{role})
	_, err := ResolveMCPOrganization(c)
	require.Error(t, err)

	c = newOrgResolveContext(orgTestOtherOrgID)
	c.Set("user_id", user.ResourceID)
	c.Set("roles", []model.Role{role})
	require.NoError(t, env.db.Model(&model.Organization{}).Where("resource_id = ?", orgTestOtherOrgID).
		Update("status", model.OrganizationStatusActive).Error)
	_, err = ResolveMCPOrganization(c)
	require.Error(t, err, "user must not use an organization they cannot switch to")
}

func TestResolveMCPOrganizationFailsClosedOnSettingError(t *testing.T) {
	env := newAuthorizeTestEnv(t)
	user := env.createUser(t, orgTestUserID, "org-resolver", model.UserStatusActive, false, false)
	orgID := authorizeTestOrgID
	role := model.Role{
		Base:           model.Base{ResourceID: orgTestRoleID},
		Name:           "org-member",
		OrganizationID: &orgID,
		RoleType:       model.RoleTypeUser,
	}
	require.NoError(t, env.db.Create(&role).Error)

	restore := stubSettingService{
		bools: map[model.SettingKey]bool{
			model.SettingSystemEnableMultiOrg: false,
		},
		strings: map[model.SettingKey]string{
			model.SettingSystemDefaultOrganizationID: authorizeTestOrgID,
		},
	}
	t.Cleanup(func() {
		middleware.RegisterSettingService(restore)
	})

	middleware.RegisterSettingService(failingBoolSettingService{stubSettingService: restore})
	c := newOrgResolveContext("")
	c.Set("user_id", user.ResourceID)
	c.Set("roles", []model.Role{role})
	got, err := ResolveMCPOrganization(c)
	require.Error(t, err, "settings failure must not fall back to the default organization")
	require.Empty(t, got)

	middleware.RegisterSettingService(nil)
	c = newOrgResolveContext("")
	c.Set("user_id", user.ResourceID)
	c.Set("roles", []model.Role{role})
	got, err = ResolveMCPOrganization(c)
	require.Error(t, err, "missing setting service must not fall back to the default organization")
	require.Empty(t, got)
}
