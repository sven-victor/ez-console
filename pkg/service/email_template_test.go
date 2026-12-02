package service

import (
	"testing"

	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/model"
)

func TestSMTPTemplateBodyEmailChange(t *testing.T) {
	settings := &model.SMTPSettings{
		EmailChangeCodeTemplate:   "code {{.Code}}",
		EmailChangeNoticeTemplate: "notice {{.OldEmail}}",
	}
	code, err := smtpTemplateBody(settings, model.SettingSMTPEmailChangeCodeTemplate)
	require.NoError(t, err)
	require.Equal(t, "code {{.Code}}", code)
	notice, err := smtpTemplateBody(settings, model.SettingSMTPEmailChangeNoticeTemplate)
	require.NoError(t, err)
	require.Equal(t, "notice {{.OldEmail}}", notice)

	var sawCode, sawNotice bool
	for _, field := range model.GetRegisteredSMTPSettingFields() {
		switch field.Key {
		case "email_change_code_template":
			sawCode = true
			require.Contains(t, field.DefaultValue, "{{.Code}}")
		case "email_change_notice_template":
			sawNotice = true
			require.Contains(t, field.DefaultValue, "{{.OldEmail}}")
		}
	}
	require.True(t, sawCode)
	require.True(t, sawNotice)
}
