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
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"os"
	"sync"
	"time"

	"github.com/go-kit/log/level"
	"github.com/go-ldap/ldap/v3"
	"github.com/google/uuid"
	"github.com/pquerna/otp/totp"
	"github.com/sven-victor/ez-utils/log"
	"github.com/sven-victor/ez-utils/safe"
	w "github.com/sven-victor/ez-utils/wrapper"
	"go.opentelemetry.io/otel"
	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"

	"github.com/sven-victor/ez-console/pkg/cache"
	clientsldap "github.com/sven-victor/ez-console/pkg/clients/ldap"
	"github.com/sven-victor/ez-console/pkg/config"
	"github.com/sven-victor/ez-console/pkg/db"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/taskscheduler"
	"github.com/sven-victor/ez-console/pkg/util"
)

type UserChangeHook func(ctx context.Context, tx *gorm.DB, oldUser, newUser *model.User) error
type UserRoleChangeHook func(ctx context.Context, tx *gorm.DB, userId string, oldRoles, newRoles []model.Role) error

// UserService provides user-related services
type UserService interface {
	LDAPService
	OAuthService
	RegisterUserChangeHook(hook UserChangeHook)
	RegisterUserRoleChangeHook(hook UserRoleChangeHook)
	UserLoginFailed(ctx context.Context, user *model.User) error
	LoginWithMFA(ctx context.Context, mfaCode, mfaToken string) (*LoginResponse, error)
	GenerateMFA(ctx context.Context, user *model.User, source middleware.JWTIssuer) (*LoginResponse, error)
	IsDisableLocalUserLogin(ctx context.Context) (bool, error)
	Login(ctx context.Context, username, password string) (*LoginResponse, error)
	IsPasswordComplexityMet(ctx context.Context, password string) (bool, error)
	CreateUser(ctx context.Context, req CreateUserRequest, baseURL string) (*model.User, error)
	ResendActivationEmail(ctx context.Context, userID string, baseURL string) error
	ActivateUser(ctx context.Context, req ActivateUserRequest) (*model.User, error)
	Register(ctx context.Context, req CreateUserRequest) (*model.User, error)
	GetUserIDByUsername(ctx context.Context, username string) (string, error)
	GetUserByID(ctx context.Context, id string, opts ...WithGetUserByIDOptions) (*model.User, error)
	ListUsers(ctx context.Context, keywords, status string, current, pageSize int) ([]model.User, int64, error)
	PatchUser(ctx context.Context, id string, req UpdateUserRequest) (*model.User, error)
	SendEmailChangeCode(ctx context.Context, userID, email string) (string, error)
	ConfirmEmailChange(ctx context.Context, userID, email, token, code string) (*model.User, error)
	UpdateOwnProfile(ctx context.Context, userID string, req UpdateUserRequest) (*model.User, error)
	DeleteUser(ctx context.Context, id string) error
	ChangePassword(ctx context.Context, id string, req ChangePasswordRequest) error
	ResetPassword(ctx context.Context, userID string, newPassword string) (sendEmail bool, err error)
	EnableMFA(ctx context.Context, userID string, mfaType string) (*EnableMFAResponse, error)
	VerifyAndActivateEmailMFA(ctx context.Context, userID string, token string, code string) error
	VerifyAndActivateTOTPMFA(ctx context.Context, userID string, code string) error
	DisableMFA(ctx context.Context, userID string, verification DisableMFAVerification) error
	SendDisableMFACode(ctx context.Context, userID string) (string, error)
	AdminDisableMFA(ctx context.Context, targetUserID string) error
	AssignRoles(ctx context.Context, userID string, roleIDs []string) error
	GetLdapUsers(ctx context.Context, skipExisting bool) ([]model.User, error)
	RestoreUser(ctx context.Context, userID string) error
	UnlockUser(ctx context.Context, userID string) error
	RunUserChangeHooks(ctx context.Context, tx *gorm.DB, oldUser, newUser *model.User) error
	RunUserRoleChangeHooks(ctx context.Context, tx *gorm.DB, userId string, oldRoles, newRoles []model.Role) error
}

type userService struct {
	OAuthService
	LDAPService
	baseService         BaseService
	userChangeHooks     []UserChangeHook
	userRoleChangeHooks []UserRoleChangeHook
}

func initUserIndex(ctx context.Context) {
	ctx, span := otel.GetTracerProvider().Tracer(config.GetConfig().Tracing.ServiceName).Start(ctx, "Initialize User Index")
	defer span.End()
	traceId := span.SpanContext().TraceID()
	ctx, logger := log.NewContextLogger(ctx, log.WithTraceId(traceId.String()))
	// create Username+deleteAt index
	conn := db.Session(ctx)
	if !conn.Migrator().HasIndex(&model.User{}, "idx_t_user_username_deleteat") {
		level.Info(logger).Log("msg", "Creating index idx_t_user_username_deleteat")
		conn.Exec("CREATE UNIQUE INDEX idx_t_user_username_deleteat ON t_user (username, deleted_at)")
	}
	if conn.Migrator().HasIndex(&model.User{}, "idx_t_user_username") {
		level.Info(logger).Log("msg", "Dropping index idx_t_user_username")
		conn.Exec("DROP INDEX idx_t_user_username")
	}
	// create email+deleteAt index
	if !conn.Migrator().HasIndex(&model.User{}, "idx_t_user_email_deleteat") {
		level.Info(logger).Log("msg", "Creating index idx_t_user_email_deleteat")
		conn.Exec("CREATE INDEX idx_t_user_email_deleteat ON t_user (email, deleted_at)")
	}
	if conn.Migrator().HasIndex(&model.User{}, "idx_t_user_email") {
		level.Info(logger).Log("msg", "Dropping index idx_t_user_email")
		conn.Exec("DROP INDEX idx_t_user_email")
	}
}

var (
	userServiceInstance UserService
	userServiceOnce     sync.Once
)

func NewUserService(ctx context.Context, baseService BaseService) UserService {
	userServiceOnce.Do(func() {
		ldapService := NewLDAPService(ctx, baseService)
		inst := newUserService(ctx, baseService, ldapService)
		oauthService := NewOAuthService(baseService, inst)
		inst.OAuthService = oauthService
		taskscheduler.RegisterScheduledJob(&taskscheduler.ScheduledJobDef{
			ID:          "password-expiry-notify",
			Name:        "Password Expiry Notification",
			Spec:        "0 * * * *",
			Description: "Scan users hourly and send password expiry reminders once per password cycle",
			TaskType:    passwordExpiryNotificationTaskType,
			Runner:      taskscheduler.NewFuncTaskRunner(inst.runPasswordExpiryNotificationJob),
		})
		taskscheduler.RegisterScheduledJob(&taskscheduler.ScheduledJobDef{
			ID:          "inactive-account-lock",
			Name:        "Inactive Account Lock",
			Spec:        "0 * * * *",
			Description: "Scan users hourly and lock inactive accounts automatically",
			TaskType:    inactiveAccountLockTaskType,
			Runner:      taskscheduler.NewFuncTaskRunner(inst.runInactiveAccountLockJob),
		})
		userServiceInstance = inst
	})
	return userServiceInstance
}

// newUserService creates a user service
func newUserService(ctx context.Context, baseService BaseService, ldapService LDAPService) *userService {
	initUserIndex(ctx)
	return &userService{
		baseService: baseService,
		LDAPService: ldapService,
		userChangeHooks: []UserChangeHook{
			func(ctx context.Context, tx *gorm.DB, oldUser, newUser *model.User) error {
				if newUser == nil {
					// User deleted — invalidate all sessions and mark DB sessions invalid
					cache.InvalidateAndDisableUserSessions(ctx, tx, oldUser.ResourceID)
					return nil
				}
				if oldUser == nil {
					// User created
					return nil
				}
				if newUser.Status == model.UserStatusDisabled && oldUser.Status != model.UserStatusDisabled {
					// Admin disabled user — terminate all sessions
					cache.InvalidateAndDisableUserSessions(ctx, tx, newUser.ResourceID)
					return nil
				}
				// Skip cache update for login-failure-only changes (LoginAttempts / LockedUntil)
				if newUser.Email == oldUser.Email &&
					newUser.FullName == oldUser.FullName &&
					newUser.Phone == oldUser.Phone &&
					newUser.Avatar == oldUser.Avatar &&
					newUser.Status == oldUser.Status &&
					newUser.MFAEnabled == oldUser.MFAEnabled &&
					newUser.MFAEnforced == oldUser.MFAEnforced &&
					newUser.Source == oldUser.Source {
					return nil
				}
				// Meaningful user field changed — invalidate session caches so they rebuild on next request
				cache.InvalidateUserSessions(ctx, tx, newUser.ResourceID)
				return nil
			},
		},
		userRoleChangeHooks: []UserRoleChangeHook{
			func(ctx context.Context, tx *gorm.DB, userId string, oldRoles, newRoles []model.Role) error {
				cache.InvalidateUserSessions(ctx, tx, userId)
				return nil
			},
		},
	}
}

// LoginRequest login request parameters
type LoginRequest struct {
	Username string `json:"username"`
	Password string `json:"password"`
	MFACode  string `json:"mfa_code"`
	MFAToken string `json:"mfa_token"`
}

// LoginResponse login response
type LoginResponse struct {
	Token           string     `json:"token,omitempty"`
	MFAToken        string     `json:"mfa_token,omitempty"`
	MFAType         string     `json:"mfa_type,omitempty"`
	User            model.User `json:"user"`
	NeedsMFA        bool       `json:"needs_mfa"`
	PasswordExpired bool       `json:"password_expired"`
	ExpiresAt       time.Time  `json:"expires_at"`
	// OAuthTemporaryRoleIDs holds role ResourceIDs when RoleMappingMode is "temporary".
	// These are passed to CreateSession so they can be stored on the session row
	// and used instead of the user's persisted roles for the session lifetime.
	OAuthTemporaryRoleIDs []string `json:"-"`
}

// CreateUserRequest registration request parameters
type CreateUserRequest struct {
	Username    string   `json:"username" binding:"required"`
	Password    string   `json:"password" validate:"optional"`
	Email       string   `json:"email" binding:"omitempty,email"`
	FullName    string   `json:"full_name"`
	Phone       string   `json:"phone" validate:"optional"`
	Avatar      string   `json:"avatar" validate:"optional"`
	RoleIDs     []string `json:"role_ids"`
	MFAEnforced bool     `json:"mfa_enforced"`
}

// UpdateUserRequest update user request parameters
type UpdateUserRequest struct {
	Email       string    `json:"email" validate:"optional"`
	FullName    string    `json:"full_name" validate:"optional"`
	Phone       string    `json:"phone" validate:"optional"`
	Status      string    `json:"status" validate:"optional"`
	Avatar      string    `json:"avatar" validate:"optional"`
	RoleIDs     *[]string `json:"role_ids" validate:"optional"`
	MFAEnforced *bool     `json:"mfa_enforced" validate:"optional"`
	LDAPDN      string    `json:"ldap_dn" validate:"optional"`
	Source      string    `json:"source" validate:"optional"`
}

// ChangePasswordRequest change password request parameters
type ChangePasswordRequest struct {
	OldPassword string `json:"old_password" binding:"required"`
	NewPassword string `json:"new_password" binding:"required"`
}

// ResetPasswordRequest reset password request parameters
type ResetPasswordRequest struct {
	UserID      string `json:"-"`
	NewPassword string `json:"new_password" binding:"required"`
}

// EnableMFAResponse MFA enable response
type EnableMFAResponse struct {
	Secret string `json:"secret,omitempty"`
	QRCode string `json:"qr_code,omitempty"`
	Token  string `json:"token,omitempty"`
}

type MFATokenData struct {
	Token    string               `json:"token"`
	Code     string               `json:"code"`
	MFAType  string               `json:"mfa_type"`
	UserID   string               `json:"user_id"`
	Source   middleware.JWTIssuer `json:"source"`
	Attempts int                  `json:"attempts,omitempty"`
}

func (s *userService) RegisterUserChangeHook(hook UserChangeHook) {
	s.userChangeHooks = append(s.userChangeHooks, hook)
}

func (s *userService) RegisterUserRoleChangeHook(hook UserRoleChangeHook) {
	s.userRoleChangeHooks = append(s.userRoleChangeHooks, hook)
}

// clearExpiredLoginFailureLock resets the failure counter after a timed lockout ends.
// Permanent locks stay in place because LockedUntil is still in the future.
func clearExpiredLoginFailureLock(ctx context.Context, user *model.User) error {
	if user == nil || user.LockedUntil.IsZero() || user.IsLocked() {
		return nil
	}
	now := time.Now()
	result := sessionDB(ctx).Model(&model.User{}).
		Where("resource_id = ? AND locked_until <= ?", user.ResourceID, now).
		Updates(map[string]any{
			"login_attempts": 0,
			"locked_until":   time.Time{},
		})
	if result.Error != nil {
		return fmt.Errorf("failed to clear expired login lock: %w", result.Error)
	}
	if result.RowsAffected == 0 {
		var current model.User
		if err := sessionDB(ctx).Select("login_attempts", "locked_until").
			Where("resource_id = ?", user.ResourceID).First(&current).Error; err != nil {
			return fmt.Errorf("failed to re-read user after expired lock check: %w", err)
		}
		user.LoginAttempts = current.LoginAttempts
		user.LockedUntil = current.LockedUntil
		return nil
	}
	user.LoginAttempts = 0
	user.LockedUntil = time.Time{}
	return nil
}

func (s *userService) UserLoginFailed(ctx context.Context, user *model.User) error {
	oldUser, err := s.GetUserByID(ctx, user.ResourceID, WithCache(true), WithRoles(false), WithPermissions(false))
	if err != nil {
		return fmt.Errorf("failed to get user: %w", err)
	}
	if err := clearExpiredLoginFailureLock(ctx, oldUser); err != nil {
		return err
	}
	user.LoginAttempts = oldUser.LoginAttempts
	user.LockedUntil = oldUser.LockedUntil
	if oldUser.IsLocked() {
		return nil
	}
	securitySettings, err := s.baseService.GetSecuritySettings(ctx)
	if err != nil {
		return fmt.Errorf("failed to get security settings: %w", err)
	}
	dbConn := sessionDB(ctx)

	// Atomic increment — safe across concurrent nodes.
	if err := dbConn.Model(&model.User{}).
		Where("resource_id = ?", user.ResourceID).
		Update("login_attempts", gorm.Expr("login_attempts + 1")).Error; err != nil {
		return fmt.Errorf("failed to increment login attempts: %w", err)
	}

	// Re-read to get the current counter value after the atomic update.
	var updated model.User
	if err := dbConn.Select("resource_id", "login_attempts", "locked_until", "email", "username", "avatar", "full_name").
		Where("resource_id = ?", user.ResourceID).First(&updated).Error; err != nil {
		return fmt.Errorf("failed to re-read user after attempt increment: %w", err)
	}
	user.LoginAttempts = updated.LoginAttempts

	var lockedUntil *time.Time
	if securitySettings.LoginFailureLock && securitySettings.LoginFailureAttempts > 0 && user.LoginAttempts >= securitySettings.LoginFailureAttempts {
		var lockTime time.Time
		if securitySettings.LoginFailureLockoutMinutes > 0 {
			lockTime = time.Now().Add(time.Duration(securitySettings.LoginFailureLockoutMinutes) * time.Minute)
		} else {
			lockTime = time.Now().AddDate(100, 0, 0)
		}
		lockedUntil = &lockTime

		if updated.Email != "" {
			s.baseService.SendEmailFromTemplate(ctx, []string{updated.Email}, "User Locked", model.SettingSMTPLoginFailureLockTemplate, map[string]any{
				"Username": updated.Username,
				"UserID":   updated.ResourceID,
				"Email":    updated.Email,
				"Avatar":   updated.Avatar,
				"FullName": updated.FullName,
			})
		}
		tryCreateInboxForUser(ctx, s.baseService, &updated, model.InboxMessageLoginFailureLock, nil)
	}

	return dbConn.Transaction(func(tx *gorm.DB) error {
		if lockedUntil != nil {
			if err := tx.Model(&model.User{}).
				Where("resource_id = ?", user.ResourceID).
				Update("locked_until", lockedUntil).Error; err != nil {
				return fmt.Errorf("failed to lock user: %w", err)
			}
			user.LockedUntil = *lockedUntil
		}
		newUser := *oldUser
		newUser.LoginAttempts = user.LoginAttempts
		newUser.LockedUntil = user.LockedUntil
		return s.RunUserChangeHooks(ctx, tx, oldUser, &newUser)
	})
}

func (s *userService) LoginWithMFA(ctx context.Context, mfaCode, mfaToken string) (*LoginResponse, error) {
	securitySettings, err := s.baseService.GetSecuritySettings(ctx)
	if err != nil {
		return nil, util.ErrorResponse{
			HTTPCode: http.StatusInternalServerError,
			Code:     "E50012",
			Err:      err,
		}
	}

	var (
		tokenData MFATokenData
		user      *model.User
		outcome   mfaAttemptOutcome
	)
	err = GetEphemeralTokenService().Mutate(ctx, mfaToken, func(raw string) (string, bool, error) {
		if err := json.Unmarshal([]byte(raw), &tokenData); err != nil {
			return "", false, util.NewErrorMessage("E5001", "Failed to unmarshal MFA code", err)
		}
		loaded, err := s.GetUserByID(ctx, tokenData.UserID, WithPermissions(true), WithCache(true))
		if err != nil {
			return "", false, util.NewErrorMessage("E5001", "Failed to get user", err)
		}
		user = loaded
		if user.IsLocked() {
			return "", false, mfaLockedError(user)
		}
		if user.Status == model.UserStatusDisabled {
			return "", false, util.NewErrorMessage("E4011", "Account is disabled")
		}
		valid, err := matchLoginMFACode(ctx, tokenData, mfaCode, user)
		if err != nil {
			return "", false, err
		}
		next, consume, result := advanceMFAAttempt(tokenData, valid)
		tokenData = next
		outcome = result
		if consume {
			return "", true, nil
		}
		encoded, err := json.Marshal(next)
		if err != nil {
			return "", false, err
		}
		return string(encoded), false, nil
	})
	if err != nil {
		if errors.Is(err, ErrEphemeralTokenInvalidOrUsed) {
			return nil, util.NewErrorMessage("E5001", "Failed to get MFA code", err)
		}
		return nil, withLoginAuditUser(user, err)
	}
	switch outcome {
	case mfaAttemptRejected:
		s.UserLoginFailed(ctx, user)
		return nil, withLoginAuditUser(user, util.NewErrorMessage("E40036", "MFA verification code is invalid"))
	case mfaAttemptExhausted:
		s.UserLoginFailed(ctx, user)
		return nil, withLoginAuditUser(user, util.NewErrorMessage("E40038", "MFA verification failed, please log in again"))
	}
	{
		oldUser := *user
		oldUser.Roles = nil
		user.LoginAttempts = 0
		newUser := *user
		newUser.Roles = nil
		db.Session(ctx).Model(&user).Select("LoginAttempts").Updates(&newUser)
		s.RunUserChangeHooks(ctx, db.Session(ctx), &oldUser, &newUser)
	}

	// Generate JWT token
	token, err := middleware.GenerateToken(ctx, tokenData.Source, user.ResourceID, user.Username, time.Duration(securitySettings.SessionTimeoutMinutes)*time.Minute)
	if err != nil {
		return nil, withLoginAuditUser(user, errors.New("failed to generate token"))
	}

	passwordExpiryDays := securitySettings.PasswordExpiryDays
	if user.IsLDAPUser() {
		allowChangePassword, _ := s.baseService.GetBoolSetting(ctx, model.SettingLDAPAllowManageUserPassword, false)
		if !allowChangePassword {
			passwordExpiryDays = 0
		}
	}
	return &LoginResponse{
		Token:           token,
		User:            *user,
		PasswordExpired: user.Status == model.UserStatusPasswordExpired || (passwordExpiryDays > 0 && user.IsPasswordExpired(passwordExpiryDays)),
		ExpiresAt:       time.Now().Add(time.Duration(securitySettings.SessionTimeoutMinutes) * time.Minute),
	}, nil
}

func (s *userService) GenerateMFA(ctx context.Context, user *model.User, source middleware.JWTIssuer) (*LoginResponse, error) {
	logger := log.GetContextLogger(ctx)
	if user.MFAType == "email" {
		return issueEmailMFAChallenge(ctx, GetEphemeralTokenService(), user, source, func(ctx context.Context, code string, expiresAt time.Time) error {
			level.Info(logger).Log("msg", "Sending MFA code to user", "user", user.Username, "email", user.Email)
			return s.baseService.SendEmailFromTemplate(ctx, []string{user.Email}, "MFA Verification Code", model.SettingSMTPMFACodeTemplate, map[string]any{
				"Code":     code,
				"Username": user.Username,
				"UserID":   user.ResourceID,
				"Email":    user.Email,
				"Avatar":   user.Avatar,
				"FullName": user.FullName,
				"Expires":  expiresAt,
			})
		})
	}
	if user.MFAType != "totp" {
		return nil, util.NewErrorMessage("E5001", fmt.Sprintf("MFA type %s is not supported", user.MFAType))
	}
	token := MFATokenData{
		Token:   uuid.New().String(),
		MFAType: user.MFAType,
		UserID:  user.ResourceID,
		Source:  source,
	}
	expiresAt := time.Now().Add(mfaLoginCodeTTL)
	if err := GetEphemeralTokenService().Create(
		ctx,
		model.EphemeralTokenMFALogin,
		token.Token,
		w.JSONStringer(token).String(),
		time.Until(expiresAt),
	); err != nil {
		return nil, util.NewErrorMessage("E5001", "Failed to create MFA code", err)
	}
	return &LoginResponse{
		User:     *user,
		NeedsMFA: true,
		MFAType:  user.MFAType,
		MFAToken: token.Token,
	}, nil
}

// IsDisableLocalUserLogin checks if local user login is disabled
// If local user login is disabled, it will check LDAP and OAuth2 settings to determine if local user login is allowed
// If LDAP and OAuth2 are not enabled, it will return true
func (s *userService) IsDisableLocalUserLogin(ctx context.Context) (bool, error) {
	disableLocalUserLogin, err := s.baseService.GetBoolSetting(ctx, model.SettingSystemDisableLocalUserLogin, false)
	if err != nil {
		return false, err
	}
	if disableLocalUserLogin {
		ldapEnabled, err := s.baseService.GetBoolSetting(ctx, model.SettingLDAPEnabled, false)
		if err != nil {
			return false, err
		}
		if ldapEnabled {
			return true, nil
		}
		oauthEnabled, err := s.baseService.GetBoolSetting(ctx, model.SettingOAuthEnabled, false)
		if err != nil {
			return false, err
		}
		if oauthEnabled {
			return true, nil
		}
	}
	return false, nil
}

// Login user login verification
func (s *userService) Login(ctx context.Context, username, password string) (*LoginResponse, error) {
	dbConn := db.Session(ctx)
	securitySettings, err := s.baseService.GetSecuritySettings(ctx)
	if err != nil {
		return nil, util.ErrorResponse{
			HTTPCode: http.StatusInternalServerError,
			Code:     "E50012",
			Err:      err,
		}
	}

	// Attempt LDAP authentication
	user, err := s.LDAPService.AuthenticateLDAPUser(ctx, username, password)
	if err != nil {
		return nil, util.ErrorResponse{
			HTTPCode: http.StatusUnauthorized,
			Code:     "E4011",
			Err:      err,
			Message:  "Invalid username or password",
		}
	}

	if disableLocalUserLogin, err := s.IsDisableLocalUserLogin(ctx); err != nil {
		return nil, util.NewErrorMessage("E5001", "System error, please contact the administrator", err)
	} else if disableLocalUserLogin {
		return nil, util.NewErrorMessage("E4011", "Local user login is disabled")
	}
	if user == nil {
		// Find user
		user = &model.User{}
		err := dbConn.Where("username = ? OR email = ?", username, username).First(&user).Error
		if err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				return nil, util.NewErrorMessage("E4011", "Invalid username or password", err)
			}
			return nil, util.NewErrorMessage("E5001", "System error, please contact the administrator", err)
		}

		if err := clearExpiredLoginFailureLock(ctx, user); err != nil {
			return nil, util.NewErrorMessage("E5001", "System error, please contact the administrator", err)
		}

		// Verify password
		if !user.CheckPassword(password) {
			s.UserLoginFailed(ctx, user)

			return nil, util.ErrorResponse{
				HTTPCode: http.StatusUnauthorized,
				Code:     "E4011",
				Err:      err,
				Message:  "Invalid username or password",
			}
		}
		user.Source = model.UserSourceLocal
	}

	// Verify user status
	if user.Status == model.UserStatusDisabled {
		return nil, util.ErrorResponse{
			HTTPCode: http.StatusUnauthorized,
			Code:     "E4011",
			Err:      err,
			Message:  "Account is disabled",
		}
	}

	if user.Status == model.UserStatusPendingActivation {
		return nil, util.ErrorResponse{
			HTTPCode: http.StatusUnauthorized,
			Code:     "E4011",
			Err:      err,
			Message:  "Account is not activated, please check your activation email",
		}
	}

	// Check user account lock status
	if user.IsLocked() {
		return nil, util.ErrorResponse{
			HTTPCode: http.StatusUnauthorized,
			Code:     "E4011",
			Err:      err,
			Message:  "Account is locked, please try again later",
		}
	}

	// Verify MFA
	if user.MFAEnabled {
		return s.GenerateMFA(ctx, user, middleware.JWTIssuerLogin)
	}

	user, err = s.GetUserByID(ctx, user.ResourceID, WithCache(true), WithRoles(true), WithPermissions(true))
	if err != nil {
		return nil, err
	}

	{
		oldUser := *user
		oldUser.Roles = nil
		user.LastLogin = time.Now()
		user.LoginAttempts = 0
		newUser := *user
		newUser.Roles = nil

		// Login successful, update login information
		dbConn.Select("LastLogin", "LoginAttempts").Save(&newUser)
		s.RunUserChangeHooks(ctx, dbConn, &oldUser, &newUser)
	}

	user.MFASecret = nil // For security reasons, do not return the MFA secret in the response
	// Generate JWT token
	token, err := middleware.GenerateToken(ctx, middleware.JWTIssuerLogin, user.ResourceID, user.Username, time.Duration(securitySettings.SessionTimeoutMinutes)*time.Minute)
	if err != nil {
		return nil, errors.New("failed to generate token")
	}
	{
		mfaEnforced, _ := s.baseService.GetBoolSetting(ctx, model.SettingMFAEnforced, false)
		if mfaEnforced {
			user.MFAEnforced = true
		}
	}
	// If MFA is enforced but the user has not enabled MFA, do not return the user's permission information
	if user.MFAEnforced && !user.MFAEnabled {
		user.Roles = []model.Role{}
	}
	passwordExpiryDays := securitySettings.PasswordExpiryDays
	if user.IsLDAPUser() {
		allowChangePassword, _ := s.baseService.GetBoolSetting(ctx, model.SettingLDAPAllowManageUserPassword, false)
		if !allowChangePassword {
			passwordExpiryDays = 0
		}
	}
	// Return login result
	return &LoginResponse{
		Token:           token,
		User:            *user,
		NeedsMFA:        false,
		PasswordExpired: user.Status == model.UserStatusPasswordExpired || (passwordExpiryDays > 0 && user.IsPasswordExpired(passwordExpiryDays)),
		ExpiresAt:       time.Now().Add(time.Duration(securitySettings.SessionTimeoutMinutes) * time.Minute),
	}, nil
}

func (s *userService) createUser(ctx context.Context, req CreateUserRequest) (*model.User, error) {
	dbConn := db.Session(ctx)
	// Check if username already exists
	var existingUser model.User
	result := dbConn.Where("username = ?", req.Username).First(&existingUser)
	if result.Error == nil {
		return nil, util.NewErrorMessage("E4001", fmt.Sprintf("username %s already exists", req.Username))
	} else if !errors.Is(result.Error, gorm.ErrRecordNotFound) {
		return nil, util.NewErrorMessage("E5001", "System error, please contact the administrator", result.Error)
	}

	// Check if email already exists
	result = dbConn.Where("email = ?", req.Email).First(&existingUser)
	if result.Error == nil {
		return nil, util.NewErrorMessage("E4001", fmt.Sprintf("email %s already exists", req.Email))
	} else if !errors.Is(result.Error, gorm.ErrRecordNotFound) {
		return nil, util.NewErrorMessage("E5001", "System error, please contact the administrator", result.Error)
	}

	// Create user object
	status := model.UserStatusActive
	if req.Password == "" {
		status = model.UserStatusPendingActivation
	}
	user := model.User{
		Username:    req.Username,
		Email:       req.Email,
		FullName:    req.FullName,
		Phone:       req.Phone,
		Avatar:      req.Avatar,
		Status:      status,
		MFAEnforced: req.MFAEnforced,
	}

	// Generate avatar if not provided
	if user.Avatar == "" {
		user.Avatar = util.GenerateAvatar(req.Username)
	}

	// Set password only when provided
	if req.Password != "" {
		if err := user.SetPassword(req.Password); err != nil {
			return nil, util.NewErrorMessage("E5001", "Failed to set password", err)
		}
	}
	if err := s.validateRoleAssignment(ctx, req.RoleIDs); err != nil {
		return nil, err
	}
	err := dbConn.Transaction(func(tx *gorm.DB) error {
		// Create user in database
		if err := tx.Create(&user).Error; err != nil {
			return util.NewErrorMessage("E5001", "Failed to create user: database error", err)
		}
		// Assign roles
		if len(req.RoleIDs) > 0 {
			if err := tx.Where("resource_id IN ?", req.RoleIDs).Find(&user.Roles).Error; err != nil {
				return util.NewErrorMessage("E5001", "Failed to update user roles: database error", err)
			}
			if err := tx.Model(&user).Association("Roles").Append(user.Roles); err != nil {
				return util.NewErrorMessage("E5001", "Failed to assign roles to user: database error", err)
			}
			if err := s.RunUserRoleChangeHooks(ctx, tx, user.ResourceID, nil, user.Roles); err != nil {
				return util.NewErrorMessage("E5001", "Failed to run user role change hooks: system error", err)
			}
		}
		newUser := user
		newUser.Roles = nil
		if err := s.RunUserChangeHooks(ctx, tx, nil, &newUser); err != nil {
			return util.NewErrorMessage("E5001", "Failed to run user change hooks: system error", err)
		}
		return nil
	})
	if err != nil {
		return nil, util.NewErrorMessage("E5001", "Failed to create user: system error", err)
	}
	return &user, nil
}

// IsPasswordComplexityMet checks if the password meets the complexity requirements
func (s *userService) IsPasswordComplexityMet(ctx context.Context, password string) (bool, error) {
	// Get password complexity setting
	complexitySetting, err := s.baseService.GetStringSetting(ctx, model.SettingPasswordComplexity, string(model.PasswordComplexityMedium))
	if err != nil {
		return false, err
	}

	complexity := model.PasswordComplexity(complexitySetting)

	// Get minimum password length
	minLength, err := s.baseService.GetIntSetting(ctx, model.SettingPasswordMinLength, 8)
	if err != nil {
		return false, err
	}

	// Check password length
	if len(password) < minLength {
		return false, nil
	}

	// Check password complexity
	switch complexity {
	case model.PasswordComplexityLow:
		// Any characters allowed
		return true, nil
	case model.PasswordComplexityMedium:
		// At least two character types combination
		return passwordContainsAtLeast(password, 2), nil
	case model.PasswordComplexityHigh:
		// Must contain uppercase, lowercase letters and numbers
		return hasUppercase(password) && hasLowercase(password) && hasDigit(password), nil
	case model.PasswordComplexityVeryHigh:
		// Must contain uppercase, lowercase letters, numbers and special characters
		return hasUppercase(password) && hasLowercase(password) && hasDigit(password) && hasSpecial(password), nil
	default:
		// Default to medium complexity
		return passwordContainsAtLeast(password, 2), nil
	}
}

// CreateUser creates a new user
func (s *userService) CreateUser(ctx context.Context, req CreateUserRequest, baseURL string) (*model.User, error) {
	if req.Password == "" {
		// No password provided: require email to send activation link
		if req.Email == "" {
			return nil, fmt.Errorf("password is required when email is not provided")
		}
	} else {
		// Validate password complexity
		isValid, err := s.IsPasswordComplexityMet(ctx, req.Password)
		if err != nil {
			return nil, fmt.Errorf("check password complexity failed: %w", err)
		}
		if !isValid {
			minLength, _ := s.baseService.GetIntSetting(ctx, model.SettingPasswordMinLength, 8)
			complexityType, _ := s.baseService.GetStringSetting(ctx, model.SettingPasswordComplexity, string(model.PasswordComplexityMedium))

			var complexityMessage string
			switch model.PasswordComplexity(complexityType) {
			case model.PasswordComplexityLow:
				complexityMessage = "can be any character"
			case model.PasswordComplexityMedium:
				complexityMessage = "must contain any two combinations of uppercase letters, lowercase letters, and numbers"
			case model.PasswordComplexityHigh:
				complexityMessage = "must contain uppercase letters, lowercase letters, and numbers"
			case model.PasswordComplexityVeryHigh:
				complexityMessage = "must contain uppercase letters, lowercase letters, numbers, and special characters"
			}

			return nil, fmt.Errorf("password does not meet complexity requirements, password length must be at least %d, %s", minLength, complexityMessage)
		}
	}

	user, err := s.createUser(ctx, req)
	if err != nil {
		return nil, err
	}

	// Send activation email when no password was provided
	if req.Password == "" {
		if err := s.sendActivationEmail(ctx, user, baseURL); err != nil {
			// Log the error but do not fail the request; admin can resend later
			logger := log.GetContextLogger(ctx)
			level.Error(logger).Log("msg", "Failed to send activation email", "user", user.Username, "err", err)
		}
	}

	return user, nil
}

// ResendActivationEmail regenerates the activation token and resends the activation email.
func (s *userService) ResendActivationEmail(ctx context.Context, userID string, baseURL string) error {
	user, err := s.GetUserByID(ctx, userID, WithCache(false), WithRoles(false), WithPermissions(false))
	if err != nil {
		return err
	}
	if user.Status != model.UserStatusPendingActivation {
		return util.NewErrorMessage("E4093", "User is not pending activation")
	}
	if user.Email == "" {
		return util.NewErrorMessage("E4002", "User has no email address")
	}
	return s.sendActivationEmail(ctx, user, baseURL)
}

// sendActivationEmail generates an activation token and sends the activation email.
func (s *userService) sendActivationEmail(ctx context.Context, user *model.User, baseURL string) error {
	token := uuid.New().String()
	expiresAt := time.Now().Add(48 * time.Hour)
	if err := GetEphemeralTokenService().Create(
		ctx,
		model.EphemeralTokenUserActivation,
		token,
		user.ResourceID,
		time.Until(expiresAt),
	); err != nil {
		return fmt.Errorf("failed to create activation token: %w", err)
	}

	activationURL := fmt.Sprintf("%s/activate?token=%s", baseURL, token)
	fullName := user.FullName
	if fullName == "" {
		fullName = user.Username
	}
	return s.baseService.SendEmailFromTemplate(ctx, []string{user.Email}, "Activate Your Account", model.SettingSMTPActivationTemplate, map[string]any{
		"Username":      user.Username,
		"FullName":      fullName,
		"Email":         user.Email,
		"Avatar":        user.Avatar,
		"ActivationURL": activationURL,
		"Expires":       expiresAt,
	})
}

// ActivateUserRequest holds the token and new password for account activation.
type ActivateUserRequest struct {
	Token    string `json:"token" binding:"required"`
	Password string `json:"password" binding:"required"`
}

// ActivateUser validates the activation token and sets the user's password, activating the account.
func (s *userService) ActivateUser(ctx context.Context, req ActivateUserRequest) (*model.User, error) {
	userID, err := GetEphemeralTokenService().ConsumeAndGetPayload(ctx, req.Token)
	if err != nil {
		return nil, util.NewErrorMessage("E4041", "Invalid or expired activation token", err)
	}

	user, err := s.GetUserByID(ctx, userID, WithCache(false), WithRoles(false), WithPermissions(false))
	if err != nil {
		return nil, util.NewErrorMessage("E4041", "Invalid or expired activation token", err)
	}

	if user.Status != model.UserStatusPendingActivation {
		return nil, util.NewErrorMessage("E4093", "Account is already activated")
	}

	// Validate password complexity
	isValid, err := s.IsPasswordComplexityMet(ctx, req.Password)
	if err != nil {
		return nil, fmt.Errorf("check password complexity failed: %w", err)
	}
	if !isValid {
		minLength, _ := s.baseService.GetIntSetting(ctx, model.SettingPasswordMinLength, 8)
		complexityType, _ := s.baseService.GetStringSetting(ctx, model.SettingPasswordComplexity, string(model.PasswordComplexityMedium))
		var complexityMessage string
		switch model.PasswordComplexity(complexityType) {
		case model.PasswordComplexityLow:
			complexityMessage = "can be any character"
		case model.PasswordComplexityMedium:
			complexityMessage = "must contain any two combinations of uppercase letters, lowercase letters, and numbers"
		case model.PasswordComplexityHigh:
			complexityMessage = "must contain uppercase letters, lowercase letters, and numbers"
		case model.PasswordComplexityVeryHigh:
			complexityMessage = "must contain uppercase letters, lowercase letters, numbers, and special characters"
		}
		return nil, fmt.Errorf("password does not meet complexity requirements, password length must be at least %d, %s", minLength, complexityMessage)
	}

	now := time.Now()
	if err := user.SetPassword(req.Password); err != nil {
		return nil, fmt.Errorf("failed to set password: %w", err)
	}

	err = db.Session(ctx).Transaction(func(tx *gorm.DB) error {
		oldUser := *user
		user.Status = model.UserStatusActive
		user.PasswordChangedAt = now
		if err := tx.Model(user).Select("Password", "Salt", "Status", "PasswordChangedAt").Save(user).Error; err != nil {
			return fmt.Errorf("failed to activate user: %w", err)
		}
		if err := s.resetPasswordExpiryNotifyAtTx(ctx, tx, user.ResourceID); err != nil {
			return fmt.Errorf("failed to reset password expiry notification state: %w", err)
		}
		return s.RunUserChangeHooks(ctx, tx, &oldUser, user)
	})
	if err != nil {
		return nil, err
	}

	return user, nil
}

// Register user registration, called internally
func (s *userService) Register(ctx context.Context, req CreateUserRequest) (*model.User, error) {
	return s.createUser(ctx, req)
}

// GetUserIDByUsername gets user ID by username
func (s *userService) GetUserIDByUsername(ctx context.Context, username string) (string, error) {
	var userId string
	if err := db.Session(ctx).Model(&model.User{}).Where(&model.User{Username: username}).Select("resource_id").First(&userId).Error; err != nil {
		return "", err
	}
	return userId, nil
}

type GetUserByIDOptions struct {
	WithRoles       bool
	WithCache       bool
	WithPermissions bool
	WithSoftDeleted bool
}

type WithGetUserByIDOptions func(opts *GetUserByIDOptions)

func WithRoles(withRoles bool) WithGetUserByIDOptions {
	return func(opts *GetUserByIDOptions) {
		opts.WithRoles = withRoles
	}
}

func WithCache(withCache bool) WithGetUserByIDOptions {
	return func(opts *GetUserByIDOptions) {
		opts.WithCache = withCache
	}
}

func WithPermissions(withPermissions bool) WithGetUserByIDOptions {
	return func(opts *GetUserByIDOptions) {
		opts.WithPermissions = withPermissions
	}
}

func WithSoftDeleted(withSoftDeleted bool) WithGetUserByIDOptions {
	return func(opts *GetUserByIDOptions) {
		opts.WithSoftDeleted = withSoftDeleted
	}
}

// GetUserByID gets user by ID
func (s *userService) GetUserByID(ctx context.Context, id string, opts ...WithGetUserByIDOptions) (*model.User, error) {
	if id == "" {
		return nil, errors.New("user ID cannot be empty")
	}

	option := GetUserByIDOptions{}
	for _, opt := range opts {
		opt(&option)
	}
	query := sessionDB(ctx).Model(&model.User{}).Where("resource_id = ?", id)
	if option.WithSoftDeleted {
		query = query.Unscoped()
	}
	var user model.User
	if option.WithPermissions {
		query = query.Preload("Roles.Permissions")
	} else if option.WithRoles {
		query = query.Preload("Roles")
	}
	if err := query.First(&user).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, util.NewErrorMessage("E4041", "user not found", err)
		}
		return nil, err
	}
	return &user, nil
}

var systemAttrs = []string{"entryUUID", "createTimestamp", "modifyTimestamp", "memberOf"}

// ListUsers lists users
func (s *userService) ListUsers(ctx context.Context, keywords, status string, current, pageSize int) ([]model.User, int64, error) {
	passwordExpiryDays, err := s.baseService.GetIntSetting(ctx, model.SettingPasswordExpiryDays, 0)
	if err != nil {
		return nil, 0, fmt.Errorf("failed to get password expiry days: %w", err)
	}
	var users []model.User
	var total int64

	query := db.Session(ctx).Model(&model.User{})

	if keywords != "" {
		query = query.Where("username LIKE ? OR email LIKE ? OR full_name LIKE ?", "%"+keywords+"%", "%"+keywords+"%", "%"+keywords+"%")
	}

	switch status {
	case model.UserStatusDeleted:
		query = query.Unscoped().Where("deleted_at IS NOT NULL")
	case model.UserStatusLocked:
		query = query.Where("locked_until > ?", time.Now())
	case model.UserStatusPasswordExpired:
		if passwordExpiryDays > 0 {
			query = query.Where("password_changed_at < ? or password_changed_at is NULL or status = ?", time.Now().Add(-time.Duration(passwordExpiryDays)*24*time.Hour), model.UserStatusPasswordExpired)
		} else {
			query = query.Where("status = ?", model.UserStatusPasswordExpired)
		}
	case model.UserStatusActive, model.UserStatusDisabled:
		query = query.Where("status = ?", status)
	}

	// Get total count
	if err := query.Count(&total).Error; err != nil {
		return nil, 0, err
	}
	// Pagination query
	offset := (current - 1) * pageSize
	if err := query.Offset(offset).Limit(pageSize).Order("created_at desc").Preload("Roles").Find(&users).Error; err != nil {
		return nil, 0, err
	}
	if status == "deleted" {
		for i := range users {
			users[i].Status = "deleted"
		}
	}
	ldapDNs := w.Map(w.Filter(users, func(user model.User) bool {
		return user.IsLDAPUser()
	}), func(user model.User) string {
		return user.LDAPDN
	})

	allowChangePassword, err := s.baseService.GetBoolSetting(ctx, model.SettingLDAPAllowManageUserPassword, false)
	if err != nil {
		return nil, 0, fmt.Errorf("failed to get LDAP allow change password: %w", err)
	}
	settings, err := s.LDAPService.GetLDAPSettings(ctx)
	if err != nil {
		return nil, 0, fmt.Errorf("failed to get LDAP settings: %w", err)
	}
	if settings.Enabled {
		if !allowChangePassword {
			for i, user := range users {
				if user.IsLDAPUser() {
					users[i].DisableChangePassword = true
				}
			}
		}
		ldapSession, err := s.LDAPService.GetLDAPSession(ctx)
		if err != nil {
			return nil, 0, fmt.Errorf("failed to get LDAP session: %w", err)
		}
		defer ldapSession.Close()

		// Get information from LDAP
		for _, ldapDN := range ldapDNs {
			searchRequest := ldap.NewSearchRequest(
				ldapDN,
				ldap.ScopeBaseObject, ldap.NeverDerefAliases, 0, 0, false,
				"(objectClass=*)",
				append([]string{"*"}, systemAttrs...),
				[]ldap.Control{},
			)
			result, err := ldapSession.Search(searchRequest)
			if err != nil {
				continue
			}

			if len(result.Entries) == 0 {
				continue
			}
			entry := result.Entries[0]
			for i, user := range users {
				if user.LDAPDN == ldapDN {
					users[i].Email = entry.GetAttributeValue(settings.EmailAttr)
					users[i].FullName = entry.GetAttributeValue(settings.DisplayNameAttr)
					users[i].Username = entry.GetAttributeValue(settings.UserAttr)
					users[i].Source = model.UserSourceLDAP
					users[i].Base = model.Base{
						ID:         user.ID,
						ResourceID: user.ResourceID,
						CreatedAt:  util.SafeParseTime("20060102150405Z", entry.GetAttributeValue("createTimestamp")),
						UpdatedAt:  util.SafeParseTime("20060102150405Z", entry.GetAttributeValue("modifyTimestamp")),
					}
				}
			}
		}
	}
	users = w.Map(users, func(user model.User) model.User {
		if user.IsDeleted() {
			user.Status = model.UserStatusDeleted
		} else if user.IsLocked() {
			user.Status = model.UserStatusLocked
		} else if (user.IsLDAPUser() && allowChangePassword) || (!user.IsLDAPUser()) {
			if user.Status != model.UserStatusPendingActivation && user.IsPasswordExpired(passwordExpiryDays) {
				user.Status = model.UserStatusPasswordExpired
			}
		}
		return user
	})

	return users, total, nil
}

// PatchUser updates user information
func (s *userService) PatchUser(ctx context.Context, id string, req UpdateUserRequest) (*model.User, error) {
	user, err := s.GetUserByID(ctx, id, WithCache(true), WithRoles(true), WithPermissions(false))
	if err != nil {
		return nil, err
	}
	oldUser := *user
	selectFields := []string{}
	if req.Email != "" {
		// Check if email already exists
		var existingUser model.User
		result := sessionDB(ctx).Where("email = ? AND resource_id != ?", req.Email, user.ResourceID).First(&existingUser)
		if result.Error == nil {
			return nil, fmt.Errorf("email %s already exists", req.Email)
		} else if !errors.Is(result.Error, gorm.ErrRecordNotFound) {
			return nil, result.Error
		}
		user.Email = req.Email
		selectFields = append(selectFields, "Email")
	}

	if req.FullName != "" {
		user.FullName = req.FullName
		selectFields = append(selectFields, "FullName")
	}

	if req.Phone != "" {
		user.Phone = req.Phone
		selectFields = append(selectFields, "Phone")
	}

	if req.Avatar != "" {
		user.Avatar = req.Avatar
		selectFields = append(selectFields, "Avatar")
	}

	if req.Status != "" && (req.Status == model.UserStatusActive || req.Status == model.UserStatusDisabled) {
		user.Status = req.Status
		selectFields = append(selectFields, "Status")
	}

	if req.MFAEnforced != nil {
		user.MFAEnforced = *req.MFAEnforced
		selectFields = append(selectFields, "MFAEnforced")
	}
	var newRoles []model.Role
	if req.RoleIDs != nil && len(*req.RoleIDs) > 0 {
		if err := s.validateRoleAssignment(ctx, *req.RoleIDs); err != nil {
			return nil, err
		}
		if err := db.Session(ctx).Where("resource_id IN ?", *req.RoleIDs).Find(&newRoles).Error; err != nil {
			return nil, fmt.Errorf("update user roles failed: %w", err)
		}
	}
	if req.Source != "" {
		user.Source = model.UserSource(req.Source)
		if req.Source == string(model.UserSourceLDAP) && req.LDAPDN == "" {
			return nil, fmt.Errorf("LDAPDN is required")
		}
		selectFields = append(selectFields, "Source")
	}
	if req.LDAPDN != "" {
		entry, err := s.LDAPService.GetLDAPEntry(ctx, req.LDAPDN, []string{"dn"})
		if err != nil {
			return nil, fmt.Errorf("failed to get LDAP entry: %w", err)
		}
		if entry == nil {
			return nil, fmt.Errorf("LDAP entry not found")
		}
		user.LDAPDN = req.LDAPDN
		selectFields = append(selectFields, "LDAPDN")
	}
	err = sessionDB(ctx).Transaction(func(tx *gorm.DB) error {
		if len(selectFields) > 0 {
			if err := tx.Where("resource_id = ?", user.ResourceID).Select(selectFields).Save(&user).Error; err != nil {
				return fmt.Errorf("update user failed: %w", err)
			}
		}
		if req.RoleIDs != nil {
			oldRoles := user.Roles
			if err := tx.Model(user).Omit("Roles.*").Association("Roles").Replace(&newRoles); err != nil {
				return fmt.Errorf("update user roles failed: %w", err)
			}
			err := s.RunUserRoleChangeHooks(ctx, tx, user.ResourceID, oldRoles, newRoles)
			if err != nil {
				return fmt.Errorf("run user role change hooks failed: %w", err)
			}
		}
		user.Roles = nil
		oldUser.Roles = nil
		return s.RunUserChangeHooks(ctx, tx, &oldUser, user)
	})
	if err != nil {
		return nil, err
	}
	return user, nil
}

// DeleteUser deletes a user
func (s *userService) DeleteUser(ctx context.Context, id string) error {
	user, err := s.GetUserByID(ctx, id, WithCache(true), WithSoftDeleted(true))
	if err != nil {
		return err
	}

	// Administrator cannot delete themselves
	currentUser := middleware.GetUserFromContext(ctx)
	if currentUser == nil {
		return errors.New("failed to get current user info")
	}
	if currentUser.ResourceID == id {
		return errors.New("cannot delete yourself")
	}

	return db.Session(ctx).Transaction(func(tx *gorm.DB) error {
		var err error
		if user.DeletedAt.Valid {
			err = tx.Unscoped().Select("Roles").Delete(&user).Error
		} else {
			err = tx.Where("resource_id = ?", id).Delete(&model.User{}).Error
		}
		if err != nil {
			return err
		}
		return s.RunUserChangeHooks(ctx, tx, user, nil)
	})

}

// ChangePassword changes the user's password
func (s *userService) ChangePassword(ctx context.Context, id string, req ChangePasswordRequest) error {
	logger := log.GetContextLogger(ctx)
	dbConn := db.Session(ctx)
	var ldapSession clientsldap.Conn

	user, err := s.GetUserByID(ctx, id, WithCache(true))
	if err != nil {
		return err
	}

	// Check if new password is the same as old password
	if req.OldPassword == req.NewPassword {
		return util.NewErrorMessage("E40031", "new password cannot be the same as the old password")
	}

	// Check if old password is correct
	switch user.Source {
	case model.UserSourceLDAP:
		settings, err := s.LDAPService.GetLDAPSettings(ctx)
		if err != nil {
			return fmt.Errorf("failed to get LDAP settings: %w", err)
		}
		if user.LDAPDN == "" {
			level.Error(logger).Log("msg", "user is LDAP user but LDAPDN is empty", "user_id", user.ResourceID)
			return util.NewErrorMessage("E40032", "old password is incorrect")
		}
		loginConn, err := clientsldap.NewConn(ctx, settings)
		if err != nil {
			return fmt.Errorf("failed to create LDAP connection: %w", err)
		}
		defer loginConn.Close()

		// Try to bind with user credentials
		userDN := user.LDAPDN
		if err := loginConn.Bind(userDN, req.OldPassword); err != nil {
			level.Error(logger).Log("msg", "failed to bind with user credentials", "user_id", user.ResourceID, "error", err)
			return util.NewErrorMessage("E40032", "old password is incorrect")
		}
		ldapSession, err = s.LDAPService.GetLDAPSession(ctx)
		if err != nil {
			return fmt.Errorf("failed to get LDAP session: %w", err)
		}
		defer ldapSession.Close()

	case model.UserSourceLocal:
		if !user.CheckPassword(req.OldPassword) {
			return util.NewErrorMessage("E40032", "old password is incorrect")
		}
	default:
		return util.NewErrorMessage("E40033", "Your account does not support changing passwords", fmt.Errorf("user source %s is not supported", user.Source))
	}

	// Check password complexity
	isValid, err := s.IsPasswordComplexityMet(ctx, req.NewPassword)
	if err != nil {
		return util.NewErrorMessage("E40034", "check password complexity failed", err)
	}
	if !isValid {
		minLength, _ := s.baseService.GetIntSetting(ctx, model.SettingPasswordMinLength, 8)
		complexityType, _ := s.baseService.GetStringSetting(ctx, model.SettingPasswordComplexity, string(model.PasswordComplexityMedium))

		var complexityMessage string
		switch model.PasswordComplexity(complexityType) {
		case model.PasswordComplexityLow:
			complexityMessage = "can be any character"
		case model.PasswordComplexityMedium:
			complexityMessage = "must contain any two combinations of uppercase letters, lowercase letters, and numbers"
		case model.PasswordComplexityHigh:
			complexityMessage = "must contain uppercase letters, lowercase letters, and numbers"
		case model.PasswordComplexityVeryHigh:
			complexityMessage = "must contain uppercase letters, lowercase letters, numbers, and special characters"
		}

		return util.NewErrorMessage("E40035", fmt.Sprintf("password does not meet complexity requirements, password length must be at least %d, %s", minLength, complexityMessage))
	}

	// If history password check is enabled, check if new password has been used recently
	historyCheck, _ := s.baseService.GetBoolSetting(ctx, model.SettingHistoryPasswordCheck, false)
	if historyCheck {
		historyCount, _ := s.baseService.GetIntSetting(ctx, model.SettingHistoryPasswordCount, 3)

		// Check if new password has been used recently
		var passwordHistories []model.PasswordHistory
		if err := dbConn.Where("user_id = ?", user.ResourceID).Order("created_at desc").Limit(historyCount).Find(&passwordHistories).Error; err != nil {
			return fmt.Errorf("check password history failed: %w", err)
		}

		for _, history := range passwordHistories {
			// Check if new password is the same as history password
			err := bcrypt.CompareHashAndPassword([]byte(history.PasswordHash), []byte(req.NewPassword+history.Salt))
			if err == nil {
				return util.NewErrorMessage("E40036", fmt.Sprintf("new password cannot be the same as the last %d passwords", historyCount))
			}
		}
	}

	dbConn.Transaction(func(tx *gorm.DB) error {
		oldUser := *user
		if tx.Error != nil {
			return tx.Error
		}
		{
			// Add old password to history
			salt, hashedPassword, err := util.BcryptPassword(req.NewPassword)
			if err != nil {
				return fmt.Errorf("failed to hash password: %w", err)
			}
			passwordHistory := model.PasswordHistory{
				UserID:       user.ResourceID,
				PasswordHash: hashedPassword,
				Salt:         salt,
			}
			if err := tx.Create(&passwordHistory).Error; err != nil {
				return fmt.Errorf("save password history failed: %w", err)
			}
		}
		if user.Source == model.UserSourceLocal {
			// Set new password
			if err := user.SetPassword(req.NewPassword); err != nil {
				return fmt.Errorf("set password failed: %w", err)
			}
		} else {
			user.Password = ""
			user.Salt = ""
		}
		// Update password change time
		user.PasswordChangedAt = time.Now()
		if user.Status == model.UserStatusPasswordExpired {
			user.Status = model.UserStatusActive // Restore user status to active (if it was password expired)
		}

		// Save user info
		if err := tx.Select("Password", "Salt", "PasswordChangedAt", "Status").Save(&user).Error; err != nil {
			return fmt.Errorf("save user info failed: %w", err)
		}
		// Invalidate all existing sessions so stolen tokens cannot be reused after a password change.
		cache.InvalidateAndDisableUserSessions(ctx, tx, user.ResourceID)
		if err := s.resetPasswordExpiryNotifyAtTx(ctx, tx, user.ResourceID); err != nil {
			return fmt.Errorf("failed to reset password expiry notification state: %w", err)
		}
		// If user is LDAP user, update LDAP password
		if user.IsLDAPUser() {
			if ok, _ := s.baseService.GetBoolSetting(ctx, model.SettingLDAPAllowManageUserPassword, false); !ok {
				return util.NewErrorMessage("E40037", "The current system prohibits modifying LDAP user passwords.")
			}
			hashedPassword, err := util.Sha256CryptPassword("{CRYPT}", req.NewPassword)
			if err != nil {
				return fmt.Errorf("failed to hash password: %w", err)
			}
			modifyRequest := ldap.NewModifyRequest(user.LDAPDN, nil)
			modifyRequest.Replace("userPassword", []string{hashedPassword})
			if ldapSession == nil {
				level.Error(logger).Log("msg", "failed to modify LDAP password: LDAP session is nil", "user_id", user.ResourceID)
				return util.NewErrorMessage("E50037", "The current system prohibits modifying LDAP user passwords.")
			}
			if err := ldapSession.Modify(modifyRequest); err != nil {
				return fmt.Errorf("failed to modify LDAP password: %w", err)
			}
		}
		return s.RunUserChangeHooks(ctx, tx, &oldUser, user)
	})
	return nil
}

// ResetPassword resets the user's password (administrator operation)
func (s *userService) ResetPassword(ctx context.Context, userID string, newPassword string) (sendEmail bool, err error) {
	logger := log.GetContextLogger(ctx)
	dbConn := db.Session(ctx)
	var user model.User
	if err := dbConn.Where("resource_id = ?", userID).First(&user).Error; err != nil {
		return false, fmt.Errorf("failed to find user: %w", err)
	}

	err = dbConn.Transaction(func(tx *gorm.DB) error {
		oldUser := user
		if err := tx.Error; err != nil {
			return fmt.Errorf("failed to start transaction: %w", err)
		}
		{
			// Add old password to history
			salt, hashedPassword, err := util.BcryptPassword(newPassword)
			if err != nil {
				return fmt.Errorf("save password history failed: failed to hash password: %w", err)
			}
			passwordHistory := model.PasswordHistory{
				UserID:       user.ResourceID,
				PasswordHash: hashedPassword,
				Salt:         salt,
			}
			if err := tx.Create(&passwordHistory).Error; err != nil {
				return fmt.Errorf("save password history failed: %w", err)
			}
		}
		// Update password change time
		if user.Source == model.UserSourceLocal {
			// Set new password
			if err := user.SetPassword(newPassword); err != nil {
				return fmt.Errorf("set password failed: %w", err)
			}
		} else {
			user.Password = ""
			user.Salt = ""
		}

		user.PasswordChangedAt = time.Now()
		if user.Status == model.UserStatusActive {
			user.Status = model.UserStatusPasswordExpired // Set user status to password expired
		}
		user.LockedUntil = time.Time{}
		user.LoginAttempts = 0

		// Save user info
		if err := tx.Select("Password", "Salt", "PasswordChangedAt", "Status", "LockedUntil", "LoginAttempts").Save(&user).Error; err != nil {
			return fmt.Errorf("save user info failed: %w", err)
		}
		// Invalidate all existing sessions; an admin reset must force re-login on all devices.
		cache.InvalidateAndDisableUserSessions(ctx, tx, user.ResourceID)
		if err := s.resetPasswordExpiryNotifyAtTx(ctx, tx, user.ResourceID); err != nil {
			return fmt.Errorf("failed to reset password expiry notification state: %w", err)
		}
		// If user is LDAP user, update LDAP password
		if user.Source == model.UserSourceLDAP {
			if user.LDAPDN == "" {
				level.Error(logger).Log("msg", "user is LDAP user but LDAPDN is empty", "user_id", user.ResourceID)
				return util.NewErrorMessage("E40037", "The user is not found in LDAP.")
			}
			if ok, _ := s.baseService.GetBoolSetting(ctx, model.SettingLDAPAllowManageUserPassword, false); !ok {
				return util.NewErrorMessage("E40037", "The current system prohibits modifying LDAP user passwords.")
			}
			ldapSession, err := s.LDAPService.GetLDAPSession(ctx)
			if err != nil {
				return fmt.Errorf("failed to get LDAP session: %w", err)
			}
			defer ldapSession.Close()
			hashedPassword, err := util.Sha256CryptPassword("{CRYPT}", newPassword)
			if err != nil {
				return fmt.Errorf("failed to hash password: %w", err)
			}
			modifyRequest := ldap.NewModifyRequest(user.LDAPDN, nil)
			modifyRequest.Replace("userPassword", []string{hashedPassword})
			if err := ldapSession.Modify(modifyRequest); err != nil {
				return fmt.Errorf("failed to modify LDAP password: %w", err)
			}
		}
		return s.RunUserChangeHooks(ctx, tx, &oldUser, &user)
	})
	if err != nil {
		return false, fmt.Errorf("failed to reset password: %w", err)
	}
	if user.Email != "" {
		err = s.baseService.SendEmailFromTemplate(ctx, []string{user.Email}, "Password Reset", model.SettingSMTPResetPasswordTemplate, map[string]any{
			"Username": user.Username,
			"Password": newPassword,
			"UserID":   user.ResourceID,
			"Email":    user.Email,
			"Avatar":   user.Avatar,
			"FullName": user.FullName,
		})
		if err != nil {
			return false, nil
		}
		return true, nil
	}
	return false, nil
}

// EnableMFA enables MFA for the user
func (s *userService) EnableMFA(ctx context.Context, userID string, mfaType string) (*EnableMFAResponse, error) {
	logger := log.GetContextLogger(ctx)
	user, err := s.GetUserByID(ctx, userID, WithCache(true))
	if err != nil {
		return nil, err
	}
	switch mfaType {
	case "totp":
		// Use TOTP algorithm to generate key
		key, err := totp.Generate(totp.GenerateOpts{
			Issuer:      "EZ-Console",
			AccountName: user.Email,
		})
		if err != nil {
			return nil, fmt.Errorf("generate MFA key failed: %w", err)
		}

		// Save MFA key, but do not enable MFA immediately
		err = db.Session(ctx).Transaction(func(tx *gorm.DB) error {
			oldUser := *user
			user.MFASecret = safe.NewEncryptedString(key.Secret(), os.Getenv(safe.SecretEnvName))
			if err := tx.Select("MFASecret").Save(user).Error; err != nil {
				return fmt.Errorf("save MFA key failed: %w", err)
			}
			return s.RunUserChangeHooks(ctx, tx, &oldUser, user)
		})
		if err != nil {
			return nil, err
		}

		// Return key and QR code URL
		return &EnableMFAResponse{
			Secret: key.Secret(),
			QRCode: key.URL(),
		}, nil
	case "email":
		if user.Email == "" {
			return nil, fmt.Errorf("email is not set")
		}
		expiresAt := time.Now().Add(time.Minute * 10)
		token := uuid.New().String()
		code := util.GenerateRandomString(6)
		level.Info(logger).Log("msg", "Sending MFA code to user", "user", user.Username, "email", user.Email)
		err = s.baseService.SendEmailFromTemplate(ctx, []string{user.Email}, "MFA Verification Code", model.SettingSMTPMFACodeTemplate, map[string]any{
			"Code":     code,
			"Username": user.Username,
			"UserID":   user.ResourceID,
			"Email":    user.Email,
			"Avatar":   user.Avatar,
			"FullName": user.FullName,
			"Expires":  expiresAt,
		})
		if err != nil {
			return nil, fmt.Errorf("failed to send email: %w", err)
		}
		if err = GetEphemeralTokenService().Create(
			ctx,
			model.EphemeralTokenMFAActivation,
			token,
			code,
			time.Until(expiresAt),
		); err != nil {
			return nil, fmt.Errorf("failed to create MFA activation token: %w", err)
		}
		return &EnableMFAResponse{
			Token: token,
		}, nil
	default:
		return nil, fmt.Errorf("invalid MFA type: %s", mfaType)
	}
}

func (s *userService) VerifyAndActivateEmailMFA(ctx context.Context, userID string, token string, code string) error {
	user, err := s.GetUserByID(ctx, userID, WithCache(true))
	if err != nil {
		return err
	}
	storedCode, err := GetEphemeralTokenService().ConsumeAndGetPayload(ctx, token)
	if err != nil {
		return fmt.Errorf("failed to get MFA activation token: %w", err)
	}
	if storedCode != code {
		return errors.New("MFA verification code is invalid")
	}
	return db.Session(ctx).Transaction(func(tx *gorm.DB) error {
		oldUser := *user
		user.MFAEnabled = true
		user.MFAType = "email"
		user.MFASecret = nil

		if err := tx.Select("MFAEnabled", "MFASecret", "MFAType").Save(user).Error; err != nil {
			return fmt.Errorf("activate MFA failed: %w", err)
		}
		return s.RunUserChangeHooks(ctx, tx, &oldUser, user)
	})
}

// VerifyAndActivateTOTPMFA verifies the MFA code and activates TOTP MFA for the user
func (s *userService) VerifyAndActivateTOTPMFA(ctx context.Context, userID string, code string) error {
	user, err := s.GetUserByID(ctx, userID, WithCache(true), WithRoles(false), WithPermissions(false))
	if err != nil {
		return err
	}

	// Verify MFA code
	if user.MFASecret == nil {
		return errors.New("MFA key not set")
	}
	secret, err := user.MFASecret.UnsafeString()
	if err != nil {
		return fmt.Errorf("MFA key is invalid: %w", err)
	}
	valid := totp.Validate(code, secret)
	if !valid {
		return errors.New("MFA verification code is invalid")
	}
	return db.Session(ctx).Transaction(func(tx *gorm.DB) error {
		oldUser := *user
		user.MFAEnabled = true
		user.MFAType = "totp"
		if err := tx.Select("MFAEnabled", "MFAType").Save(user).Error; err != nil {
			return fmt.Errorf("activate MFA failed: %w", err)
		}
		return s.RunUserChangeHooks(ctx, tx, &oldUser, user)
	})
}

// DisableMFAVerification carries the step-up authentication credentials for
// disabling MFA. Exactly one method must be provided: a password (local or
// LDAP), a TOTP code, or a one-time email verification code with its token.
type DisableMFAVerification struct {
	Password   string
	MFACode    string
	EmailCode  string
	EmailToken string
}

// disableMFACodePayload is stored in the ephemeral token issued by
// SendDisableMFACode so that the code is bound to a specific user.
type disableMFACodePayload struct {
	UserID string `json:"user_id"`
	Code   string `json:"code"`
}

// SendDisableMFACode generates a one-time email verification code for
// disabling MFA, emails it to the user, and returns the token that must be
// submitted together with the received code.
func (s *userService) SendDisableMFACode(ctx context.Context, userID string) (string, error) {
	user, err := s.GetUserByID(ctx, userID, WithCache(true), WithRoles(false), WithPermissions(false))
	if err != nil {
		return "", err
	}
	if !user.MFAEnabled {
		return "", errors.New("MFA is not enabled")
	}
	if user.Email == "" {
		return "", util.NewErrorMessage("E4001", "email is not set")
	}
	if err := clearExpiredLoginFailureLock(ctx, user); err != nil {
		return "", fmt.Errorf("failed to refresh login lock: %w", err)
	}
	if user.IsLocked() {
		return "", util.NewErrorMessage("E4013", "Account is locked, please try again later")
	}
	logger := log.GetContextLogger(ctx)
	expiresAt := time.Now().Add(time.Minute * 10)
	token := uuid.New().String()
	code := util.GenerateRandomString(6)
	level.Info(logger).Log("msg", "Sending disable-MFA verification code to user", "user", user.Username, "email", user.Email)
	err = s.baseService.SendEmailFromTemplate(ctx, []string{user.Email}, "MFA Verification Code", model.SettingSMTPMFACodeTemplate, map[string]any{
		"Code":     code,
		"Username": user.Username,
		"UserID":   user.ResourceID,
		"Email":    user.Email,
		"Avatar":   user.Avatar,
		"FullName": user.FullName,
		"Expires":  expiresAt,
	})
	if err != nil {
		return "", fmt.Errorf("failed to send email: %w", err)
	}
	if err = GetEphemeralTokenService().Create(
		ctx,
		model.EphemeralTokenMFADisable,
		token,
		w.JSONStringer(disableMFACodePayload{UserID: user.ResourceID, Code: code}).String(),
		time.Until(expiresAt),
	); err != nil {
		return "", fmt.Errorf("failed to create disable-MFA token: %w", err)
	}
	return token, nil
}

// DisableMFA disables MFA for the requesting user.
// Requires step-up authentication (password, TOTP code, or a one-time email
// verification code) and is blocked when global MFA enforcement is active.
// Failed verification attempts are counted against the same lockout policy
// as failed logins.
func (s *userService) DisableMFA(ctx context.Context, userID string, verification DisableMFAVerification) error {
	securitySettings, err := s.baseService.GetSecuritySettings(ctx)
	if err != nil {
		return fmt.Errorf("failed to get security settings: %w", err)
	}
	if securitySettings.MFAEnforced {
		return util.NewErrorMessage("E4031", "MFA cannot be disabled while enforcement is enabled")
	}

	user, err := s.GetUserByID(ctx, userID, WithCache(true), WithRoles(false), WithPermissions(false))
	if err != nil {
		return err
	}

	if !user.MFAEnabled {
		return errors.New("MFA is not enabled")
	}

	if err := clearExpiredLoginFailureLock(ctx, user); err != nil {
		return fmt.Errorf("failed to refresh login lock: %w", err)
	}
	if user.IsLocked() {
		return util.NewErrorMessage("E4013", "Account is locked, please try again later")
	}

	verified, err := s.verifyDisableMFAStepUp(ctx, user, verification)
	if err != nil {
		return err
	}
	if !verified {
		// Count the failed attempt and lock the account when the login
		// failure threshold is reached (same policy as login).
		if failErr := s.UserLoginFailed(ctx, user); failErr != nil {
			level.Error(log.GetContextLogger(ctx)).Log("msg", "failed to record disable-MFA verification failure", "error", failErr)
		}
		return util.NewErrorMessage("E4031", "invalid password or verification code")
	}

	return s.disableMFAForUser(ctx, user)
}

// verifyDisableMFAStepUp validates one of the supported step-up methods.
// A returned error indicates an infrastructure failure or a bad request; a
// plain "false" means the provided credential was wrong.
func (s *userService) verifyDisableMFAStepUp(ctx context.Context, user *model.User, verification DisableMFAVerification) (bool, error) {
	switch {
	case verification.EmailToken != "" && verification.EmailCode != "":
		rawPayload, err := GetEphemeralTokenService().ConsumeAndGetPayload(ctx, verification.EmailToken)
		if err != nil {
			if errors.Is(err, ErrEphemeralTokenInvalidOrUsed) {
				return false, nil
			}
			return false, fmt.Errorf("failed to get disable-MFA token: %w", err)
		}
		var payload disableMFACodePayload
		if err := json.Unmarshal([]byte(rawPayload), &payload); err != nil {
			return false, fmt.Errorf("failed to unmarshal disable-MFA token payload: %w", err)
		}
		return payload.UserID == user.ResourceID && payload.Code == verification.EmailCode, nil
	case verification.Password != "":
		return s.verifyUserPassword(ctx, user, verification.Password)
	case verification.MFACode != "":
		if user.MFAType != "totp" {
			return false, nil
		}
		if user.MFASecret == nil {
			var mfaSecret safe.String
			if err := db.Session(ctx).Model(&model.User{}).Where("resource_id = ?", user.ResourceID).Select("MFASecret").First(&mfaSecret).Error; err != nil {
				return false, fmt.Errorf("failed to get MFA secret: %w", err)
			}
			user.MFASecret = &mfaSecret
		}
		secret, err := user.MFASecret.UnsafeString()
		if err != nil {
			return false, fmt.Errorf("MFA secret is invalid: %w", err)
		}
		return totp.Validate(verification.MFACode, secret), nil
	default:
		return false, util.NewErrorMessage("E4031", "password or verification code is required to disable MFA")
	}
}

// verifyUserPassword checks the user's password against the local database or
// the LDAP server, depending on the user source (same behavior as login).
func (s *userService) verifyUserPassword(ctx context.Context, user *model.User, password string) (bool, error) {
	switch user.Source {
	case model.UserSourceLDAP:
		logger := log.GetContextLogger(ctx)
		if user.LDAPDN == "" {
			level.Error(logger).Log("msg", "user is LDAP user but LDAPDN is empty", "user_id", user.ResourceID)
			return false, nil
		}
		settings, err := s.LDAPService.GetLDAPSettings(ctx)
		if err != nil {
			return false, fmt.Errorf("failed to get LDAP settings: %w", err)
		}
		conn, err := clientsldap.NewConn(ctx, settings)
		if err != nil {
			return false, fmt.Errorf("failed to create LDAP connection: %w", err)
		}
		defer conn.Close()
		// Try to bind with user credentials (same as login/change-password).
		if err := conn.Bind(user.LDAPDN, password); err != nil {
			level.Info(logger).Log("msg", "LDAP bind failed during disable-MFA verification", "user_id", user.ResourceID, "error", err)
			return false, nil
		}
		return true, nil
	default:
		return user.CheckPassword(password), nil
	}
}

// AdminDisableMFA allows an administrator to disable MFA for any user without
// requiring step-up authentication. The target user's sessions are invalidated
// to force re-login.
func (s *userService) AdminDisableMFA(ctx context.Context, targetUserID string) error {
	user, err := s.GetUserByID(ctx, targetUserID, WithCache(true), WithRoles(false), WithPermissions(false))
	if err != nil {
		return err
	}

	if !user.MFAEnabled {
		return errors.New("MFA is not enabled for this user")
	}

	return s.disableMFAForUser(ctx, user)
}

// disableMFAForUser is the shared implementation that clears MFA fields and
// invalidates all sessions for the affected user. On success, a notification
// email is sent to the user.
func (s *userService) disableMFAForUser(ctx context.Context, user *model.User) error {
	err := db.Session(ctx).Transaction(func(tx *gorm.DB) error {
		oldUser := *user
		user.MFAEnabled = false
		user.MFASecret = nil
		user.MFAType = ""

		if err := tx.Select("MFAEnabled", "MFASecret", "MFAType").Save(user).Error; err != nil {
			return fmt.Errorf("failed to disable MFA: %w", err)
		}
		cache.InvalidateAndDisableUserSessions(ctx, tx, user.ResourceID)
		return s.RunUserChangeHooks(ctx, tx, &oldUser, user)
	})
	if err != nil {
		return err
	}
	// Notify the user by email; a delivery failure must not fail the operation.
	if user.Email != "" {
		if mailErr := s.baseService.SendEmailFromTemplate(ctx, []string{user.Email}, "MFA Disabled", model.SettingSMTPMFADisabledTemplate, map[string]any{
			"Username": user.Username,
			"UserID":   user.ResourceID,
			"Email":    user.Email,
			"Avatar":   user.Avatar,
			"FullName": user.FullName,
		}); mailErr != nil {
			level.Warn(log.GetContextLogger(ctx)).Log("msg", "failed to send MFA disabled notification email", "user_id", user.ResourceID, "error", mailErr)
		}
	}
	tryCreateInboxForUser(ctx, s.baseService, user, model.InboxMessageMFADisabled, nil)
	return nil
}

// validateRoleAssignment checks that the caller is authorised to assign the given roleIDs.
// Global admins may assign any role. All other callers are blocked from assigning the
// global "admin" role or any system role.
func (s *userService) validateRoleAssignment(ctx context.Context, roleIDs []string) error {
	if len(roleIDs) == 0 {
		return nil
	}
	// Global admins may assign any role.
	callerRoles := middleware.GetRolesFromContext(ctx)
	for _, r := range callerRoles {
		if r.Name == "admin" && (r.OrganizationID == nil || *r.OrganizationID == "") {
			return nil
		}
	}
	// Fetch the target roles to inspect their type and scope.
	var roles []model.Role
	if err := db.Session(ctx).Where("resource_id IN ?", roleIDs).Find(&roles).Error; err != nil {
		return fmt.Errorf("failed to validate role assignment: %w", err)
	}
	for _, r := range roles {
		if r.Name == "admin" && (r.OrganizationID == nil || *r.OrganizationID == "") {
			return errors.New("only administrators can assign the admin role")
		}
		if r.RoleType == model.RoleTypeSystem {
			return errors.New("insufficient privilege to assign system role")
		}
	}
	return nil
}

// AssignRoles assigns roles to a user
func (s *userService) AssignRoles(ctx context.Context, userID string, roleIDs []string) error {
	if err := s.validateRoleAssignment(ctx, roleIDs); err != nil {
		return err
	}
	user, err := s.GetUserByID(ctx, userID, WithRoles(true), WithCache(true))
	if err != nil {
		return err
	}

	return db.Session(ctx).Transaction(func(tx *gorm.DB) error {
		oldRoles := user.Roles
		// Clear existing roles
		if err := tx.Model(user).Association("Roles").Clear(); err != nil {
			return fmt.Errorf("clear user roles failed: %w", err)
		}

		// Return if no new roles
		if len(roleIDs) == 0 {
			return nil
		}

		// Find and assign new roles
		var roles []model.Role
		if err := tx.Where("resource_id IN ?", roleIDs).Find(&roles).Error; err != nil {
			return fmt.Errorf("find roles failed: %w", err)
		}

		if len(roles) == 0 {
			return errors.New("roles not found")
		}
		if err := tx.Model(user).Association("Roles").Replace(roles); err != nil {
			return fmt.Errorf("assign roles failed: %w", err)
		}
		return s.RunUserRoleChangeHooks(ctx, tx, userID, oldRoles, roles)
	})
}

func (s *userService) GetLdapUsers(ctx context.Context, skipExisting bool) ([]model.User, error) {
	logger := log.GetContextLogger(ctx)
	settings, err := s.LDAPService.GetLDAPSettings(ctx)
	if err != nil {
		return nil, err
	}
	filter := fmt.Sprintf("(&(|(%s=%s)(%s=%s))%s)", settings.UserAttr, "*", settings.EmailAttr, "*", settings.UserFilter)
	attributes := []string{settings.UserAttr, settings.EmailAttr, settings.DisplayNameAttr, "entryUUID", "createTimestamp", "modifyTimestamp"}
	entries, err := s.LDAPService.FilterLDAPEntries(ctx, settings.BaseDN, filter, attributes)
	if err != nil {
		return nil, fmt.Errorf("failed to filter LDAP entries: %w", err)
	}
	var users []model.User
	conn := db.Session(ctx)
	if skipExisting {
		// Batch match user information from database by ldapDN, 20 at a time
		for i := 0; i < len(entries); i += 20 {
			var existingUsers []model.User
			batch := entries[i:min(i+20, len(entries))]
			userDNs := w.Map(batch, func(entry *ldap.Entry) string {
				return entry.DN
			})
			err := conn.Model(&model.User{}).Where("ldap_dn IN (?)", userDNs).Find(&existingUsers).Error
			if err != nil {
				return nil, fmt.Errorf("failed to get users: %w", err)
			}
			for _, entry := range batch {
				user := w.Find(existingUsers, func(user model.User) bool {
					return user.LDAPDN == entry.DN
				})
				if user.ResourceID != "" {
					// If already exists, skip
					continue
				}
				var existingUser model.User
				if err := conn.Unscoped().Where("username = ? or email = ?", entry.GetAttributeValue(settings.UserAttr), entry.GetAttributeValue(settings.EmailAttr)).Order("username").First(&existingUser).Error; err != nil {
					if err != gorm.ErrRecordNotFound {
						level.Error(logger).Log("msg", "Failed to check existing user", "err", err.Error())
						return nil, fmt.Errorf("failed to check existing user: %w", err)
					}
				} else if existingUser.ResourceID != "" {
					// If username or email matches, mark as bindable (return ID field)
					users = append(users, model.User{
						LDAPDN:   entry.DN,
						Status:   "active",
						Username: entry.GetAttributeValue(settings.UserAttr),
						Email:    entry.GetAttributeValue(settings.EmailAttr),
						FullName: entry.GetAttributeValue(settings.DisplayNameAttr),
						Base: model.Base{
							ResourceID: entry.GetAttributeValue("entryUUID"),
							CreatedAt:  util.SafeParseTime("20060102150405Z", entry.GetAttributeValue("createTimestamp")),
							UpdatedAt:  util.SafeParseTime("20060102150405Z", entry.GetAttributeValue("modifyTimestamp")),
						},
					})
					continue
				}
				// If username or email does not match, mark as new user (do not return ID field)
				users = append(users, model.User{
					LDAPDN:   entry.DN,
					Status:   "active",
					Username: entry.GetAttributeValue(settings.UserAttr),
					Email:    entry.GetAttributeValue(settings.EmailAttr),
					FullName: entry.GetAttributeValue(settings.DisplayNameAttr),
				})
			}
		}
	}

	return users, nil
}

// RestoreUser restores a user
func (s *userService) RestoreUser(ctx context.Context, userID string) error {
	user, err := s.GetUserByID(ctx, userID, WithCache(true), WithPermissions(false), WithRoles(false), WithSoftDeleted(true))
	if err != nil {
		return err
	}

	if !user.DeletedAt.Valid {
		return errors.New("user is not deleted")
	}

	return db.Session(ctx).Transaction(func(tx *gorm.DB) error {
		oldUser := *user
		user.Status = model.UserStatusActive
		user.DeletedAt = gorm.DeletedAt{}
		if err := tx.Model(&user).Unscoped().Select("Status", "DeletedAt").Save(user).Error; err != nil {
			return fmt.Errorf("failed to restore user: %w", err)
		}
		return s.RunUserChangeHooks(ctx, tx, &oldUser, user)
	})
}

// UnlockUser unlocks a user
func (s *userService) UnlockUser(ctx context.Context, userID string) error {
	user, err := s.GetUserByID(ctx, userID, WithCache(true), WithPermissions(false), WithRoles(false))
	if err != nil {
		return err
	}

	if !user.IsLocked() {
		return errors.New("user is not locked")
	}

	return db.Session(ctx).Transaction(func(tx *gorm.DB) error {
		oldUser := *user
		user.LockedUntil = time.Time{}
		user.LoginAttempts = 0
		if err := tx.Model(user).Select("LockedUntil", "LoginAttempts").Save(user).Error; err != nil {
			return fmt.Errorf("failed to unlock user: %w", err)
		}
		return s.RunUserChangeHooks(ctx, tx, &oldUser, user)
	})
}

func (s *userService) RunUserChangeHooks(ctx context.Context, tx *gorm.DB, oldUser, newUser *model.User) error {
	for _, hook := range s.userChangeHooks {
		if err := hook(ctx, tx, oldUser, newUser); err != nil {
			return err
		}
	}
	return nil
}

func (s *userService) RunUserRoleChangeHooks(ctx context.Context, tx *gorm.DB, userId string, oldRoles, newRoles []model.Role) error {
	for _, hook := range s.userRoleChangeHooks {
		if err := hook(ctx, tx, userId, oldRoles, newRoles); err != nil {
			return err
		}
	}
	return nil
}
