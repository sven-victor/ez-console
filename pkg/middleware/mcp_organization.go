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
	"net"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/sven-victor/ez-console/pkg/cache"
	"github.com/sven-victor/ez-console/pkg/config"
	"github.com/sven-victor/ez-console/pkg/db"
	"github.com/sven-victor/ez-console/pkg/model"
)

// LoadOrganization loads an organization by resource ID, using the organization cache when available.
func LoadOrganization(ctx context.Context, orgID string) (model.Organization, error) {
	if cache.Organizations != nil {
		return cache.Organizations.GetOrLoad(ctx, orgID, func() (model.Organization, error) {
			return loadOrganizationFromDB(ctx, orgID)
		})
	}
	return loadOrganizationFromDB(ctx, orgID)
}

func loadOrganizationFromDB(ctx context.Context, orgID string) (model.Organization, error) {
	var org model.Organization
	err := db.Session(ctx).Where("resource_id = ?", orgID).First(&org).Error
	return org, err
}

// UserIsGlobalAdmin reports whether roles include the global admin role.
func UserIsGlobalAdmin(roles []model.Role) bool {
	for _, role := range roles {
		if role.Name == "admin" && (role.OrganizationID == nil || *role.OrganizationID == "") {
			return true
		}
	}
	return false
}

// UserCanSwitchToOrganization reports whether the user can switch to orgID in the console.
// A global role with permissions can switch to any organization; otherwise the user
// can switch to organizations attached to org-scoped roles.
func UserCanSwitchToOrganization(roles []model.Role, orgID string) bool {
	for _, role := range roles {
		if (role.OrganizationID == nil || *role.OrganizationID == "") && len(role.Permissions) > 0 {
			return true
		}
		if role.OrganizationID != nil && *role.OrganizationID == orgID {
			return true
		}
	}
	return false
}

// MCPOAuthIssuer returns the public issuer origin for MCP OAuth metadata and resource checks.
func MCPOAuthIssuer(c *gin.Context) string {
	if cfg := config.GetConfig(); cfg != nil {
		if root := strings.TrimSuffix(cfg.Server.RootURL, "/"); root != "" {
			return root
		}
	}
	scheme := "http"
	if c.Request.TLS != nil {
		scheme = "https"
	}
	host := c.Request.Host
	if requestFromTrustedProxy(c) {
		if proto := firstForwardedValue(c.GetHeader("X-Forwarded-Proto")); proto != "" {
			scheme = proto
		}
		if forwardedHost := firstForwardedValue(c.GetHeader("X-Forwarded-Host")); forwardedHost != "" {
			host = forwardedHost
		}
	}
	return scheme + "://" + host
}

func firstForwardedValue(raw string) string {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return ""
	}
	first, _, _ := strings.Cut(raw, ",")
	return strings.TrimSpace(first)
}

func requestFromTrustedProxy(c *gin.Context) bool {
	if c == nil || c.Request == nil {
		return false
	}
	cfg := config.GetConfig()
	if cfg == nil || len(cfg.Server.TrustedProxies) == 0 {
		return false
	}
	remoteIP := remoteRequestIP(c.Request.RemoteAddr)
	if remoteIP == nil {
		return false
	}
	for _, proxy := range cfg.Server.TrustedProxies {
		proxy = strings.TrimSpace(proxy)
		if proxy == "" {
			continue
		}
		if parsed := net.ParseIP(proxy); parsed != nil && parsed.Equal(remoteIP) {
			return true
		}
		if _, cidr, err := net.ParseCIDR(proxy); err == nil && cidr.Contains(remoteIP) {
			return true
		}
	}
	return false
}

func remoteRequestIP(remoteAddr string) net.IP {
	host := remoteAddr
	if splitHost, _, err := net.SplitHostPort(remoteAddr); err == nil {
		host = splitHost
	}
	return net.ParseIP(host)
}
