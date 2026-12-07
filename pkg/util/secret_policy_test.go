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
	"testing"

	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-utils/safe"
)

func passwordFields() []ConfigField {
	return []ConfigField{
		{Name: "api_key", Type: FieldTypePassword, Required: true},
		{Name: "base_url", Type: FieldTypeString},
	}
}

func TestSealAndResolveBoundSecret(t *testing.T) {
	t.Setenv(safe.SecretEnvName, testOldKey)
	sealed, err := SealBoundSecret("sk-live", "api.example.com")
	require.NoError(t, err)
	require.Equal(t, safe.VersionV2, safe.CipherVersion(sealed))

	plain, migrated, err := ResolveBoundSecret(sealed, "api.example.com")
	require.NoError(t, err)
	require.Equal(t, "sk-live", plain)
	require.Empty(t, migrated)

	_, _, err = ResolveBoundSecret(sealed, "evil.example.com")
	require.Error(t, err)
}

func TestResolveBoundSecretMigratesLegacy(t *testing.T) {
	t.Setenv(safe.SecretEnvName, testOldKey)
	legacy := safe.NewEncryptedString("sk-live", testOldKey).String()
	require.Equal(t, safe.VersionV1, safe.CipherVersion(legacy))

	plain, migrated, err := ResolveBoundSecret(legacy, "api.example.com")
	require.NoError(t, err)
	require.Equal(t, "sk-live", plain)
	require.Equal(t, safe.VersionV2, safe.CipherVersion(migrated))
}

func TestApplyConfigSecretsOmitKeepsWhenHostUnchanged(t *testing.T) {
	t.Setenv(safe.SecretEnvName, testOldKey)
	stored, err := SealBoundSecret("sk-live", "api.example.com")
	require.NoError(t, err)
	existing := map[string]interface{}{"api_key": stored, "base_url": "https://api.example.com/v1"}
	incoming := map[string]interface{}{"base_url": "https://api.example.com/v1/models"}
	require.NoError(t, ApplyConfigSecrets(passwordFields(), incoming, existing, []string{"base_url"}))
	require.Equal(t, stored, incoming["api_key"])
}

func TestApplyConfigSecretsEmptyClears(t *testing.T) {
	t.Setenv(safe.SecretEnvName, testOldKey)
	stored, err := SealBoundSecret("sk-live", "api.example.com")
	require.NoError(t, err)
	existing := map[string]interface{}{"api_key": stored, "base_url": "https://api.example.com"}
	incoming := map[string]interface{}{"api_key": "", "base_url": "https://api.example.com"}
	require.NoError(t, ApplyConfigSecrets(passwordFields(), incoming, existing, []string{"base_url"}))
	require.Equal(t, "", incoming["api_key"])
}

func TestApplyConfigSecretsRejectsCiphertextAndHostChangeWithoutSecret(t *testing.T) {
	t.Setenv(safe.SecretEnvName, testOldKey)
	stored, err := SealBoundSecret("sk-live", "api.example.com")
	require.NoError(t, err)
	existing := map[string]interface{}{"api_key": stored, "base_url": "https://api.example.com"}

	incoming := map[string]interface{}{"api_key": stored, "base_url": "https://api.example.com"}
	require.Error(t, ApplyConfigSecrets(passwordFields(), incoming, existing, []string{"base_url"}))

	incoming = map[string]interface{}{"base_url": "https://evil.example"}
	require.Error(t, ApplyConfigSecrets(passwordFields(), incoming, existing, []string{"base_url"}))
}

func TestApplyConfigSecretsEncryptsPlaintextAndFoldsCase(t *testing.T) {
	t.Setenv(safe.SecretEnvName, testOldKey)
	incoming := map[string]interface{}{"Api_Key": "sk-new", "base_url": "https://api.example.com"}
	require.NoError(t, ApplyConfigSecrets(passwordFields(), incoming, nil, []string{"base_url"}))
	_, has := incoming["Api_Key"]
	require.False(t, has)
	got := incoming["api_key"].(string)
	require.Equal(t, safe.VersionV2, safe.CipherVersion(got))
	plain, _, err := ResolveBoundSecret(got, "api.example.com")
	require.NoError(t, err)
	require.Equal(t, "sk-new", plain)
}

func TestStripConfigSecretsRemovesPasswordKeys(t *testing.T) {
	t.Setenv(safe.SecretEnvName, testOldKey)
	stored, err := SealBoundSecret("sk-live", "api.example.com")
	require.NoError(t, err)
	config := map[string]interface{}{"api_key": stored, "model_id": "gpt"}
	StripConfigSecrets(passwordFields(), config)
	_, has := config["api_key"]
	require.False(t, has)
	require.Equal(t, "gpt", config["model_id"])
}

func TestOpenConfigSecretsMigratesLegacy(t *testing.T) {
	t.Setenv(safe.SecretEnvName, testOldKey)
	legacy := safe.NewEncryptedString("sk-live", testOldKey).String()
	config := map[string]interface{}{"api_key": legacy, "base_url": "https://api.example.com/v1"}
	migrated, err := OpenConfigSecrets(passwordFields(), config, []string{"base_url"})
	require.NoError(t, err)
	require.Equal(t, "sk-live", config["api_key"])
	require.Equal(t, safe.VersionV2, safe.CipherVersion(migrated["api_key"]))
}

func TestConfigValueBlank(t *testing.T) {
	config := map[string]interface{}{"model_id": "gpt"}
	require.True(t, ConfigValueBlank(config, "api_key"))
	config["api_key"] = ""
	require.True(t, ConfigValueBlank(config, "api_key"))
	config["api_key"] = "x"
	require.False(t, ConfigValueBlank(config, "api_key"))
}

func TestDestinationHostIgnoresPath(t *testing.T) {
	require.Equal(t, "api.example.com", DestinationHost("https://api.example.com/v1"))
	require.Equal(t, "api.example.com", DestinationHost("https://API.Example.com/other"))
	require.Equal(t, "smtp.example.com", DestinationHost("smtp.example.com:587"))
}

func TestAcceptPointerSecretUpdate(t *testing.T) {
	t.Setenv(safe.SecretEnvName, testOldKey)
	stored, err := SealBoundSecret("smtp", "smtp.example.com")
	require.NoError(t, err)

	_, keep, err := AcceptPointerSecret(nil, stored, "smtp.example.com", "smtp.example.com")
	require.NoError(t, err)
	require.True(t, keep)

	empty := ""
	store, keep, err := AcceptPointerSecret(&empty, stored, "smtp.example.com", "smtp.example.com")
	require.NoError(t, err)
	require.False(t, keep)
	require.Equal(t, "", store)

	_, keep, err = AcceptPointerSecret(nil, stored, "smtp.example.com", "evil.example.com")
	require.Error(t, err)
	require.False(t, keep)

	next := "new"
	store, keep, err = AcceptPointerSecret(&next, stored, "smtp.example.com", "evil.example.com")
	require.NoError(t, err)
	require.False(t, keep)
	plain, _, err := ResolveBoundSecret(store, "evil.example.com")
	require.NoError(t, err)
	require.Equal(t, "new", plain)
}


func TestRedactSensitiveText(t *testing.T) {
	in := `fetch failed https://user:secret@api.example.com/v1?key=sk-live&api_key=abc Bearer tokendata {CRYPT}$2$abc`
	out := RedactSensitiveText(in)
	require.NotContains(t, out, "sk-live")
	require.NotContains(t, out, "secret@")
	require.NotContains(t, out, "tokendata")
	require.NotContains(t, out, "{CRYPT}$2$abc")
	require.Contains(t, out, "REDACTED")
}

func TestRedactSecretsClearsKnownAndCiphertext(t *testing.T) {
	t.Setenv(safe.SecretEnvName, testOldKey)
	sealed, err := SealBoundSecret("sk-live", "api.example.com")
	require.NoError(t, err)
	raw := map[string]interface{}{
		"name":    "demo",
		"api_key": sealed,
		"nested": map[string]interface{}{
			"password": "plain",
			"note":     "ok",
		},
	}
	out := RedactSecrets(raw).(map[string]interface{})
	require.Equal(t, "demo", out["name"])
	require.Equal(t, "", out["api_key"])
	nested := out["nested"].(map[string]interface{})
	require.Equal(t, "", nested["password"])
	require.Equal(t, "ok", nested["note"])
}
