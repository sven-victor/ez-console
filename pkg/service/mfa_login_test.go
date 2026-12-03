package service

import (
	"context"
	"encoding/json"
	"errors"
	"testing"
	"time"

	"github.com/pquerna/otp/totp"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/util"
)

func TestAdvanceMFAAttemptAllowsTwoFailures(t *testing.T) {
	data := MFATokenData{}

	next, consume, outcome := advanceMFAAttempt(data, false)
	require.Equal(t, mfaAttemptRejected, outcome)
	require.False(t, consume)
	require.Equal(t, 1, next.Attempts)

	next, consume, outcome = advanceMFAAttempt(next, false)
	require.Equal(t, mfaAttemptRejected, outcome)
	require.False(t, consume)
	require.Equal(t, 2, next.Attempts)

	_, consume, outcome = advanceMFAAttempt(next, false)
	require.Equal(t, mfaAttemptExhausted, outcome)
	require.True(t, consume)
}

func TestAdvanceMFAAttemptAcceptsCorrectCodeBeforeThirdFailure(t *testing.T) {
	data := MFATokenData{Attempts: 2}
	_, consume, outcome := advanceMFAAttempt(data, true)
	require.Equal(t, mfaAttemptAccepted, outcome)
	require.True(t, consume)
}

func TestValidateLoginTOTPAllowsTenSecondsEarlyAndTwentyLate(t *testing.T) {
	secret := "JBSWY3DPEHPK3PXP"
	stepStart := time.Unix(90, 0).UTC()
	code, err := totp.GenerateCode(secret, stepStart)
	require.NoError(t, err)

	require.True(t, validateLoginTOTP(code, secret, stepStart))
	require.True(t, validateLoginTOTP(code, secret, stepStart.Add(-10*time.Second)))
	require.True(t, validateLoginTOTP(code, secret, stepStart.Add(50*time.Second)))
	require.False(t, validateLoginTOTP(code, secret, stepStart.Add(-11*time.Second)))
	require.False(t, validateLoginTOTP(code, secret, stepStart.Add(51*time.Second)))
}

func TestMFATokenKeepsPayloadUntilThirdFailure(t *testing.T) {
	svc, _, ctx := setupTokenService(t)
	data := MFATokenData{Token: "token-1", Code: "ABC123", MFAType: "email", UserID: "user-1"}
	raw, err := json.Marshal(data)
	require.NoError(t, err)
	require.NoError(t, svc.Replace(ctx, model.EphemeralTokenMFALogin, data.UserID, data.Token, string(raw), time.Minute))

	for attempt := 1; attempt <= 2; attempt++ {
		outcome := submitMFACode(t, ctx, svc, data.Token, "WRONG")
		require.Equal(t, mfaAttemptRejected, outcome)
	}
	payload, err := svc.ConsumeAndGetPayload(ctx, data.Token)
	require.NoError(t, err)
	var stored MFATokenData
	require.NoError(t, json.Unmarshal([]byte(payload), &stored))
	require.Equal(t, 2, stored.Attempts)

	require.NoError(t, svc.Replace(ctx, model.EphemeralTokenMFALogin, data.UserID, data.Token, payload, time.Minute))
	outcome := submitMFACode(t, ctx, svc, data.Token, "WRONG")
	require.Equal(t, mfaAttemptExhausted, outcome)
	_, err = svc.ConsumeAndGetPayload(ctx, data.Token)
	require.ErrorIs(t, err, ErrEphemeralTokenInvalidOrUsed)
}

func TestMFATokenAcceptsCodeOnThirdTry(t *testing.T) {
	svc, _, ctx := setupTokenService(t)
	data := MFATokenData{Token: "token-1", Code: "ABC123", MFAType: "email", UserID: "user-1", Attempts: 2}
	raw, err := json.Marshal(data)
	require.NoError(t, err)
	require.NoError(t, svc.Replace(ctx, model.EphemeralTokenMFALogin, data.UserID, data.Token, string(raw), time.Minute))

	outcome := submitMFACode(t, ctx, svc, data.Token, data.Code)
	require.Equal(t, mfaAttemptAccepted, outcome)
	_, err = svc.ConsumeAndGetPayload(ctx, data.Token)
	require.ErrorIs(t, err, ErrEphemeralTokenInvalidOrUsed)
}

func TestEmailMFASendOncePerUserPerMinute(t *testing.T) {
	svc, testDB, ctx := setupTokenService(t)
	user := &model.User{Username: "alice", Email: "alice@example.com"}
	user.ResourceID = "user-1"
	sends := 0
	send := func(context.Context, string, time.Time) error {
		sends++
		return nil
	}

	first, err := issueEmailMFAChallenge(ctx, svc, user, middleware.JWTIssuerLogin, send)
	require.NoError(t, err)
	require.Equal(t, 1, sends)
	require.NotEmpty(t, first.MFAToken)

	second, err := issueEmailMFAChallenge(ctx, svc, user, middleware.JWTIssuerLogin, send)
	require.NoError(t, err)
	require.Equal(t, 1, sends)
	require.Equal(t, first.MFAToken, second.MFAToken)
	require.True(t, second.NeedsMFA)

	_, err = svc.ConsumeAndGetPayload(ctx, first.MFAToken)
	require.NoError(t, err)
	_, err = issueEmailMFAChallenge(ctx, svc, user, middleware.JWTIssuerLogin, send)
	var wait util.ErrorResponse
	require.ErrorAs(t, err, &wait)
	require.Equal(t, "E4001", wait.Code)
	require.Equal(t, 1, sends)

	require.NoError(t, testDB.Model(&model.EphemeralToken{}).
		Where("purpose = ?", model.EphemeralTokenMFAEmailSend).
		Update("expires_at", time.Now().UTC().Add(-time.Minute)).Error)

	third, err := issueEmailMFAChallenge(ctx, svc, user, middleware.JWTIssuerLogin, send)
	require.NoError(t, err)
	require.Equal(t, 2, sends)
	require.NotEqual(t, first.MFAToken, third.MFAToken)
}

func TestEmailMFASendFailureDoesNotStartCooldown(t *testing.T) {
	svc, _, ctx := setupTokenService(t)
	user := &model.User{Username: "alice", Email: "alice@example.com"}
	user.ResourceID = "user-1"
	sends := 0
	send := func(context.Context, string, time.Time) error {
		sends++
		if sends == 1 {
			return errors.New("smtp down")
		}
		return nil
	}

	_, err := issueEmailMFAChallenge(ctx, svc, user, middleware.JWTIssuerLogin, send)
	require.Error(t, err)

	issued, err := issueEmailMFAChallenge(ctx, svc, user, middleware.JWTIssuerLogin, send)
	require.NoError(t, err)
	require.Equal(t, 2, sends)
	require.NotEmpty(t, issued.MFAToken)
}

func submitMFACode(t *testing.T, ctx context.Context, svc *ephemeralTokenService, token, code string) mfaAttemptOutcome {
	t.Helper()
	var outcome mfaAttemptOutcome
	err := svc.Mutate(ctx, token, func(payload string) (string, bool, error) {
		var data MFATokenData
		if err := json.Unmarshal([]byte(payload), &data); err != nil {
			return "", false, err
		}
		next, consume, result := advanceMFAAttempt(data, data.MFAType == "email" && data.Code == code)
		outcome = result
		encoded, err := json.Marshal(next)
		if err != nil {
			return "", false, err
		}
		return string(encoded), consume, nil
	})
	require.NoError(t, err)
	return outcome
}
