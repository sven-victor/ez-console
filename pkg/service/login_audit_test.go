package service

import (
	"context"
	"encoding/json"
	"fmt"
	"testing"
	"time"

	"github.com/glebarez/sqlite"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/util"
	"gorm.io/gorm"
)

type securitySettingsBase struct {
	BaseService
	settings *model.SecuritySettings
}

func (s securitySettingsBase) GetSecuritySettings(context.Context) (*model.SecuritySettings, error) {
	return s.settings, nil
}

func setupLoginAudit(t *testing.T) (*userService, *gorm.DB, context.Context) {
	t.Helper()
	testDB, err := gorm.Open(sqlite.Open(fmt.Sprintf("file:login-audit-%d?mode=memory&cache=shared", time.Now().UnixNano())), &gorm.Config{
		DisableForeignKeyConstraintWhenMigrating: true,
	})
	require.NoError(t, err)
	require.NoError(t, testDB.AutoMigrate(&model.User{}, &model.Role{}, &model.Permission{}, &model.EphemeralToken{}))

	session := func(ctx context.Context) *gorm.DB { return testDB.WithContext(ctx) }
	previousDB := sessionDBOverride
	sessionDBOverride = session
	previousTokens := globalEphemeralTokenService
	globalEphemeralTokenService = &ephemeralTokenService{session: session}
	t.Cleanup(func() {
		sessionDBOverride = previousDB
		globalEphemeralTokenService = previousTokens
	})

	svc := &userService{baseService: securitySettingsBase{settings: &model.SecuritySettings{
		SessionTimeoutMinutes: 30,
		LoginFailureLock:      false,
	}}}
	return svc, testDB, context.Background()
}

func insertLoginUser(t *testing.T, db *gorm.DB, id, username string, lockedUntil time.Time, status string) {
	t.Helper()
	user := &model.User{
		Base:        model.Base{ResourceID: id},
		Username:    username,
		Email:       username + "@example.com",
		FullName:    username,
		Password:    "x",
		Salt:        "x",
		Status:      status,
		Source:      model.UserSourceLocal,
		LockedUntil: lockedUntil,
		MFAEnabled:  true,
		MFAType:     "email",
	}
	require.NoError(t, db.Create(user).Error)
}

func storeLoginMFAToken(t *testing.T, ctx context.Context, userID, token, code string) {
	t.Helper()
	raw, err := json.Marshal(MFATokenData{
		Token:   token,
		Code:    code,
		MFAType: "email",
		UserID:  userID,
		Source:  middleware.JWTIssuerLogin,
	})
	require.NoError(t, err)
	require.NoError(t, globalEphemeralTokenService.Create(ctx, model.EphemeralTokenMFALogin, token, string(raw), time.Minute))
}

func TestLoginWithMFAWrongCodeKeepsAuditIdentity(t *testing.T) {
	svc, db, ctx := setupLoginAudit(t)
	insertLoginUser(t, db, "user-1", "alice", time.Time{}, model.UserStatusActive)
	storeLoginMFAToken(t, ctx, "user-1", "token-1", "ABC123")

	_, err := svc.LoginWithMFA(ctx, "WRONG", "token-1")
	userID, username, ok := LoginAuditUser(err)
	require.True(t, ok)
	require.Equal(t, "user-1", userID)
	require.Equal(t, "alice", username)

	var resp util.ErrorResponse
	require.ErrorAs(t, err, &resp)
	require.Equal(t, "E40036", resp.Code)

	outer := util.NewErrorMessage("E5011", "Failed to login", err)
	var outerResp util.ErrorResponse
	require.ErrorAs(t, outer, &outerResp)
	var inner util.ErrorResponse
	require.ErrorAs(t, outerResp.Err, &inner)
	require.Equal(t, "E40036", inner.Code)
}

func TestLoginWithMFALockedUserKeepsAuditIdentity(t *testing.T) {
	svc, db, ctx := setupLoginAudit(t)
	insertLoginUser(t, db, "user-2", "bob", time.Now().Add(time.Hour), model.UserStatusActive)
	storeLoginMFAToken(t, ctx, "user-2", "token-2", "ABC123")

	_, err := svc.LoginWithMFA(ctx, "ABC123", "token-2")
	userID, username, ok := LoginAuditUser(err)
	require.True(t, ok)
	require.Equal(t, "user-2", userID)
	require.Equal(t, "bob", username)

	var resp util.ErrorResponse
	require.ErrorAs(t, err, &resp)
	require.Equal(t, "E4011", resp.Code)
}

func TestLoginWithMFAInvalidTokenHasNoAuditIdentity(t *testing.T) {
	svc, _, ctx := setupLoginAudit(t)
	_, err := svc.LoginWithMFA(ctx, "123456", "missing-token")
	_, _, ok := LoginAuditUser(err)
	require.False(t, ok)

	var resp util.ErrorResponse
	require.ErrorAs(t, err, &resp)
	require.Equal(t, "E5001", resp.Code)
}
