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

package service

import (
	"context"
	"crypto/sha256"
	"errors"
	"fmt"
	"sync"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/sven-victor/ez-console/pkg/cache"
	"github.com/sven-victor/ez-console/pkg/db"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-utils/safe"
	"gorm.io/gorm"
)

// RegisterSessionDelayedWriteChannels registers the session last-active delayed writer.
func RegisterSessionDelayedWriteChannels() {
	cache.RegisterDelayedWriteChannel(cache.DelayedWriteSessionLastActive, flushSessionLastActive)
}

func flushSessionLastActive(ctx context.Context, tx *gorm.DB, pending map[string]time.Time) error {
	for sessionID, at := range pending {
		if err := tx.Model(&model.Session{}).Where("resource_id = ?", sessionID).Update("last_active_at", at).Error; err != nil {
			return err
		}
	}
	return nil
}

type sessionService struct {
	baseService GeoIPService
}

type SessionService interface {
	DeleteSession(ctx context.Context, userID, token string) error
	CreateSession(ctx context.Context, user *model.User, token, ipAddress, userAgent string, expiredAt time.Time, temporaryRoleIDs ...string) (*model.Session, error)
	GetUserSessions(ctx context.Context, userID string, currentSessionID string, language string) ([]SessionInfo, error)
	TerminateSession(ctx context.Context, sessionID string, currentUserID string) error
	TerminateOtherSessions(ctx context.Context, userID string, currentSessionID string, includeMCP bool) error
	GetSessionByToken(ctx context.Context, token string) (*model.Session, error)
	UpdateSessionActivity(ctx context.Context, sessionID string) error
	GetCurrentSessionID(c *gin.Context) string
}

var (
	sessionServiceOnce     sync.Once
	sessionServiceInstance SessionService
)

// NewSessionService creates a new session service
func NewSessionService(_ context.Context, svc BaseService) SessionService {
	sessionServiceOnce.Do(func() {
		sessionServiceInstance = &sessionService{baseService: svc}
	})
	return sessionServiceInstance
}

// SessionInfo session information
type SessionInfo struct {
	ID               string    `json:"id"`
	Type             string    `json:"type"`
	IPAddress        string    `json:"ip_address"`
	UserAgent        string    `json:"user_agent"`
	Location         string    `json:"location"`
	ClientName       string    `json:"client_name,omitempty"`
	OrganizationID   string    `json:"organization_id,omitempty"`
	OrganizationName string    `json:"organization_name,omitempty"`
	CreatedAt        time.Time `json:"created_at"`
	LastActiveAt     time.Time `json:"last_active_at"`
	ExpiresAt        time.Time `json:"expires_at"`
	IsCurrent        bool      `json:"is_current"`
}

// DeleteSession deletes a session record and removes the corresponding cache entry.
func (s *sessionService) DeleteSession(ctx context.Context, userID, token string) error {
	tokenHash := safe.NewHash(sha256.New, []byte(token)).HexString(64)
	cache.PublishInvalidate(ctx, cache.CacheNameSessions, tokenHash)
	return db.Session(ctx).Where("user_id = ? AND token = ? AND (type = ? OR type = '' OR type IS NULL)", userID, tokenHash, model.SessionTypeConsole).Delete(&model.Session{}).Error
}

// CreateSession creates a new session record and populates the session cache.
// oauthTemporaryRoleIDs, when non-empty, stores OAuth role IDs for the
// temporary role mapping mode so they survive cache eviction.
func (s *sessionService) CreateSession(ctx context.Context, user *model.User, token, ipAddress, userAgent string, expiredAt time.Time, temporaryRoleIDs ...string) (*model.Session, error) {
	session := &model.Session{
		UserID:       user.ResourceID,
		Token:        safe.NewHash(sha256.New, []byte(token)).HexString(64),
		IPAddress:    ipAddress,
		UserAgent:    userAgent,
		LastActiveAt: time.Now(),
		ExpiredAt:    expiredAt,
		IsValid:      true,
		Source:       user.Source,
		Type:         model.SessionTypeConsole,
	}

	if len(temporaryRoleIDs) > 0 {
		session.TemporaryRoleIDs = temporaryRoleIDs
	}

	if err := db.Session(ctx).Create(session).Error; err != nil {
		return nil, fmt.Errorf("failed to create session record: %w", err)
	}

	cs := cache.NewCachedSession(session, user)
	if len(temporaryRoleIDs) > 0 {
		cs.RoleIDs = temporaryRoleIDs
		cs.IsTemporaryRoles = true
	}
	_ = cache.Sessions.Set(ctx, session.Token, cs)

	return session, nil
}

// GetUserSessions gets all sessions for a user
func (s *sessionService) GetUserSessions(ctx context.Context, userID string, currentSessionID string, language string) ([]SessionInfo, error) {
	var sessions []model.Session
	if err := db.Session(ctx).Where("user_id = ? AND is_valid = ?", userID, true).Find(&sessions).Error; err != nil {
		return nil, fmt.Errorf("failed to get session list: %w", err)
	}

	sessionInfos := make([]SessionInfo, 0, len(sessions))
	for _, session := range sessions {
		if session.IsExpired() {
			continue
		}

		info := SessionInfo{
			ID:           session.ResourceID,
			Type:         string(model.SessionTypeConsole),
			IPAddress:    session.IPAddress,
			UserAgent:    session.UserAgent,
			CreatedAt:    session.CreatedAt,
			LastActiveAt: sessionLastActiveAt(session),
			ExpiresAt:    session.ExpiredAt,
			IsCurrent:    session.ResourceID == currentSessionID,
		}
		if session.IsMCP() {
			info.Type = string(model.SessionTypeMCP)
			info.IsCurrent = false
			info.ClientName = session.UserAgent
			s.fillMCPSessionInfo(ctx, &session, &info)
		} else {
			info.Location = s.baseService.MustGetLocation(ctx, session.IPAddress, language)
		}
		sessionInfos = append(sessionInfos, info)
	}

	return sessionInfos, nil
}

func sessionLastActiveAt(session model.Session) time.Time {
	if pending, ok := cache.PendingDelayedWrite(cache.DelayedWriteSessionLastActive, session.ResourceID); ok && pending.After(session.LastActiveAt) {
		return pending
	}
	return session.LastActiveAt
}

func (s *sessionService) fillMCPSessionInfo(ctx context.Context, session *model.Session, info *SessionInfo) {
	var token model.MCPOAuthToken
	err := db.Session(ctx).Where("session_id = ? AND revoked = ?", session.ResourceID, false).
		Order("id DESC").First(&token).Error
	if err != nil {
		return
	}
	info.OrganizationID = token.OrganizationID
	var org model.Organization
	if err := db.Session(ctx).Where("resource_id = ?", token.OrganizationID).First(&org).Error; err == nil {
		info.OrganizationName = org.Name
	}
	var client model.MCPOAuthClient
	if err := db.Session(ctx).Where("client_id = ?", token.ClientID).First(&client).Error; err == nil && client.ClientName != "" {
		info.ClientName = client.ClientName
		info.UserAgent = client.ClientName
	} else if info.UserAgent == "" {
		info.UserAgent = token.ClientID
		info.ClientName = token.ClientID
	}
}

// TerminateSession terminates a specified session and removes its cache entry.
func (s *sessionService) TerminateSession(ctx context.Context, sessionID string, currentUserID string) error {
	var session model.Session
	if err := db.Session(ctx).Where("resource_id = ?", sessionID).First(&session).Error; err != nil {
		return fmt.Errorf("session not found: %w", err)
	}

	if session.UserID != currentUserID {
		return errors.New("no permission to terminate this session")
	}

	session.Invalidate()
	if err := db.Session(ctx).Select("IsValid").Save(&session).Error; err != nil {
		return fmt.Errorf("failed to terminate session: %w", err)
	}

	if session.IsMCP() {
		if err := db.Session(ctx).Model(&model.MCPOAuthToken{}).
			Where("session_id = ? AND user_id = ?", session.ResourceID, currentUserID).
			Update("revoked", true).Error; err != nil {
			return fmt.Errorf("failed to revoke MCP session tokens: %w", err)
		}
		cache.InvalidateMCPServer(ctx, currentUserID)
		return nil
	}

	cache.PublishInvalidate(ctx, cache.CacheNameSessions, session.Token)
	return nil
}

// TerminateOtherSessions terminates all sessions except the current one and
// removes their cache entries.
func (s *sessionService) TerminateOtherSessions(ctx context.Context, userID string, currentSessionID string, includeMCP bool) error {
	query := db.Session(ctx).Select("resource_id", "token", "type").
		Where("user_id = ? AND resource_id != ? AND is_valid = ?", userID, currentSessionID, true)
	if !includeMCP {
		query = query.Where("type = ? OR type = '' OR type IS NULL", model.SessionTypeConsole)
	}
	var sessions []model.Session
	if err := query.Find(&sessions).Error; err != nil {
		return fmt.Errorf("failed to query other sessions: %w", err)
	}

	ids := make([]string, 0, len(sessions))
	mcpIDs := make([]string, 0)
	for _, sess := range sessions {
		ids = append(ids, sess.ResourceID)
		if sess.IsMCP() {
			mcpIDs = append(mcpIDs, sess.ResourceID)
		}
	}
	if len(ids) == 0 {
		return nil
	}

	result := db.Session(ctx).Model(&model.Session{}).
		Where("resource_id IN ?", ids).
		Updates(map[string]interface{}{"is_valid": false})
	if result.Error != nil {
		return fmt.Errorf("failed to terminate other sessions: %w", result.Error)
	}

	for _, sess := range sessions {
		if sess.IsConsole() {
			cache.PublishInvalidate(ctx, cache.CacheNameSessions, sess.Token)
		}
	}
	if len(mcpIDs) > 0 {
		if err := db.Session(ctx).Model(&model.MCPOAuthToken{}).
			Where("user_id = ? AND session_id IN ?", userID, mcpIDs).
			Update("revoked", true).Error; err != nil {
			return fmt.Errorf("failed to revoke MCP session tokens: %w", err)
		}
		cache.InvalidateMCPServer(ctx, userID)
	}
	return nil
}

// GetSessionByToken gets a session by token
func (s *sessionService) GetSessionByToken(ctx context.Context, token string) (*model.Session, error) {
	var session model.Session
	if err := db.Session(ctx).Where("token = ? AND is_valid = ? AND (type = ? OR type = '' OR type IS NULL)", token, true, model.SessionTypeConsole).First(&session).Error; err != nil {
		return nil, fmt.Errorf("session not found or invalid: %w", err)
	}

	if session.IsExpired() {
		session.Invalidate()
		db.Session(ctx).Select("IsValid").Save(&session)
		cache.PublishInvalidate(ctx, cache.CacheNameSessions, session.Token)
		return nil, errors.New("session expired")
	}

	return &session, nil
}

// UpdateSessionActivity updates session activity information
func (s *sessionService) UpdateSessionActivity(ctx context.Context, sessionID string) error {
	result := db.Session(ctx).Model(&model.Session{}).
		Where("resource_id = ?", sessionID).
		Updates(map[string]interface{}{
			"last_active_at": time.Now(),
		})

	if result.Error != nil {
		return fmt.Errorf("failed to update session activity information: %w", result.Error)
	}

	return nil
}

// GetCurrentSessionID gets the current session ID from the request context
func (s *sessionService) GetCurrentSessionID(c *gin.Context) string {
	sessionInterface, exists := c.Get("session")
	if !exists {
		return ""
	}

	session, ok := sessionInterface.(*model.Session)
	if !ok {
		return ""
	}

	return session.ResourceID
}
