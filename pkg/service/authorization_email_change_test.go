package service

import (
	"context"
	"errors"
	"strings"
	"testing"
	"time"

	"github.com/glebarez/sqlite"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/model"
	"gorm.io/gorm"
)

func setupEmailChange(t *testing.T) (*gorm.DB, emailChangeDeps, *[]sentMail) {
	t.Helper()
	testDB, err := gorm.Open(sqlite.Open("file::memory:"), &gorm.Config{
		DisableForeignKeyConstraintWhenMigrating: true,
	})
	require.NoError(t, err)
	require.NoError(t, testDB.AutoMigrate(&model.User{}, &model.EphemeralToken{}))
	session := func(ctx context.Context) *gorm.DB { return testDB.WithContext(ctx) }
	tokens := &ephemeralTokenService{session: session}
	sent := &[]sentMail{}
	deps := emailChangeDeps{
		session: session,
		tokens:  tokens,
		now:     time.Now,
		smtpEnabled: func(context.Context) (bool, error) { return true, nil },
		send: func(_ context.Context, to []string, subject string, template model.SettingKey, data map[string]any) error {
			*sent = append(*sent, sentMail{To: to, Subject: subject, Template: template, Data: data})
			return nil
		},
	}
	return testDB, deps, sent
}

type sentMail struct {
	To       []string
	Subject  string
	Template model.SettingKey
	Data     map[string]any
}

func insertUser(t *testing.T, db *gorm.DB, id, email string, source model.UserSource) *model.User {
	t.Helper()
	user := &model.User{
		Base:     model.Base{ResourceID: id},
		Username: id,
		Email:    email,
		FullName: id,
		Password: "x",
		Salt:     "x",
		Status:   model.UserStatusActive,
		Source:   source,
	}
	require.NoError(t, db.Create(user).Error)
	return user
}

func codeFrom(t *testing.T, sent []sentMail) string {
	t.Helper()
	require.NotEmpty(t, sent)
	code, _ := sent[len(sent)-1].Data["Code"].(string)
	require.NotEmpty(t, code)
	return code
}

func TestEmailChange(t *testing.T) {
	t.Run("smtp on confirms with lowercase code and notifies old address", func(t *testing.T) {
		db, deps, sent := setupEmailChange(t)
		user := insertUser(t, db, "user-1", "old@example.com", model.UserSourceLocal)
		token, err := deps.SendEmailChangeCode(context.Background(), user, "new@example.com")
		require.NoError(t, err)
		require.NotEmpty(t, token)
		require.Equal(t, []string{"new@example.com"}, (*sent)[0].To)
		require.Equal(t, "Email Change Verification Code", (*sent)[0].Subject)
		require.Equal(t, model.SettingSMTPEmailChangeCodeTemplate, (*sent)[0].Template)
		updated, err := deps.ConfirmEmailChange(context.Background(), user, "new@example.com", token, strings.ToLower(codeFrom(t, *sent)))
		require.NoError(t, err)
		require.Equal(t, "new@example.com", updated.Email)
		var reloaded model.User
		require.NoError(t, db.Where("resource_id = ?", user.ResourceID).First(&reloaded).Error)
		require.Equal(t, "new@example.com", reloaded.Email)
		require.Equal(t, []string{"old@example.com"}, (*sent)[1].To)
		require.Equal(t, "Your email address was changed", (*sent)[1].Subject)
		require.Equal(t, model.SettingSMTPEmailChangeNoticeTemplate, (*sent)[1].Template)
	})

	t.Run("wrong code consumes the token", func(t *testing.T) {
		db, deps, sent := setupEmailChange(t)
		user := insertUser(t, db, "user-2", "old@example.com", model.UserSourceLocal)
		token, err := deps.SendEmailChangeCode(context.Background(), user, "new@example.com")
		require.NoError(t, err)
		code := codeFrom(t, *sent)
		_, err = deps.ConfirmEmailChange(context.Background(), user, "new@example.com", token, "WRONG1")
		require.ErrorContains(t, err, "invalid verification code")
		_, err = deps.ConfirmEmailChange(context.Background(), user, "new@example.com", token, code)
		require.ErrorContains(t, err, "invalid verification code")
	})

	t.Run("mismatched address consumes the token", func(t *testing.T) {
		db, deps, sent := setupEmailChange(t)
		user := insertUser(t, db, "user-3", "old@example.com", model.UserSourceLocal)
		token, err := deps.SendEmailChangeCode(context.Background(), user, "new@example.com")
		require.NoError(t, err)
		code := codeFrom(t, *sent)
		_, err = deps.ConfirmEmailChange(context.Background(), user, "other@example.com", token, code)
		require.ErrorContains(t, err, "invalid verification code")
		_, err = deps.ConfirmEmailChange(context.Background(), user, "new@example.com", token, code)
		require.ErrorContains(t, err, "invalid verification code")
	})

	t.Run("unknown token", func(t *testing.T) {
		db, deps, _ := setupEmailChange(t)
		user := insertUser(t, db, "user-4", "old@example.com", model.UserSourceLocal)
		_, err := deps.ConfirmEmailChange(context.Background(), user, "new@example.com", "missing", "AB12CD")
		require.ErrorContains(t, err, "invalid verification code")
	})

	t.Run("cooldown keeps the first token", func(t *testing.T) {
		db, deps, sent := setupEmailChange(t)
		user := insertUser(t, db, "user-5", "old@example.com", model.UserSourceLocal)
		token, err := deps.SendEmailChangeCode(context.Background(), user, "new@example.com")
		require.NoError(t, err)
		_, err = deps.SendEmailChangeCode(context.Background(), user, "newer@example.com")
		require.ErrorContains(t, err, "please wait before requesting another code")
		_, err = deps.ConfirmEmailChange(context.Background(), user, "new@example.com", token, codeFrom(t, *sent))
		require.NoError(t, err)
	})

	t.Run("resend after cooldown invalidates the first token", func(t *testing.T) {
		db, deps, sent := setupEmailChange(t)
		user := insertUser(t, db, "user-6", "old@example.com", model.UserSourceLocal)
		first, err := deps.SendEmailChangeCode(context.Background(), user, "new@example.com")
		require.NoError(t, err)
		require.NoError(t, db.Model(&model.EphemeralToken{}).Where("subject = ?", user.ResourceID).
			Update("created_at", time.Now().Add(-2*time.Minute)).Error)
		second, err := deps.SendEmailChangeCode(context.Background(), user, "new@example.com")
		require.NoError(t, err)
		_, err = deps.ConfirmEmailChange(context.Background(), user, "new@example.com", first, "AB12CD")
		require.ErrorContains(t, err, "invalid verification code")
		_, err = deps.ConfirmEmailChange(context.Background(), user, "new@example.com", second, codeFrom(t, *sent))
		require.NoError(t, err)
	})

	t.Run("smtp disabled updates without mail", func(t *testing.T) {
		db, deps, sent := setupEmailChange(t)
		deps.smtpEnabled = func(context.Context) (bool, error) { return false, nil }
		user := insertUser(t, db, "user-7", "old@example.com", model.UserSourceLocal)
		_, err := deps.SendEmailChangeCode(context.Background(), user, "new@example.com")
		require.ErrorContains(t, err, "SMTP is not enabled")
		require.Empty(t, *sent)
		updated, err := deps.ConfirmEmailChange(context.Background(), user, "new@example.com", "ignored", "ignored")
		require.NoError(t, err)
		require.Equal(t, "new@example.com", updated.Email)
		var reloaded model.User
		require.NoError(t, db.Where("resource_id = ?", user.ResourceID).First(&reloaded).Error)
		require.Equal(t, "new@example.com", reloaded.Email)
		require.Empty(t, *sent)
	})

	t.Run("ldap is rejected", func(t *testing.T) {
		db, deps, _ := setupEmailChange(t)
		user := insertUser(t, db, "user-8", "old@example.com", model.UserSourceLDAP)
		_, err := deps.SendEmailChangeCode(context.Background(), user, "new@example.com")
		require.ErrorContains(t, err, "LDAP users cannot change email")
		_, err = deps.ConfirmEmailChange(context.Background(), user, "new@example.com", "", "")
		require.ErrorContains(t, err, "LDAP users cannot change email")
	})

	t.Run("taken address is rejected ignoring case", func(t *testing.T) {
		db, deps, _ := setupEmailChange(t)
		insertUser(t, db, "owner", "taken@example.com", model.UserSourceLocal)
		user := insertUser(t, db, "user-9", "old@example.com", model.UserSourceLocal)
		_, err := deps.SendEmailChangeCode(context.Background(), user, "Taken@example.com")
		require.ErrorContains(t, err, "email already exists")
		deps.smtpEnabled = func(context.Context) (bool, error) { return false, nil }
		_, err = deps.ConfirmEmailChange(context.Background(), user, "Taken@example.com", "", "")
		require.ErrorContains(t, err, "email already exists")
	})

	t.Run("profile guard", func(t *testing.T) {
		require.NoError(t, guardOwnProfileEmail("a@example.com", " A@example.com "))
		require.ErrorContains(t, guardOwnProfileEmail("a@example.com", "b@example.com"), "email cannot be changed from this endpoint")
	})

	t.Run("notice failure keeps the new email", func(t *testing.T) {
		db, deps, sent := setupEmailChange(t)
		deps.send = func(_ context.Context, to []string, subject string, template model.SettingKey, data map[string]any) error {
			*sent = append(*sent, sentMail{To: to, Subject: subject, Template: template, Data: data})
			if template == model.SettingSMTPEmailChangeNoticeTemplate {
				return errors.New("smtp down")
			}
			return nil
		}
		user := insertUser(t, db, "user-10", "old@example.com", model.UserSourceLocal)
		token, err := deps.SendEmailChangeCode(context.Background(), user, "new@example.com")
		require.NoError(t, err)
		updated, err := deps.ConfirmEmailChange(context.Background(), user, "new@example.com", token, codeFrom(t, *sent))
		require.NoError(t, err)
		require.Equal(t, "new@example.com", updated.Email)
	})

	t.Run("locked account", func(t *testing.T) {
		db, deps, _ := setupEmailChange(t)
		user := insertUser(t, db, "user-11", "old@example.com", model.UserSourceLocal)
		require.NoError(t, db.Model(user).Update("locked_until", time.Now().Add(time.Hour)).Error)
		user.LockedUntil = time.Now().Add(time.Hour)
		_, err := deps.SendEmailChangeCode(context.Background(), user, "new@example.com")
		require.ErrorContains(t, err, "Account is locked, please try again later")
	})
}

func TestUpdateOwnProfileAndAdminPatch(t *testing.T) {
	testDB, _, _ := setupEmailChange(t)
	sessionDBOverride = func(ctx context.Context) *gorm.DB { return testDB.WithContext(ctx) }
	t.Cleanup(func() { sessionDBOverride = nil })
	ada := insertUser(t, testDB, "ada", "ada@example.com", model.UserSourceLocal)
	insertUser(t, testDB, "other", "other@example.com", model.UserSourceLocal)
	svc := &userService{}

	_, err := svc.UpdateOwnProfile(context.Background(), ada.ResourceID, UpdateUserRequest{Email: "other@example.com", FullName: "Changed"})
	require.ErrorContains(t, err, "email cannot be changed from this endpoint")
	var reloaded model.User
	require.NoError(t, testDB.Where("resource_id = ?", ada.ResourceID).First(&reloaded).Error)
	require.Equal(t, "ada@example.com", reloaded.Email)
	require.Equal(t, "ada", reloaded.FullName)

	_, err = svc.UpdateOwnProfile(context.Background(), ada.ResourceID, UpdateUserRequest{Email: " Ada@example.com ", FullName: "Ada Lovelace"})
	require.NoError(t, err)
	require.NoError(t, testDB.Where("resource_id = ?", ada.ResourceID).First(&reloaded).Error)
	require.Equal(t, "ada@example.com", reloaded.Email)
	require.Equal(t, "Ada Lovelace", reloaded.FullName)

	updated, err := svc.PatchUser(context.Background(), ada.ResourceID, UpdateUserRequest{Email: "admin-set@example.com"})
	require.NoError(t, err)
	require.Equal(t, "admin-set@example.com", updated.Email)
	var tokens int64
	require.NoError(t, testDB.Model(&model.EphemeralToken{}).Count(&tokens).Error)
	require.Equal(t, int64(0), tokens)
}