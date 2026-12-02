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
	"bytes"
	"context"
	"encoding/json"
	"os"
	"strconv"
	"strings"

	"github.com/sven-victor/ez-console/pkg/db"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-utils/safe"
)

// GetSMTPSettings retrieves SMTP settings from the database
func (s *emailService) GetSMTPSettings(ctx context.Context) (*model.SMTPSettings, error) {
	settingsMap, err := s.settingService.GetSettingsMap(ctx)
	if err != nil {
		return nil, err
	}

	smtpSettings := &model.SMTPSettings{}

	var emailSettingMap = map[string]any{}

	for _, key := range model.SMTPSettingKeys {
		if val, ok := settingsMap[string(key)]; ok {
			name := strings.TrimPrefix(string(key), "smtp_")
			emailSettingMap[name] = val
			switch name {
			case "admin_emails":
				if val == "" {
					emailSettingMap[name] = []string{}
				} else {
					emailSettingMap[name] = strings.Split(val, ",")
				}
			case "enabled":
				emailSettingMap[name] = val == "1" || val == "true"
			case "port":
				port, err := strconv.Atoi(val)
				if err != nil {
					return nil, err
				}
				emailSettingMap[name] = port
			case "password":
				emailSettingMap[name] = safe.NewEncryptedString(val, os.Getenv(safe.SecretEnvName))
			default:
				emailSettingMap[name] = val
			}
		}
	}
	var buf bytes.Buffer
	if err := json.NewEncoder(&buf).Encode(emailSettingMap); err != nil {
		return nil, err
	}
	if err := json.Unmarshal(buf.Bytes(), smtpSettings); err != nil {
		return nil, err
	}
	return smtpSettings, nil
}

// UpdateSMTPSettings saves SMTP settings to the database
func (s *emailService) UpdateSMTPSettings(ctx context.Context, settings *model.SMTPSettings) error {
	settingsToUpdate := map[string]string{
		string(model.SettingSMTPAdminEmails):           strings.Join(settings.AdminEmails, ","),
		string(model.SettingSMTPEnabled):               strconv.FormatBool(settings.Enabled),
		string(model.SettingSMTPHost):                  settings.Host,
		string(model.SettingSMTPPort):                  strconv.Itoa(settings.Port),
		string(model.SettingSMTPUsername):              settings.Username,
		string(model.SettingSMTPEncryption):            settings.Encryption,
		string(model.SettingSMTPFromAddress):           settings.FromAddress,
		string(model.SettingSMTPFromName):              settings.FromName,
		string(model.SettingSMTPMFACodeTemplate):       settings.MFACodeTemplate,
		string(model.SettingSMTPResetPasswordTemplate): settings.ResetPasswordTemplate,
		string(model.SettingSMTPActivationTemplate):    settings.ActivationTemplate,

		string(model.SettingSMTPPasswordExpiryTemplate):   settings.PasswordExpiryTemplate,
		string(model.SettingSMTPLoginFailureLockTemplate): settings.LoginFailureLockTemplate,
		string(model.SettingSMTPInactiveLockTemplate):     settings.InactiveLockTemplate,
		string(model.SettingSMTPMFADisabledTemplate):      settings.MFADisabledTemplate,

		string(model.SettingSMTPEmailChangeCodeTemplate):   settings.EmailChangeCodeTemplate,
		string(model.SettingSMTPEmailChangeNoticeTemplate): settings.EmailChangeNoticeTemplate,
	}
	if settings.Password != nil {
		settingsToUpdate[string(model.SettingSMTPPassword)] = settings.Password.String()
	}

	return s.settingService.UpdateSettings(ctx, settingsToUpdate)
}

// InitDefaultSMTPSettings initializes default SMTP settings
func (s *emailService) InitDefaultSMTPSettings(ctx context.Context) error {
	// Default setting items
	defaultSettings := map[model.SettingKey]struct {
		Value   string
		Comment string
	}{
		model.SettingSMTPAdminEmails:           {"", "Admin email addresses (comma-separated)"},
		model.SettingSMTPEnabled:               {"false", "Whether to enable SMTP"},
		model.SettingSMTPHost:                  {"", "SMTP server address"},
		model.SettingSMTPPort:                  {"465", "SMTP server port"},
		model.SettingSMTPUsername:              {"", "SMTP username"},
		model.SettingSMTPPassword:              {"", "SMTP password"},
		model.SettingSMTPEncryption:            {"SSL/TLS", "SMTP encryption type"},
		model.SettingSMTPFromAddress:           {"", "SMTP from address"},
		model.SettingSMTPFromName:              {"", "SMTP from name"},
		model.SettingSMTPResetPasswordTemplate: {"<p>Your password has been reset, the new password is: <strong>{{.Password}}</strong></p>", "Reset password template"},
		model.SettingSMTPMFACodeTemplate:       {"<p>Your MFA verification code is: <strong>{{.Code}}</strong></p>", "Enable MFA template"},
		model.SettingSMTPActivationTemplate:    {"<p>Hello {{.FullName}},</p><p>Your account has been created. Please click the link below to activate your account and set your password:</p><p><a href=\"{{.ActivationURL}}\">Activate Account</a></p><p>This link will expire in 48 hours.</p>", "Account activation email template"},

		model.SettingSMTPPasswordExpiryTemplate:    {"<p>Hello {{.FullName}},</p><p>Your password will expire in <strong>{{.DaysLeft}}</strong> days. Please update your password as soon as possible.</p>", "Password expiry warning template"},
		model.SettingSMTPLoginFailureLockTemplate:  {"<p>Hello {{.FullName}},</p><p>Your account has been locked due to too many failed login attempts.</p>", "Login failure lock template"},
		model.SettingSMTPInactiveLockTemplate:      {"<p>Hello {{.FullName}},</p><p>Your account has been locked due to inactivity.</p>", "Inactive account lock template"},
		model.SettingSMTPMFADisabledTemplate:       {"<p>Hello {{.FullName}},</p><p>Multi-factor authentication (MFA) has been disabled on your account. If you did not perform this action, please contact your administrator immediately.</p>", "MFA disabled notification template"},
		model.SettingSMTPEmailChangeCodeTemplate:   {"<p>Hello {{.FullName}},</p><p>Your email change verification code is: <strong>{{.Code}}</strong></p><p>It expires in 10 minutes. If you did not request this change, you can ignore this message.</p>", "Email change verification code template"},
		model.SettingSMTPEmailChangeNoticeTemplate: {"<p>Hello {{.FullName}},</p><p>The email address on your account was changed from <strong>{{.OldEmail}}</strong> to <strong>{{.NewEmail}}</strong>. If you did not make this change, contact your administrator immediately.</p>", "Email change notice template"},
	}
	// Check if each setting already exists, if not, create it
	for key, setting := range defaultSettings {
		var count int64
		db.Session(ctx).Model(&model.Setting{}).Where("`key` = ?", key).Count(&count)
		if count == 0 {
			if err := db.Session(ctx).Create(model.NewSetting(key, setting.Value, setting.Comment)).Error; err != nil {
				return err
			}
		}
	}

	return nil
}
