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

package service

import (
	"context"
	"fmt"
	"testing"
	"time"

	"github.com/glebarez/sqlite"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/model"
	"gorm.io/gorm"
)

type loginLockoutBase struct {
	BaseService
	settings *model.SecuritySettings
}

func (s loginLockoutBase) GetSecuritySettings(context.Context) (*model.SecuritySettings, error) {
	return s.settings, nil
}

func (loginLockoutBase) SendEmailFromTemplate(context.Context, []string, string, model.SettingKey, map[string]any) error {
	return nil
}

func (loginLockoutBase) CreateInboxMessage(context.Context, string, model.InboxMessageType, map[string]any) (*model.InboxMessage, error) {
	return &model.InboxMessage{}, nil
}

func setupLoginLockout(t *testing.T) (*userService, *gorm.DB, context.Context) {
	t.Helper()
	testDB, err := gorm.Open(sqlite.Open(fmt.Sprintf("file:login-lockout-%d?mode=memory&cache=shared", time.Now().UnixNano())), &gorm.Config{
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

	svc := &userService{baseService: loginLockoutBase{settings: &model.SecuritySettings{
		SessionTimeoutMinutes:      30,
		LoginFailureLock:           true,
		LoginFailureAttempts:       5,
		LoginFailureLockoutMinutes: 10,
	}}}
	return svc, testDB, context.Background()
}

func insertLockoutUser(t *testing.T, db *gorm.DB, id string, attempts int, lockedUntil time.Time) *model.User {
	t.Helper()
	user := &model.User{
		Base:          model.Base{ResourceID: id},
		Username:      id,
		Email:         id + "@example.com",
		FullName:      id,
		Password:      "x",
		Salt:          "x",
		Status:        model.UserStatusActive,
		Source:        model.UserSourceLocal,
		LoginAttempts: attempts,
		LockedUntil:   lockedUntil,
		MFAEnabled:    true,
		MFAType:       "email",
	}
	require.NoError(t, user.SetPassword("correct-password"))
	require.NoError(t, db.Create(user).Error)
	return user
}

func loadLockoutUser(t *testing.T, db *gorm.DB, id string) model.User {
	t.Helper()
	var user model.User
	require.NoError(t, db.Where("resource_id = ?", id).First(&user).Error)
	return user
}

func TestUserLoginFailedResetsAttemptsAfterLockoutExpires(t *testing.T) {
	svc, db, ctx := setupLoginLockout(t)
	user := insertLockoutUser(t, db, "expired-lock", 5, time.Now().Add(-time.Minute))

	require.NoError(t, svc.UserLoginFailed(ctx, user))

	got := loadLockoutUser(t, db, "expired-lock")
	require.Equal(t, 1, got.LoginAttempts)
	require.False(t, got.IsLocked())
}

func TestUserLoginFailedDoesNotIncrementWhileLocked(t *testing.T) {
	svc, db, ctx := setupLoginLockout(t)
	lockedUntil := time.Now().Add(10 * time.Minute).Truncate(time.Second)
	user := insertLockoutUser(t, db, "still-locked", 5, lockedUntil)

	require.NoError(t, svc.UserLoginFailed(ctx, user))

	got := loadLockoutUser(t, db, "still-locked")
	require.Equal(t, 5, got.LoginAttempts)
	require.True(t, got.IsLocked())
	require.WithinDuration(t, lockedUntil, got.LockedUntil, time.Second)
}

func TestUserLoginFailedRelocksAfterFreshAttemptsReachThreshold(t *testing.T) {
	svc, db, ctx := setupLoginLockout(t)
	user := insertLockoutUser(t, db, "relock", 5, time.Now().Add(-time.Minute))

	for i := 0; i < 4; i++ {
		require.NoError(t, svc.UserLoginFailed(ctx, user))
		got := loadLockoutUser(t, db, "relock")
		require.Equal(t, i+1, got.LoginAttempts)
		require.False(t, got.IsLocked())
	}

	require.NoError(t, svc.UserLoginFailed(ctx, user))
	got := loadLockoutUser(t, db, "relock")
	require.Equal(t, 5, got.LoginAttempts)
	require.True(t, got.IsLocked())
}

func TestLoginWithMFAWrongCodeAfterExpiredLockStartsFromOne(t *testing.T) {
	svc, db, ctx := setupLoginLockout(t)
	insertLockoutUser(t, db, "mfa-expired", 5, time.Now().Add(-time.Minute))
	storeLoginMFAToken(t, ctx, "mfa-expired", "token-expired", "ABC123")

	_, err := svc.LoginWithMFA(ctx, "WRONG1", "token-expired")
	require.Error(t, err)

	got := loadLockoutUser(t, db, "mfa-expired")
	require.Equal(t, 1, got.LoginAttempts)
	require.False(t, got.IsLocked())
}

func TestDisableMFAWrongPasswordAfterExpiredLockStartsFromOne(t *testing.T) {
	svc, db, ctx := setupLoginLockout(t)
	insertLockoutUser(t, db, "disable-expired", 5, time.Now().Add(-time.Minute))

	err := svc.DisableMFA(ctx, "disable-expired", DisableMFAVerification{Password: "wrong-password"})
	require.Error(t, err)

	got := loadLockoutUser(t, db, "disable-expired")
	require.Equal(t, 1, got.LoginAttempts)
	require.False(t, got.IsLocked())
}

func TestUserLoginFailedKeepsPermanentLock(t *testing.T) {
	svc, db, ctx := setupLoginLockout(t)
	lockedUntil := time.Now().AddDate(100, 0, 0)
	user := insertLockoutUser(t, db, "permanent-lock", 5, lockedUntil)

	require.NoError(t, svc.UserLoginFailed(ctx, user))

	got := loadLockoutUser(t, db, "permanent-lock")
	require.Equal(t, 5, got.LoginAttempts)
	require.True(t, got.IsLocked())
}
