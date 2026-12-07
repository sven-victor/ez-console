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

package util

import (
	"encoding/json"
	"errors"
	"fmt"
	"net"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/sven-victor/ez-utils/safe"
)

// ConfigValueBlank reports whether a config key is missing, null, or an empty string.
func ConfigValueBlank(config map[string]interface{}, name string) bool {
	if config == nil {
		return true
	}
	value, ok := config[name]
	if !ok || value == nil {
		return true
	}
	text, ok := value.(string)
	if !ok {
		return false
	}
	return text == ""
}

// DestinationHost returns the hostname a credential would be sent to.
func DestinationHost(raw string) string {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return ""
	}
	if strings.Contains(raw, "://") {
		if parsed, err := url.Parse(raw); err == nil && parsed.Hostname() != "" {
			return strings.ToLower(parsed.Hostname())
		}
	}
	if host, _, err := net.SplitHostPort(raw); err == nil && host != "" {
		return strings.ToLower(host)
	}
	return strings.ToLower(raw)
}

func encryptKey() string {
	return os.Getenv(safe.SecretEnvName)
}

// SealBoundSecret encrypts plaintext bound to destination.
func SealBoundSecret(plaintext, destination string) (string, error) {
	if plaintext == "" {
		return "", nil
	}
	if IsEncrypted(plaintext) {
		return "", errors.New("client-supplied ciphertext is not accepted")
	}
	key := encryptKey()
	if !ValidEncryptKeyLength(key) {
		return "", errors.New("encryption key is not configured")
	}
	enc := safe.NewEncryptedString(plaintext, key, safe.WithBinding(DestinationHost(destination)))
	ct := enc.String()
	if !IsEncrypted(ct) {
		return "", errors.New("failed to encrypt secret")
	}
	return ct, nil
}

// ResolveBoundSecret decrypts ciphertext for destination.
// When ciphertext is v1, migrated is the v2 form that should be persisted.
func ResolveBoundSecret(ciphertext, destination string) (plain, migrated string, err error) {
	if ciphertext == "" {
		return "", "", nil
	}
	if !IsEncrypted(ciphertext) {
		return ciphertext, "", nil
	}
	key := encryptKey()
	host := DestinationHost(destination)
	enc := safe.NewEncryptedString(ciphertext, key, safe.WithBinding(host))
	plain, err = enc.UnsafeString()
	if err == nil {
		return plain, "", nil
	}
	if !errors.Is(err, safe.ErrLegacyCiphertext) {
		return "", "", err
	}
	legacy := safe.NewEncryptedString(ciphertext, key)
	plain, err = legacy.UnsafeString()
	if err != nil {
		return "", "", err
	}
	migrated, err = SealBoundSecret(plain, host)
	if err != nil {
		return "", "", err
	}
	return plain, migrated, nil
}

// AcceptPointerSecret handles SMTP/LDAP/OAuth-style *string secrets.
// nil = keep, "" = clear, non-empty = replace. Ciphertext is rejected.
func AcceptPointerSecret(submitted *string, existingCipher, oldDestination, newDestination string) (store string, keep bool, err error) {
	oldHost := DestinationHost(oldDestination)
	newHost := DestinationHost(newDestination)
	if submitted == nil {
		if strings.TrimSpace(existingCipher) != "" && oldHost != newHost {
			return "", false, errors.New("secret must be set again when the destination changes")
		}
		return "", true, nil
	}
	if IsEncrypted(*submitted) {
		return "", false, errors.New("client-supplied ciphertext is not accepted")
	}
	if *submitted == "" {
		return "", false, nil
	}
	encrypted, encErr := SealBoundSecret(*submitted, newHost)
	if encErr != nil {
		return "", false, encErr
	}
	return encrypted, false, nil
}

// ApplyBoundPointerSecret applies AcceptPointerSecret and returns a *safe.String to persist.
// A nil return with nil error means keep the existing secret (caller should leave the field unset).
func ApplyBoundPointerSecret(submitted *string, existing *safe.String, oldDestination, newDestination string) (*safe.String, error) {
	existingCipher := ""
	if existing != nil {
		existingCipher = existing.String()
	}
	store, keep, err := AcceptPointerSecret(submitted, existingCipher, oldDestination, newDestination)
	if err != nil {
		return nil, err
	}
	if keep {
		return nil, nil
	}
	return safe.NewEncryptedString(store, os.Getenv(safe.SecretEnvName)), nil
}

// ResolveSafeSecret decrypts a stored *safe.String bound to destination.
func ResolveSafeSecret(s *safe.String, destination string) (plain, migrated string, err error) {
	if s == nil || s.Size() == 0 {
		return "", "", nil
	}
	return ResolveBoundSecret(s.String(), destination)
}

// OAuthSecretDestination returns the host binding for OAuth client secrets.
func OAuthSecretDestination(tokenEndpoint, authEndpoint string) string {
	if strings.TrimSpace(tokenEndpoint) != "" {
		return tokenEndpoint
	}
	return authEndpoint
}

// CanonicalizeConfigKeys moves case-variant keys onto the canonical field name.
func CanonicalizeConfigKeys(fields []ConfigField, config map[string]interface{}) error {
	if config == nil {
		return nil
	}
	canonical := make(map[string]string, len(fields))
	for _, field := range fields {
		canonical[strings.ToLower(field.Name)] = field.Name
	}
	type rename struct {
		from string
		to   string
		val  interface{}
	}
	var moves []rename
	for key, value := range config {
		target, ok := canonical[strings.ToLower(key)]
		if !ok || target == key {
			continue
		}
		if current, exists := config[target]; exists && !configValueEmpty(current) && !configValueEmpty(value) && fmt.Sprint(current) != fmt.Sprint(value) {
			return fmt.Errorf("config field %s is duplicated as %s", target, key)
		}
		moves = append(moves, rename{from: key, to: target, val: value})
	}
	for _, move := range moves {
		if current, exists := config[move.to]; !exists || configValueEmpty(current) {
			config[move.to] = move.val
		}
		delete(config, move.from)
	}
	return nil
}

func configValueEmpty(value interface{}) bool {
	if value == nil {
		return true
	}
	text, ok := value.(string)
	return ok && text == ""
}

func configString(config map[string]interface{}, key string) (string, bool) {
	if config == nil {
		return "", false
	}
	value, ok := config[key]
	if !ok || value == nil {
		return "", false
	}
	text, ok := value.(string)
	if !ok {
		return "", false
	}
	return text, true
}

func configStringMust(config map[string]interface{}, key string) string {
	text, _ := configString(config, key)
	return text
}

func destinationFromKeys(config map[string]interface{}, keys []string) string {
	if config == nil || len(keys) == 0 {
		return ""
	}
	for _, key := range keys {
		if host := DestinationHost(configStringMust(config, key)); host != "" {
			return host
		}
	}
	return DestinationHost(configStringMust(config, keys[0]))
}

// ApplyConfigSecrets applies omit/"" /plaintext rules for flat password fields.
// Key missing → keep existing (error if destination host changed and a secret exists).
// Key "" → clear. Plaintext → seal with binding. Ciphertext → error.
func ApplyConfigSecrets(fields []ConfigField, incoming, existing map[string]interface{}, destinationKeys []string) error {
	if incoming == nil {
		return errors.New("config is required")
	}
	if err := CanonicalizeConfigKeys(fields, incoming); err != nil {
		return err
	}
	newHost := destinationFromKeys(incoming, destinationKeys)
	oldHost := destinationFromKeys(existing, destinationKeys)
	for _, field := range fields {
		if field.Type != FieldTypePassword {
			continue
		}
		if err := applyOnePassword(field.Name, incoming, existing, oldHost, newHost); err != nil {
			return err
		}
	}
	return nil
}

func applyOnePassword(name string, incoming, existing map[string]interface{}, oldHost, newHost string) error {
	existingText, _ := configString(existing, name)
	value, present := incoming[name]
	if !present {
		if existingText != "" && oldHost != newHost {
			return fmt.Errorf("config field %s must be set again when the destination changes", name)
		}
		if existingText != "" {
			incoming[name] = existingText
		}
		return nil
	}
	if value == nil {
		incoming[name] = ""
		return nil
	}
	text, ok := value.(string)
	if !ok {
		return fmt.Errorf("config field %s is not a string", name)
	}
	if IsEncrypted(text) {
		return fmt.Errorf("config field %s: client-supplied ciphertext is not accepted", name)
	}
	if text == "" {
		incoming[name] = ""
		return nil
	}
	sealed, err := SealBoundSecret(text, newHost)
	if err != nil {
		return fmt.Errorf("config field %s: %w", name, err)
	}
	incoming[name] = sealed
	return nil
}

// StripConfigSecrets removes password field keys from config for API responses.
func StripConfigSecrets(fields []ConfigField, config map[string]interface{}) {
	if config == nil {
		return
	}
	for _, field := range fields {
		if field.Type == FieldTypePassword {
			delete(config, field.Name)
		}
	}
	for key, value := range config {
		if text, ok := value.(string); ok && IsEncrypted(text) {
			delete(config, key)
		}
	}
}

// OpenConfigSecrets decrypts password fields in place for outbound use.
// It returns sealed v2 ciphertext for any legacy field that was migrated.
func OpenConfigSecrets(fields []ConfigField, config map[string]interface{}, destinationKeys []string) (map[string]string, error) {
	if config == nil {
		return nil, nil
	}
	host := destinationFromKeys(config, destinationKeys)
	sealed := map[string]string{}
	for _, field := range fields {
		if field.Type != FieldTypePassword {
			continue
		}
		raw, ok := configString(config, field.Name)
		if !ok || raw == "" {
			continue
		}
		plain, migrated, err := ResolveBoundSecret(raw, host)
		if err != nil {
			return nil, fmt.Errorf("failed to read config field %s: %w", field.Name, err)
		}
		config[field.Name] = plain
		if migrated != "" {
			sealed[field.Name] = migrated
		}
	}
	return sealed, nil
}

var secretKeyNames = map[string]struct{}{
	"password":            {},
	"bind_password":       {},
	"client_secret":       {},
	"client_key":          {},
	"api_key":             {},
	"token":               {},
	"secret":              {},
	"smtp_password":       {},
	"ldap_bind_password":  {},
	"ldap_client_key":     {},
	"oauth_client_secret": {},
}

// RedactSecrets returns a JSON-shaped copy of v with secret fields cleared.
func RedactSecrets(v interface{}) interface{} {
	if v == nil {
		return nil
	}
	encoded, err := json.Marshal(v)
	if err != nil {
		return v
	}
	var generic interface{}
	if err := json.Unmarshal(encoded, &generic); err != nil {
		return v
	}
	redactNode(generic)
	return generic
}

func redactNode(v interface{}) {
	switch node := v.(type) {
	case map[string]interface{}:
		for key, value := range node {
			lower := strings.ToLower(key)
			if _, secret := secretKeyNames[lower]; secret {
				if text, ok := value.(string); ok && text != "" {
					node[key] = ""
				}
				continue
			}
			if text, ok := value.(string); ok && IsEncrypted(text) {
				node[key] = ""
				continue
			}
			redactNode(value)
		}
	case []interface{}:
		for _, item := range node {
			redactNode(item)
		}
	}
}

var (
	sensitiveQueryPattern = regexp.MustCompile(`(?i)([?&](?:key|api_key|apikey|access_token|client_secret|password|token)=)[^&\s"']+`)
	userinfoPattern       = regexp.MustCompile(`(?i)(://)[^/\s:@]+:[^/\s@]+@`)
	ciphertextPattern     = regexp.MustCompile(`(?i)\{CRYPT\}[^\s"'\\]+`)
	bearerTokenPattern    = regexp.MustCompile(`(?i)(Bearer\s+)[A-Za-z0-9\-._~+/]+=*`)
)

// RedactSensitiveText removes credential material from free-form text (errors, logs).
func RedactSensitiveText(s string) string {
	s = sensitiveQueryPattern.ReplaceAllString(s, "${1}REDACTED")
	s = userinfoPattern.ReplaceAllString(s, "${1}REDACTED@")
	s = ciphertextPattern.ReplaceAllString(s, "{CRYPT}REDACTED")
	s = bearerTokenPattern.ReplaceAllString(s, "${1}REDACTED")
	return s
}

// RedactSensitiveError returns err with credential material removed from its message.
func RedactSensitiveError(err error) error {
	if err == nil {
		return nil
	}
	redacted := RedactSensitiveText(err.Error())
	if redacted == err.Error() {
		return err
	}
	return errors.New(redacted)
}
