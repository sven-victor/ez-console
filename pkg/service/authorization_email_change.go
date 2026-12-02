package service

import (
	"context"
	"encoding/json"
	"errors"
	"net/mail"
	"strings"
	"time"

	"github.com/go-kit/log/level"
	"github.com/google/uuid"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/util"
	"github.com/sven-victor/ez-utils/log"
	w "github.com/sven-victor/ez-utils/wrapper"
	"gorm.io/gorm"
)

const (
	emailChangeCodeTTL  = 10 * time.Minute
	emailChangeCooldown = 60 * time.Second
)

type emailChangeCodePayload struct {
	UserID string `json:"user_id"`
	Email  string `json:"email"`
	Code   string `json:"code"`
}

type emailChangeDeps struct {
	session     func(context.Context) *gorm.DB
	tokens      EphemeralTokenService
	send        func(ctx context.Context, to []string, subject string, template model.SettingKey, data map[string]any) error
	smtpEnabled func(context.Context) (bool, error)
	now         func() time.Time
	afterUpdate func(ctx context.Context, tx *gorm.DB, oldUser, newUser *model.User) error
}

func parseEmailAddress(raw string) (trimmed, normalized string, err error) {
	trimmed = strings.TrimSpace(raw)
	addr, err := mail.ParseAddress(trimmed)
	if err != nil || addr.Address != trimmed {
		return "", "", util.NewErrorMessage("E4001", "invalid email address")
	}
	return trimmed, strings.ToLower(trimmed), nil
}

func guardOwnProfileEmail(current, submitted string) error {
	if strings.EqualFold(strings.TrimSpace(current), strings.TrimSpace(submitted)) {
		return nil
	}
	return util.NewErrorMessage("E4001", "email cannot be changed from this endpoint")
}

func rejectEmailChangeUser(user *model.User) error {
	if user.IsLocked() {
		return util.NewErrorMessage("E4013", "Account is locked, please try again later")
	}
	if user.Source == model.UserSourceLDAP {
		return util.NewErrorMessage("E4001", "LDAP users cannot change email")
	}
	return nil
}

func (d emailChangeDeps) emailTaken(db *gorm.DB, normalized, userID string) error {
	var count int64
	err := db.Model(&model.User{}).
		Where("LOWER(email) = ? AND resource_id <> ?", normalized, userID).
		Count(&count).Error
	if err != nil {
		return err
	}
	if count > 0 {
		return util.NewErrorMessage("E4001", "email already exists")
	}
	return nil
}

func (d emailChangeDeps) SendEmailChangeCode(ctx context.Context, user *model.User, rawEmail string) (string, error) {
	if err := rejectEmailChangeUser(user); err != nil {
		return "", err
	}
	trimmed, normalized, err := parseEmailAddress(rawEmail)
	if err != nil {
		return "", err
	}
	if strings.EqualFold(strings.TrimSpace(user.Email), trimmed) {
		return "", util.NewErrorMessage("E4001", "new email is the same as the current email")
	}
	if err := d.emailTaken(d.session(ctx), normalized, user.ResourceID); err != nil {
		return "", err
	}
	enabled, err := d.smtpEnabled(ctx)
	if err != nil {
		return "", err
	}
	if !enabled {
		return "", util.NewErrorMessage("E4001", "SMTP is not enabled")
	}
	latest, err := d.tokens.Latest(ctx, model.EphemeralTokenEmailChange, user.ResourceID)
	if err != nil && !errors.Is(err, gorm.ErrRecordNotFound) {
		return "", err
	}
	if latest != nil && d.now().Sub(latest.CreatedAt) < emailChangeCooldown {
		return "", util.NewErrorMessage("E4001", "please wait before requesting another code")
	}
	code := util.GenerateRandomString(6)
	data := map[string]any{
		"Username": user.Username,
		"FullName": user.FullName,
		"OldEmail": user.Email,
		"NewEmail": trimmed,
		"Code":     code,
	}
	if err := d.send(ctx, []string{trimmed}, "Email Change Verification Code", model.SettingSMTPEmailChangeCodeTemplate, data); err != nil {
		level.Error(log.GetContextLogger(ctx)).Log("msg", "failed to send email change code", "error", err)
		return "", util.NewErrorMessage("E5001", "Failed to send verification email", err)
	}
	payload := w.JSONStringer(emailChangeCodePayload{UserID: user.ResourceID, Email: normalized, Code: code}).String()
	token := uuid.New().String()
	if err := d.tokens.Replace(ctx, model.EphemeralTokenEmailChange, user.ResourceID, token, payload, emailChangeCodeTTL); err != nil {
		return "", err
	}
	return token, nil
}

func (d emailChangeDeps) ConfirmEmailChange(ctx context.Context, user *model.User, rawEmail, token, code string) (*model.User, error) {
	if err := rejectEmailChangeUser(user); err != nil {
		return nil, err
	}
	trimmed, normalized, err := parseEmailAddress(rawEmail)
	if err != nil {
		return nil, err
	}
	if strings.EqualFold(strings.TrimSpace(user.Email), trimmed) {
		return nil, util.NewErrorMessage("E4001", "new email is the same as the current email")
	}
	enabled, err := d.smtpEnabled(ctx)
	if err != nil {
		return nil, err
	}
	if !enabled {
		return d.updateEmail(ctx, user, trimmed, normalized, false)
	}
	if token == "" || code == "" {
		return nil, util.NewErrorMessage("E4001", "verification code is required")
	}
	rawPayload, err := d.tokens.ConsumeAndGetPayload(ctx, token)
	if err != nil {
		if errors.Is(err, ErrEphemeralTokenInvalidOrUsed) {
			return nil, util.NewErrorMessage("E4001", "invalid verification code")
		}
		return nil, err
	}
	var payload emailChangeCodePayload
	if err := json.Unmarshal([]byte(rawPayload), &payload); err != nil {
		return nil, util.NewErrorMessage("E4001", "invalid verification code")
	}
	if payload.UserID != user.ResourceID || payload.Email != normalized || !strings.EqualFold(payload.Code, code) {
		return nil, util.NewErrorMessage("E4001", "invalid verification code")
	}
	return d.updateEmail(ctx, user, trimmed, normalized, true)
}

func (d emailChangeDeps) updateEmail(ctx context.Context, user *model.User, trimmed, normalized string, notify bool) (*model.User, error) {
	oldUser := *user
	err := d.session(ctx).Transaction(func(tx *gorm.DB) error {
		if err := d.emailTaken(tx, normalized, user.ResourceID); err != nil {
			return err
		}
		user.Email = trimmed
		if err := tx.Model(user).Where("resource_id = ?", user.ResourceID).Select("Email").Updates(user).Error; err != nil {
			return err
		}
		if d.afterUpdate != nil {
			return d.afterUpdate(ctx, tx, &oldUser, user)
		}
		return nil
	})
	if err != nil {
		return nil, err
	}
	if notify && strings.TrimSpace(oldUser.Email) != "" {
		err := d.send(ctx, []string{oldUser.Email}, "Your email address was changed", model.SettingSMTPEmailChangeNoticeTemplate, map[string]any{
			"Username": user.Username,
			"FullName": user.FullName,
			"OldEmail": oldUser.Email,
			"NewEmail": trimmed,
		})
		if err != nil {
			level.Error(log.GetContextLogger(ctx)).Log("msg", "failed to send email change notice", "error", err)
		}
	}
	return user, nil
}

func (s *userService) emailChangeDeps() emailChangeDeps {
	return emailChangeDeps{
		session: sessionDB,
		tokens:  GetEphemeralTokenService(),
		now:     time.Now,
		smtpEnabled: func(ctx context.Context) (bool, error) {
			settings, err := s.baseService.GetSMTPSettings(ctx)
			if err != nil {
				return false, err
			}
			return settings.Enabled, nil
		},
		send: s.baseService.SendEmailFromTemplate,
		afterUpdate: func(ctx context.Context, tx *gorm.DB, oldUser, newUser *model.User) error {
			return s.RunUserChangeHooks(ctx, tx, oldUser, newUser)
		},
	}
}

func (s *userService) SendEmailChangeCode(ctx context.Context, userID, email string) (string, error) {
	user, err := s.GetUserByID(ctx, userID, WithCache(false), WithRoles(false), WithPermissions(false))
	if err != nil {
		return "", err
	}
	return s.emailChangeDeps().SendEmailChangeCode(ctx, user, email)
}

func (s *userService) ConfirmEmailChange(ctx context.Context, userID, email, token, code string) (*model.User, error) {
	user, err := s.GetUserByID(ctx, userID, WithCache(false), WithRoles(false), WithPermissions(false))
	if err != nil {
		return nil, err
	}
	return s.emailChangeDeps().ConfirmEmailChange(ctx, user, email, token, code)
}

func (s *userService) UpdateOwnProfile(ctx context.Context, userID string, req UpdateUserRequest) (*model.User, error) {
	user, err := s.GetUserByID(ctx, userID, WithCache(false), WithRoles(false), WithPermissions(false))
	if err != nil {
		return nil, err
	}
	if err := guardOwnProfileEmail(user.Email, req.Email); err != nil {
		return nil, err
	}
	req.Email = ""
	return s.PatchUser(ctx, userID, req)
}