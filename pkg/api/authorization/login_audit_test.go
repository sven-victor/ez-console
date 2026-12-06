package authorizationapi

import (
	"errors"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/model"
)

func TestLoginAuditActionSeparatesMFA(t *testing.T) {
	action, name := loginAuditAction(false)
	require.Equal(t, "authorization:user:login", action)
	require.Equal(t, "User Login", name)

	action, name = loginAuditAction(true)
	require.Equal(t, "authorization:user:login_mfa", action)
	require.Equal(t, "MFA Login", name)
}

func TestCompleteLoginAuditKeepsResolvedUsername(t *testing.T) {
	auditLog := &model.AuditLog{UserID: "user-1", Username: "alice"}
	completeLoginAudit(auditLog, "", "****", "**", func(string) (string, error) {
		t.Fatal("lookup should not run when the user id is already set")
		return "", nil
	})
	require.Equal(t, "alice", auditLog.Username)
	require.Equal(t, "user-1", auditLog.UserID)
	require.Equal(t, gin.H{
		"username": "alice",
		"password": "****",
		"mfa_code": "**",
	}, auditLog.Details.Request)
}

func TestCompleteLoginAuditFillsEmptyIdentityFromRequest(t *testing.T) {
	auditLog := &model.AuditLog{}
	completeLoginAudit(auditLog, "bob", "*", "", func(username string) (string, error) {
		require.Equal(t, "bob", username)
		return "user-2", nil
	})
	require.Equal(t, "bob", auditLog.Username)
	require.Equal(t, "user-2", auditLog.UserID)
	request := auditLog.Details.Request.(gin.H)
	require.Equal(t, "bob", request["username"])
}

func TestCompleteLoginAuditLeavesUserIDEmptyWhenLookupFails(t *testing.T) {
	auditLog := &model.AuditLog{}
	completeLoginAudit(auditLog, "bob", "", "", func(string) (string, error) {
		return "user-2", errors.New("not found")
	})
	require.Equal(t, "", auditLog.UserID)
	require.Equal(t, "bob", auditLog.Username)
}
