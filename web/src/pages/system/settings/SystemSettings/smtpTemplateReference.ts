/**
 * Copyright 2026 Sven Victor
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// Field lists match the maps passed to SendEmailFromTemplate.
// html/template is parsed with no custom FuncMap, so only built-in actions and functions apply.

export interface SmtpTemplateVariable {
  name: string;
  token: string;
  descriptionKey: string;
  description: string;
}

export interface SmtpTemplateEntry {
  key: string;
  labelKey: string;
  variables: SmtpTemplateVariable[];
}

export interface SmtpTemplateReference {
  current: SmtpTemplateEntry | null;
  others: SmtpTemplateEntry[];
}

export type SmtpTemplateSyntaxGroup = 'action' | 'comparison' | 'logic' | 'function';

export interface SmtpTemplateSyntaxItem {
  id: string;
  group: SmtpTemplateSyntaxGroup;
  example: string;
  descriptionKey: string;
  description: string;
}

const fieldDescriptions: Record<string, string> = {
  Username: 'Account username',
  FullName: "User's full name",
  Email: 'Account email address',
  UserID: 'User ID',
  Avatar: 'Avatar URL',
  Password: 'Temporary password',
  Code: 'Verification code',
  ActivationURL: 'Account activation link',
  Expires: 'Expiration time',
  DaysLeft: 'Days until the password expires',
  PasswordExpiresAt: 'Password expiration time',
  OldEmail: 'Email address before the change',
  NewEmail: 'Email address after the change',
};

const templates: { key: string; labelKey: string; fields: string[] }[] = [
  {
    key: 'reset_password_template',
    labelKey: 'settings.smtp.resetPasswordTemplate',
    fields: ['Username', 'FullName', 'Email', 'UserID', 'Avatar', 'Password'],
  },
  {
    key: 'mfa_code_template',
    labelKey: 'settings.smtp.mfaCodeTemplate',
    fields: ['Username', 'FullName', 'Email', 'UserID', 'Avatar', 'Code', 'Expires'],
  },
  {
    key: 'activation_template',
    labelKey: 'settings.smtp.activationTemplate',
    fields: ['Username', 'FullName', 'Email', 'Avatar', 'ActivationURL', 'Expires'],
  },
  {
    key: 'password_expiry_template',
    labelKey: 'settings.smtp.passwordExpiryTemplate',
    fields: ['Username', 'FullName', 'Email', 'UserID', 'Avatar', 'DaysLeft', 'PasswordExpiresAt'],
  },
  {
    key: 'login_failure_lock_template',
    labelKey: 'settings.smtp.loginFailureLockTemplate',
    fields: ['Username', 'FullName', 'Email', 'UserID', 'Avatar'],
  },
  {
    key: 'inactive_lock_template',
    labelKey: 'settings.smtp.inactiveLockTemplate',
    fields: ['Username', 'FullName', 'Email', 'UserID', 'Avatar'],
  },
  {
    key: 'mfa_disabled_template',
    labelKey: 'settings.smtp.mfaDisabledTemplate',
    fields: ['Username', 'FullName', 'Email', 'UserID', 'Avatar'],
  },
  {
    key: 'email_change_code_template',
    labelKey: 'settings.smtp.emailChangeCodeTemplate',
    fields: ['Username', 'FullName', 'Code', 'OldEmail', 'NewEmail'],
  },
  {
    key: 'email_change_notice_template',
    labelKey: 'settings.smtp.emailChangeNoticeTemplate',
    fields: ['Username', 'FullName', 'OldEmail', 'NewEmail'],
  },
];

function toEntry(template: (typeof templates)[number]): SmtpTemplateEntry {
  return {
    key: template.key,
    labelKey: template.labelKey,
    variables: template.fields.map((name) => ({
      name,
      token: `{{.${name}}}`,
      descriptionKey: `settings.smtp.templateRef.vars.${name}`,
      description: fieldDescriptions[name],
    })),
  };
}

export function buildSmtpTemplateReference(activeKey: string | null): SmtpTemplateReference {
  const entries = templates.map(toEntry);
  const current = activeKey ? entries.find((entry) => entry.key === activeKey) ?? null : null;
  return {
    current,
    others: current ? entries.filter((entry) => entry.key !== current.key) : entries,
  };
}

const syntaxDescriptions: Record<string, string> = {
  field: 'Insert a field value.',
  if: 'Render one branch when the condition is true.',
  with: 'Use the field as the current value inside the block.',
  comment: 'Omit this text from the email.',
  eq: 'True when the two values are equal.',
  ne: 'True when the two values differ.',
  lt: 'True when the first value is less than the second.',
  le: 'True when the first value is less than or equal to the second.',
  gt: 'True when the first value is greater than the second.',
  ge: 'True when the first value is greater than or equal to the second.',
  and: 'True when every value is non-empty.',
  or: 'True when any value is non-empty.',
  not: 'Negate a condition.',
  len: 'Length of the value.',
  printf: 'Format a value.',
  urlquery: 'Escape a value for a URL query string.',
};

const syntaxExamples: { id: string; group: SmtpTemplateSyntaxGroup; example: string }[] = [
  { id: 'field', group: 'action', example: '{{.FullName}}' },
  { id: 'if', group: 'action', example: '{{if .FullName}}{{.FullName}}{{else}}{{.Username}}{{end}}' },
  { id: 'with', group: 'action', example: '{{with .FullName}}Hello {{.}}{{end}}' },
  { id: 'comment', group: 'action', example: '{{/* greeting */}}' },
  { id: 'eq', group: 'comparison', example: '{{if eq .Username "admin"}}yes{{end}}' },
  { id: 'ne', group: 'comparison', example: '{{if ne .Code ""}}{{.Code}}{{end}}' },
  { id: 'lt', group: 'comparison', example: '{{if lt .DaysLeft 3}}soon{{end}}' },
  { id: 'le', group: 'comparison', example: '{{if le .DaysLeft 7}}soon{{end}}' },
  { id: 'gt', group: 'comparison', example: '{{if gt .DaysLeft 0}}later{{end}}' },
  { id: 'ge', group: 'comparison', example: '{{if ge .DaysLeft 1}}later{{end}}' },
  { id: 'and', group: 'logic', example: '{{if and .FullName .Email}}{{.FullName}}{{end}}' },
  { id: 'or', group: 'logic', example: '{{if or .FullName .Username}}{{.Username}}{{end}}' },
  { id: 'not', group: 'logic', example: '{{if not .FullName}}{{.Username}}{{end}}' },
  { id: 'len', group: 'function', example: '{{len .Code}}' },
  { id: 'printf', group: 'function', example: '{{printf "%d" .DaysLeft}}' },
  { id: 'urlquery', group: 'function', example: '{{.Email | urlquery}}' },
];

export const smtpTemplateSyntax: SmtpTemplateSyntaxItem[] = syntaxExamples.map((item) => ({
  ...item,
  descriptionKey: `settings.smtp.templateRef.syntax.${item.id}`,
  description: syntaxDescriptions[item.id],
}));

export const smtpTemplateSyntaxGroups: SmtpTemplateSyntaxGroup[] = ['action', 'comparison', 'logic', 'function'];
