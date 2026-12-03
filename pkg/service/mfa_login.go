package service

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"time"

	"github.com/google/uuid"
	"github.com/pquerna/otp/totp"
	"github.com/sven-victor/ez-utils/safe"
	w "github.com/sven-victor/ez-utils/wrapper"
	"gorm.io/gorm"

	"github.com/sven-victor/ez-console/pkg/db"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/util"
)

const (
	mfaLoginCodeTTL      = 10 * time.Minute
	mfaEmailSendCooldown = time.Minute
	mfaLoginMaxFailures  = 3
	totpPeriod           = 30 * time.Second
	totpEarlySkew        = 10 * time.Second
	totpLateSkew         = 20 * time.Second
)

type mfaAttemptOutcome int

const (
	mfaAttemptAccepted mfaAttemptOutcome = iota
	mfaAttemptRejected
	mfaAttemptExhausted
)

// advanceMFAAttempt records one MFA submission.
// A wrong code is kept on the same token until the third failure, which consumes it.
// A correct code is accepted even when it is the third submission.
func advanceMFAAttempt(data MFATokenData, valid bool) (MFATokenData, bool, mfaAttemptOutcome) {
	if valid {
		return data, true, mfaAttemptAccepted
	}
	data.Attempts++
	if data.Attempts >= mfaLoginMaxFailures {
		return data, true, mfaAttemptExhausted
	}
	return data, false, mfaAttemptRejected
}

// validateLoginTOTP accepts the code for a 30-second step from 10 seconds
// before that step starts until 20 seconds after it ends.
func validateLoginTOTP(code, secret string, now time.Time) bool {
	if code == "" || secret == "" {
		return false
	}
	first := now.Add(-(totpPeriod + totpLateSkew)).Unix() / int64(totpPeriod.Seconds())
	last := now.Add(totpEarlySkew).Unix() / int64(totpPeriod.Seconds())
	for counter := first; counter <= last; counter++ {
		stepStart := time.Unix(counter*int64(totpPeriod.Seconds()), 0).UTC()
		open := stepStart.Add(-totpEarlySkew)
		close := stepStart.Add(totpPeriod + totpLateSkew)
		if now.Before(open) || now.After(close) {
			continue
		}
		pass, err := totp.GenerateCode(secret, stepStart)
		if err != nil {
			return false
		}
		if pass == code {
			return true
		}
	}
	return false
}

func mfaLockedError(user *model.User) error {
	if time.Until(user.LockedUntil) < 3*time.Minute {
		return util.NewErrorMessage("E4013", fmt.Sprintf("The account has been locked for %s, please try again later", time.Until(user.LockedUntil).Truncate(time.Second).String()))
	}
	return util.NewErrorMessage("E4011", "Account is locked, please try again later")
}

func loginTOTPSecret(ctx context.Context, user *model.User) (string, error) {
	if user.MFASecret == nil {
		var mfaSecret safe.String
		err := db.Session(ctx).Model(&user).Where("resource_id = ?", user.ResourceID).Select("MFASecret").First(&mfaSecret).Error
		if err != nil {
			return "", util.NewErrorMessage("E5001", "Failed to get MFA secret", err)
		}
		user.MFASecret = &mfaSecret
	}
	secret, err := user.MFASecret.UnsafeString()
	if err != nil {
		return "", util.NewErrorMessage("E5001", "MFA secret is invalid", err)
	}
	return secret, nil
}

func matchLoginMFACode(ctx context.Context, data MFATokenData, mfaCode string, user *model.User) (bool, error) {
	switch data.MFAType {
	case "email":
		return data.Code == mfaCode, nil
	case "totp":
		secret, err := loginTOTPSecret(ctx, user)
		if err != nil {
			return false, err
		}
		return validateLoginTOTP(mfaCode, secret, time.Now()), nil
	default:
		return false, util.NewErrorMessage("E5001", fmt.Sprintf("MFA type %s is not supported", data.MFAType))
	}
}

func issueEmailMFAChallenge(ctx context.Context, tokens EphemeralTokenService, user *model.User, source middleware.JWTIssuer, send func(context.Context, string, time.Time) error) (*LoginResponse, error) {
	if user.Email == "" {
		return nil, util.NewErrorMessage("E40036", "Email is not set")
	}
	acquired, err := tokens.ReserveSubject(ctx, model.EphemeralTokenMFAEmailSend, user.ResourceID, mfaEmailSendCooldown)
	if err != nil {
		return nil, util.NewErrorMessage("E5001", "Failed to create MFA code", err)
	}
	if !acquired {
		return reuseEmailMFAChallenge(ctx, tokens, user)
	}
	expiresAt := time.Now().Add(mfaLoginCodeTTL)
	code := util.GenerateRandomString(6)
	if err := send(ctx, code, expiresAt); err != nil {
		_ = tokens.ReleaseSubject(ctx, model.EphemeralTokenMFAEmailSend, user.ResourceID)
		return nil, util.NewErrorMessage("E5001", "Failed to send MFA code", err)
	}
	data := MFATokenData{
		Token:   uuid.New().String(),
		Code:    code,
		MFAType: "email",
		UserID:  user.ResourceID,
		Source:  source,
	}
	if err := tokens.Replace(ctx, model.EphemeralTokenMFALogin, user.ResourceID, data.Token, w.JSONStringer(data).String(), time.Until(expiresAt)); err != nil {
		_ = tokens.ReleaseSubject(ctx, model.EphemeralTokenMFAEmailSend, user.ResourceID)
		return nil, util.NewErrorMessage("E5001", "Failed to create MFA code", err)
	}
	return &LoginResponse{
		User:     *user,
		NeedsMFA: true,
		MFAType:  user.MFAType,
		MFAToken: data.Token,
	}, nil
}

func reuseEmailMFAChallenge(ctx context.Context, tokens EphemeralTokenService, user *model.User) (*LoginResponse, error) {
	active, err := tokens.Latest(ctx, model.EphemeralTokenMFALogin, user.ResourceID)
	if err != nil && !errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, util.NewErrorMessage("E5001", "Failed to create MFA code", err)
	}
	if active == nil || errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, util.NewErrorMessage("E4001", "please wait before requesting another code")
	}
	raw, err := decryptPayload(active.Payload)
	if err != nil {
		return nil, util.NewErrorMessage("E5001", "Failed to create MFA code", err)
	}
	var data MFATokenData
	if err := json.Unmarshal([]byte(raw), &data); err != nil {
		return nil, util.NewErrorMessage("E5001", "Failed to unmarshal MFA code", err)
	}
	if data.Token == "" {
		return nil, util.NewErrorMessage("E4001", "please wait before requesting another code")
	}
	return &LoginResponse{
		User:     *user,
		NeedsMFA: true,
		MFAType:  "email",
		MFAToken: data.Token,
	}, nil
}
