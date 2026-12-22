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

package model

import "time"

// MCPOAuthAllowedTool is one tool a grant may use.
type MCPOAuthAllowedTool struct {
	ToolSetID string `json:"toolset_id"`
	ToolName  string `json:"tool_name"`
}

type MCPOAuthClient struct {
	Base
	ClientID     string    `gorm:"size:512;uniqueIndex;not null" json:"client_id"`
	ClientName   string    `gorm:"size:255;not null" json:"client_name"`
	RedirectURIs []string  `gorm:"type:text;serializer:json" json:"redirect_uris"`
	LastUsedAt   time.Time `json:"last_used_at"`
}

func (MCPOAuthClient) TableName() string { return "t_mcp_oauth_client" }

type MCPOAuthToken struct {
	Base
	TokenHash        string                `gorm:"size:64;uniqueIndex;not null" json:"-"`
	RefreshTokenHash string                `gorm:"size:64;uniqueIndex" json:"-"`
	UserID           string                `gorm:"size:36;index;not null" json:"user_id"`
	ClientID         string                `gorm:"size:512;index;not null" json:"client_id"`
	OrganizationID   string                `gorm:"size:36;index;not null" json:"organization_id"`
	Resource         string                `gorm:"size:512;not null" json:"resource"`
	Scope            string                `gorm:"size:255;not null" json:"scope"`
	ExpiresAt        time.Time             `gorm:"index;not null" json:"expires_at"`
	RefreshExpiresAt time.Time             `gorm:"index;not null" json:"refresh_expires_at"`
	Revoked          bool                  `gorm:"not null;default:false" json:"revoked"`
	SessionID        string                `gorm:"size:36;index" json:"session_id"`
	AllowedTools     []MCPOAuthAllowedTool `gorm:"type:text;serializer:json" json:"allowed_tools,omitempty"`
}

func (MCPOAuthToken) TableName() string { return "t_mcp_oauth_token" }
