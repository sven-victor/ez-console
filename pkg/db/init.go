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

package db

import (
	"context"
	"errors"
	"fmt"
	"time"

	"github.com/go-kit/log/level"
	"github.com/sven-victor/ez-console/pkg/cluster"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/util"
	"github.com/sven-victor/ez-utils/log"
	"gorm.io/gorm"
)

const defaultRoleDescPrefix = "System role: "

var migrateModels = []interface{}{
	&model.User{},
	&model.Role{},
	&model.Permission{},
	&model.Session{},
	&model.AuditLog{},
	&model.Setting{},
	&model.ServiceAccount{},
	&model.ServiceAccountAccessKey{},
	&model.PasswordHistory{},
	&model.UserExt{},
	&model.File{},
	&model.TempData{},
	&model.AIModel{},
	&model.AIModelPurposeBinding{},
	&model.ToolSet{},
	&model.RoleAIToolPermission{},
	&model.AIChatSession{},
	&model.AIChatMessage{},
	&model.Skill{},
	&model.SkillAIToolBinding{},
	&model.Task{},
	&model.TaskLog{},
	&model.AITraceEvent{},
	&model.CacheEntry{},
	// Distributed deployment models
	&model.EphemeralToken{},
	&model.ClusterLease{},
	&model.ScheduledJobState{},
	&model.InboxMessage{},
	&model.RateLimitRule{},
	&model.MCPOAuthClient{},
	&model.MCPOAuthToken{},
}

func RegisterModels(models ...interface{}) {
	migrateModels = append(migrateModels, models...)
}

// RegisteredModels returns a copy of the models passed to AutoMigrate,
// including those added via RegisterModels.
func RegisteredModels() []interface{} {
	out := make([]interface{}, len(migrateModels))
	copy(out, migrateModels)
	return out
}

const (
	migrationLeaseName    = "migration"
	migrationLeaseTTL     = 5 * time.Minute
	migrationPollInterval = 3 * time.Second
	migrationMaxWait      = 10 * time.Minute
)

// MigrateDB executes database migration and automatically creates table structures.
// In multi-node deployments only one node runs the migration at a time, serialised
// via the t_cluster_lease table which is bootstrapped with a raw DDL statement
// before AutoMigrate runs to avoid a chicken-and-egg problem.
func MigrateDB(ctx context.Context) error {
	logger := log.GetContextLogger(ctx)
	level.Info(logger).Log("msg", "Starting database migration...")

	dbConn := Session(ctx)

	// Bootstrap the lease table with raw DDL so it is available before
	// AutoMigrate.  This is idempotent ("IF NOT EXISTS").
	if err := cluster.EnsureLeaseTable(dbConn); err != nil {
		return fmt.Errorf("failed to bootstrap cluster lease table: %w", err)
	}

	backend := cluster.NewDBClusterBackend(dbConn)
	// Use a stable "node id" for the migration lock.  Since we only need it
	// to be unique per process, the process PID is sufficient here.
	nodeID := fmt.Sprintf("migration-%d", time.Now().UnixNano())

	// Try to acquire the migration lease.  If another node already holds it,
	// poll until it is released (i.e. migration was completed by the other node).
	deadline := time.Now().Add(migrationMaxWait)
	for {
		acquired, err := backend.AcquireLease(ctx, migrationLeaseName, nodeID, migrationLeaseTTL)
		if err != nil {
			return fmt.Errorf("failed to acquire migration lease: %w", err)
		}
		if acquired {
			break
		}
		if time.Now().After(deadline) {
			return fmt.Errorf("timed out waiting for migration lease after %v", migrationMaxWait)
		}
		level.Info(logger).Log("msg", "Waiting for another node to finish migration...")
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-time.After(migrationPollInterval):
		}
	}

	defer func() {
		_ = backend.ReleaseLease(ctx, migrationLeaseName, nodeID)
	}()

	// Use transactions to ensure data consistency
	if err := dbConn.Transaction(func(tx *gorm.DB) error {
		// Automatically migrate all models
		if err := tx.AutoMigrate(migrateModels...); err != nil {
			return err
		}

		// Backfill task category for existing rows (added with default "user")
		if err := tx.Model(&model.Task{}).Where("category = ? OR category IS NULL OR category = ''", "").Update("category", model.TaskCategoryUser).Error; err != nil {
			return fmt.Errorf("backfill task category: %w", err)
		}

		if err := backfillMCPSessions(tx); err != nil {
			return err
		}

		// Deprecated: drop leftover t_mcp_oauth_client.last_used_at from older schemas.
		// This call will be removed in a subsequent version.
		if err := dropUnusedMCPOAuthClientLastUsedAt(tx); err != nil {
			return err
		}

		level.Info(logger).Log("msg", "Database migration completed")
		return nil
	}); err != nil {
		return err
	}

	return nil
}

// SeedDB initializes basic data
func SeedDB(ctx context.Context, permissions []*model.PermissionGroup) error {
	logger := log.GetContextLogger(ctx)
	level.Info(logger).Log("msg", "Starting to initialize basic data...")

	// Use transactions to ensure data consistency
	return Session(ctx).Transaction(func(tx *gorm.DB) error {
		// sed organization
		var organizationCount int64
		tx.Model(&model.Organization{}).Count(&organizationCount)
		if organizationCount == 0 {
			if err := seedOrganizations(tx); err != nil {
				return fmt.Errorf("Failed to initialize organizations: %w", err)
			}
		}

		// Check if initialization is needed
		if err := seedPermissions(ctx, tx, permissions); err != nil {
			return err
		}

		// Check if users need to be initialized
		var userCount int64
		if err := tx.Model(&model.User{}).Count(&userCount).Error; err != nil {
			return fmt.Errorf("Failed to get user count: %w", err)
		}
		if userCount == 0 {
			if err := seedUsers(tx); err != nil {
				return fmt.Errorf("Failed to initialize users: %w", err)
			}
		}
		level.Info(logger).Log("msg", "Basic data initialization completed")
		return nil
	})
}

type RolesSetup struct {
	roles         []*model.Role
	orgs          []*model.Organization
	adminRole     *model.Role
	orgAdminRoles map[string]*model.Role
}

func (r *RolesSetup) GetRoles() []*model.Role {
	var roles []*model.Role
	roles = append(roles, r.adminRole)
	for _, orgAdminRole := range r.orgAdminRoles {
		roles = append(roles, orgAdminRole)
	}
	roles = append(roles, r.roles...)
	return roles
}

func (r *RolesSetup) GetRole(orgID *string, name string) *model.Role {
	for _, role := range r.roles {
		if orgID != nil {
			if role.OrganizationID == orgID && role.Name == name {
				return role
			}
		} else {
			if (role.OrganizationID == nil || *role.OrganizationID == "") && role.Name == name {
				return role
			}
		}
	}
	return nil
}

func (r *RolesSetup) AddPermission(permission model.Permission) {
	if permission.OrgPermission {
		for _, org := range r.orgs {
			r.adminRole.Permissions = append(r.adminRole.Permissions, permission)
			orgAdminRole, ok := r.orgAdminRoles[org.ResourceID]
			if !ok {
				orgAdminRole = &model.Role{
					Name:           "admin",
					Description:    defaultRoleDescPrefix + "admin",
					Permissions:    []model.Permission{permission},
					RoleType:       model.RoleTypeSystem,
					OrganizationID: &org.ResourceID,
				}
				r.orgAdminRoles[org.ResourceID] = orgAdminRole
			} else {
				orgAdminRole.Permissions = append(orgAdminRole.Permissions, permission)
			}

			for _, roleName := range permission.DefaultRoleNames {
				if roleName == "admin" {
					continue
				}
				role := r.GetRole(&org.ResourceID, roleName)
				if role == nil {
					role = &model.Role{
						Name:           roleName,
						Description:    defaultRoleDescPrefix + roleName,
						Permissions:    []model.Permission{permission},
						RoleType:       model.RoleTypeSystem,
						OrganizationID: &org.ResourceID,
					}
					r.roles = append(r.roles, role)
				} else {
					role.Permissions = append(role.Permissions, permission)
				}
			}
		}
	}

	for _, roleName := range permission.DefaultRoleNames {
		if roleName == "admin" {
			continue
		}
		role := r.GetRole(nil, roleName)
		if role == nil {
			role = &model.Role{
				Name:        roleName,
				Description: defaultRoleDescPrefix + roleName,
				Permissions: []model.Permission{permission},
				RoleType:    model.RoleTypeSystem,
			}
			r.roles = append(r.roles, role)
		} else {
			role.Permissions = append(role.Permissions, permission)
		}
	}
	r.adminRole.Permissions = append(r.adminRole.Permissions, permission)
}

// seedPermissions creates initial permissions
func seedPermissions(ctx context.Context, tx *gorm.DB, permissions []*model.PermissionGroup) error {
	var originalPermissions []model.Permission
	if err := tx.Model(&model.Permission{}).Find(&originalPermissions).Error; err != nil {
		return err
	}

	var orgs []*model.Organization
	if err := tx.Find(&orgs).Error; err != nil {
		return err
	}
	roleSetup := RolesSetup{
		roles: make([]*model.Role, 0),
		orgs:  orgs,
		adminRole: &model.Role{
			Name:        "admin",
			Description: "System administrator, with all permissions",
			RoleType:    model.RoleTypeSystem,
		},
		orgAdminRoles: make(map[string]*model.Role),
	}

	if len(originalPermissions) == 0 {
		logger := log.GetContextLogger(ctx)
		level.Info(logger).Log("msg", "Creating basic permissions...")
		var newPermissions []model.Permission
		for _, permissionGroup := range permissions {
			newPermissions = append(newPermissions, permissionGroup.Permissions...)
		}
		if err := tx.Create(&newPermissions).Error; err != nil {
			return err
		}
		for _, permission := range newPermissions {
			roleSetup.AddPermission(permission)
		}
	} else {
		for _, permissionGroup := range permissions {
		loop:
			for _, permission := range permissionGroup.Permissions {
				for _, originalPermission := range originalPermissions {
					if permission.Code == originalPermission.Code {
						if permission.Name != originalPermission.Name || permission.Description != originalPermission.Description || permission.OrgPermission != originalPermission.OrgPermission {
							if err := tx.Model(&model.Permission{}).Where("id = ?", originalPermission.ID).Updates(map[string]interface{}{
								"Description":   permission.Description,
								"Name":          permission.Name,
								"OrgPermission": permission.OrgPermission,
							}).Error; err != nil {
								return err
							}
						}
						originalPermission.DefaultRoleNames = permission.DefaultRoleNames
						originalPermission.Description = permission.Description
						originalPermission.Name = permission.Name
						originalPermission.OrgPermission = permission.OrgPermission
						roleSetup.AddPermission(originalPermission)
						continue loop
					}
				}
				if err := tx.Create(&permission).Error; err != nil {
					return err
				}
				roleSetup.AddPermission(permission)
			}
		}
	}

	for _, role := range roleSetup.GetRoles() {
		var dbRole model.Role
		if role.OrganizationID != nil && *role.OrganizationID != "" {
			if err := tx.Where("name = ? and organization_id = ?", role.Name, *role.OrganizationID).First(&dbRole).Error; err != nil {
				if !errors.Is(err, gorm.ErrRecordNotFound) {
					return fmt.Errorf("failed to get role: %w", err)
				}
				if err := tx.Create(&role).Error; err != nil {
					return err
				}
				dbRole = *role
			}
		} else {
			if err := tx.Where("name = ? and (organization_id is null or organization_id = '')", role.Name).First(&dbRole).Error; err != nil {
				if !errors.Is(err, gorm.ErrRecordNotFound) {
					return fmt.Errorf("failed to get role: %w", err)
				}
				if err := tx.Create(&role).Error; err != nil {
					return err
				}
				dbRole = *role
			}
		}
		if err := tx.Model(&dbRole).Association("Permissions").Replace(role.Permissions); err != nil {
			return fmt.Errorf("failed to replace role permissions: %w", err)
		}
		if err := tx.Model(&dbRole).Updates(map[string]interface{}{
			"Description":    role.Description,
			"Name":           role.Name,
			"Permissions":    role.Permissions,
			"RoleType":       model.RoleTypeSystem,
			"OrganizationID": role.OrganizationID,
		}).Error; err != nil {
			return err
		}
	}
	return nil
}

type OrgRoleSetup struct {
	roles     []*model.Role
	orgID     string
	adminRole *model.Role
}

func (o OrgRoleSetup) GetRoles() []*model.Role {
	roles := make([]*model.Role, len(o.roles)+1)
	copy(roles[:len(o.roles)], o.roles)
	roles[len(roles)-1] = o.adminRole
	return roles
}

func (o *OrgRoleSetup) AddPermission(p model.Permission) {
	for _, roleName := range p.DefaultRoleNames {
		if roleName == "admin" {
			continue
		}
		role := o.GetRole(roleName)
		if role == nil {
			role = &model.Role{
				Name:           roleName,
				Description:    defaultRoleDescPrefix + roleName,
				RoleType:       model.RoleTypeSystem,
				OrganizationID: &o.orgID,
				Permissions:    []model.Permission{p},
			}
			o.roles = append(o.roles, role)
		} else {
			role.Permissions = append(role.Permissions, p)
		}
	}
	o.adminRole.Permissions = append(o.adminRole.Permissions, p)
}

func (o OrgRoleSetup) GetRole(name string) *model.Role {
	for _, role := range o.roles {
		if role.Name == name {
			return role
		}
	}
	return nil
}

// EnsureDefaultRolesForOrganization creates default org-scoped roles for the given organization
// based on permissions with DefaultRoleNames and OrgPermission. Uses the same role names and
// permission assignment as startup; call this when creating a new organization so it has
// operator/viewer etc. like the default org. Must be called within a transaction.
func EnsureDefaultRolesForOrganization(ctx context.Context, tx *gorm.DB, orgID string, groups []*model.PermissionGroup) error {
	orgRoleSetup := OrgRoleSetup{
		roles: make([]*model.Role, 0),
		orgID: orgID,
		adminRole: &model.Role{
			Name:           "admin",
			Description:    defaultRoleDescPrefix + "admin",
			RoleType:       model.RoleTypeSystem,
			OrganizationID: &orgID,
			Permissions:    make([]model.Permission, 0),
		},
	}

	for _, g := range groups {
		for _, p := range g.Permissions {
			if !p.OrgPermission {
				continue
			}
			orgRoleSetup.AddPermission(p)
		}
	}
	for _, role := range orgRoleSetup.GetRoles() {
		if err := tx.Create(&role).Error; err != nil {
			return err
		}
	}
	return nil
}

// seedUsers creates initial users
func seedUsers(tx *gorm.DB) error {
	var count int64
	tx.Model(&model.User{}).Count(&count)
	if count > 0 {
		return nil
	}

	if tx.Error != nil {
		return tx.Error
	}

	// Create default administrator
	adminUser := model.User{
		Username: "admin",
		Email:    "admin@example.com",
		FullName: "System Administrator",
		Status:   model.UserStatusPasswordExpired,
	}
	adminUser.SetPassword("Admin@123")

	if err := tx.Create(&adminUser).Error; err != nil {
		return err
	}

	if err := tx.Save(&adminUser).Error; err != nil {
		return err
	}

	// Associate roles
	var adminRole model.Role
	if err := tx.Where("name = ? AND (organization_id IS NULL OR organization_id = '')", "admin").First(&adminRole).Error; err != nil {
		return err
	}
	if err := tx.Model(&adminUser).Association("Roles").Replace(&adminRole); err != nil {
		return err
	}
	return nil
}

// Deprecated: dropUnusedMCPOAuthClientLastUsedAt removes leftover
// t_mcp_oauth_client.last_used_at from databases created before the field was
// deleted. This helper will be removed in a subsequent version.
func dropUnusedMCPOAuthClientLastUsedAt(tx *gorm.DB) error {
	if !tx.Migrator().HasTable(&model.MCPOAuthClient{}) {
		return nil
	}
	if !tx.Migrator().HasColumn(&model.MCPOAuthClient{}, "last_used_at") {
		return nil
	}
	if err := tx.Exec("ALTER TABLE t_mcp_oauth_client DROP COLUMN last_used_at").Error; err != nil {
		return fmt.Errorf("drop t_mcp_oauth_client.last_used_at: %w", err)
	}
	return nil
}

func backfillMCPSessions(tx *gorm.DB) error {
	if err := tx.Model(&model.Session{}).
		Where("type = ? OR type IS NULL OR type = ''", "").
		Update("type", model.SessionTypeConsole).Error; err != nil {
		return fmt.Errorf("backfill console session type: %w", err)
	}

	var tokens []model.MCPOAuthToken
	if err := tx.Where("revoked = ? AND (session_id = ? OR session_id IS NULL) AND refresh_expires_at > ?", false, "", time.Now()).
		Find(&tokens).Error; err != nil {
		return fmt.Errorf("list legacy MCP tokens: %w", err)
	}
	for _, token := range tokens {
		now := time.Now()
		session := model.Session{
			UserID:       token.UserID,
			Token:        "mcp:" + util.GenerateRandomString(32),
			UserAgent:    token.ClientID,
			LastActiveAt: now,
			ExpiredAt:    token.RefreshExpiresAt,
			IsValid:      true,
			Source:       model.UserSourceLocal,
			Type:         model.SessionTypeMCP,
		}
		if err := tx.Create(&session).Error; err != nil {
			return fmt.Errorf("create MCP session for legacy token: %w", err)
		}
		if err := tx.Model(&model.MCPOAuthToken{}).Where("id = ?", token.ID).
			Update("session_id", session.ResourceID).Error; err != nil {
			return fmt.Errorf("bind legacy MCP token to session: %w", err)
		}
	}
	return nil
}

func seedOrganizations(tx *gorm.DB) error {
	defaultOrganization := model.Organization{
		Base: model.Base{
			ResourceID: model.DefaultOrganizationID,
		},
		Name:        "Default",
		Description: "Default organization",
		Status:      model.OrganizationStatusActive,
	}
	if err := tx.Create(&defaultOrganization).Error; err != nil {
		return err
	}
	return nil
}
