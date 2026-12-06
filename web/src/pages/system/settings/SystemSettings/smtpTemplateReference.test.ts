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

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildSmtpTemplateReference, smtpTemplateSyntax } from './smtpTemplateReference.ts';

const fieldsByTemplate: Record<string, string[]> = {
  reset_password_template: ['Username', 'FullName', 'Email', 'UserID', 'Avatar', 'Password'],
  mfa_code_template: ['Username', 'FullName', 'Email', 'UserID', 'Avatar', 'Code', 'Expires'],
  activation_template: ['Username', 'FullName', 'Email', 'Avatar', 'ActivationURL', 'Expires'],
  password_expiry_template: ['Username', 'FullName', 'Email', 'UserID', 'Avatar', 'DaysLeft', 'PasswordExpiresAt'],
  login_failure_lock_template: ['Username', 'FullName', 'Email', 'UserID', 'Avatar'],
  inactive_lock_template: ['Username', 'FullName', 'Email', 'UserID', 'Avatar'],
  mfa_disabled_template: ['Username', 'FullName', 'Email', 'UserID', 'Avatar'],
  email_change_code_template: ['Username', 'FullName', 'Code', 'OldEmail', 'NewEmail'],
  email_change_notice_template: ['Username', 'FullName', 'OldEmail', 'NewEmail'],
};

test('lists only the fields each SMTP template actually receives', () => {
  const view = buildSmtpTemplateReference(null);
  assert.equal(view.current, null);
  assert.deepEqual(view.others.map((entry) => entry.key), Object.keys(fieldsByTemplate));
  for (const entry of view.others) {
    assert.deepEqual(entry.variables.map((variable) => variable.name), fieldsByTemplate[entry.key]);
    for (const variable of entry.variables) {
      assert.equal(variable.token, `{{.${variable.name}}}`);
      assert.equal(variable.descriptionKey, `settings.smtp.templateRef.vars.${variable.name}`);
    }
    assert.match(entry.labelKey, /^settings\.smtp\.\w+Template$/);
  }
});

test('keeps the focused template out of the other-templates list', () => {
  const view = buildSmtpTemplateReference('activation_template');
  assert.equal(view.current?.key, 'activation_template');
  assert.deepEqual(view.current?.variables.map((variable) => variable.name), fieldsByTemplate.activation_template);
  assert.equal(view.others.some((entry) => entry.key === 'activation_template'), false);
  assert.equal(view.others.length, Object.keys(fieldsByTemplate).length - 1);
});

test('treats an unknown template as no selection', () => {
  const view = buildSmtpTemplateReference('not_a_template');
  assert.equal(view.current, null);
  assert.equal(view.others.length, Object.keys(fieldsByTemplate).length);
});

test('documents Go html/template actions and built-in functions only', () => {
  assert.deepEqual(smtpTemplateSyntax.map((item) => item.id), [
    'field',
    'if',
    'with',
    'comment',
    'eq',
    'ne',
    'lt',
    'le',
    'gt',
    'ge',
    'and',
    'or',
    'not',
    'len',
    'printf',
    'urlquery',
  ]);
  for (const item of smtpTemplateSyntax) {
    assert.match(item.example, /\{\{.*\}\}/);
    assert.equal(item.descriptionKey, `settings.smtp.templateRef.syntax.${item.id}`);
    assert.doesNotMatch(item.example, /\b(upper|lower|trim|default|sprig)\b/);
  }
});
