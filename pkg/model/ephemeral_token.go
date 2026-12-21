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

// EphemeralTokenPurpose identifies why a short-lived token was issued.
type EphemeralTokenPurpose string

const (
	EphemeralTokenOAuthState      EphemeralTokenPurpose = "oauth_state"
	EphemeralTokenMFALogin        EphemeralTokenPurpose = "mfa_login"
	EphemeralTokenMFAEmailSend    EphemeralTokenPurpose = "mfa_email_send"
	EphemeralTokenMFAActivation   EphemeralTokenPurpose = "mfa_activation"
	EphemeralTokenMFADisable      EphemeralTokenPurpose = "mfa_disable"
	EphemeralTokenUserActivation  EphemeralTokenPurpose = "user_activation"
	EphemeralTokenEmailChange     EphemeralTokenPurpose = "email_change"
	EphemeralTokenMCPOAuthCode    EphemeralTokenPurpose = "mcp_oauth_code"
	EphemeralTokenMCPOAuthRequest EphemeralTokenPurpose = "mcp_oauth_request"
)

// EphemeralToken stores short-lived, one-time-use tokens in the database so
// that OAuth state, MFA codes, and activation links work correctly across
// multiple backend instances.  The token value is never stored in plain
// text — only its SHA-256 hash is persisted.  Sensitive payload data is
// stored encrypted using the application encrypt-key.
type EphemeralToken struct {
	Base
	Purpose   EphemeralTokenPurpose `gorm:"column:purpose;size:32;not null;index;index:idx_ephemeral_token_purpose_subject,priority:1"`
	Subject   string                `gorm:"column:subject;size:36;index:idx_ephemeral_token_purpose_subject,priority:2" json:"-"`
	TokenHash string                `gorm:"column:token_hash;uniqueIndex;size:64;not null"`
	Payload   string                `gorm:"column:payload;type:text" encrypt:"inline"`
	ExpiresAt time.Time             `gorm:"column:expires_at;index;not null"`
}

func (EphemeralToken) TableName() string { return "t_ephemeral_token" }
