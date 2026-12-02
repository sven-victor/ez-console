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

package ai

import (
	"context"
	"os"
	"strings"
	"testing"

	aimodel "github.com/sven-victor/ez-agent/model"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-utils/safe"
)

func TestCapsFromConfigUsesProviderCaps(t *testing.T) {
	ctx := context.Background()
	key := safe.NewEncryptedString("sk-test", os.Getenv(safe.SecretEnvName)).String()

	openaiPlain, err := newOpenAIClientFromConfig(map[string]interface{}{
		"api_key":  key,
		"model_id": "gpt-4o",
	})
	if err != nil {
		t.Fatal(err)
	}
	if openaiPlain.Caps().AudioIn {
		t.Fatal("gpt-4o Caps must disable AudioIn")
	}
	if !openaiPlain.Caps().ImageIn {
		t.Fatal("gpt-4o Caps keeps ImageIn")
	}

	openaiAudio, err := newOpenAIClientFromConfig(map[string]interface{}{
		"api_key":  key,
		"model_id": "gpt-4o-audio-preview",
	})
	if err != nil {
		t.Fatal(err)
	}
	if !openaiAudio.Caps().AudioIn {
		t.Fatal("audio model id Caps keeps AudioIn")
	}

	anth, err := newAnthropicClientFromConfig(map[string]interface{}{
		"api_key":  key,
		"model_id": "claude-3-5-sonnet-latest",
	})
	if err != nil {
		t.Fatal(err)
	}
	if !anth.Caps().ImageIn || anth.Caps().AudioIn {
		t.Fatalf("anthropic Caps: %+v", anth.Caps())
	}

	got := CapsFromConfig(ctx, "org", model.AIModelProviderOpenAI, model.AIModelConfig{
		"api_key":  key,
		"model_id": "gpt-4o",
	})
	if got.AudioIn || !got.ImageIn {
		t.Fatalf("CapsFromConfig gpt-4o: %+v", got)
	}

	// API responses clear api_key before CapsFromConfig; caps must still resolve.
	noKey := CapsFromConfig(ctx, "org", model.AIModelProviderOpenAI, model.AIModelConfig{
		"api_key":  "",
		"model_id": "deepseek-v4-flash",
		"base_url": "https://api.deepseek.com",
	})
	if !noKey.ImageIn || noKey.AudioIn || !noKey.DocumentIn {
		t.Fatalf("CapsFromConfig without api_key: %+v", noKey)
	}

	unknown := CapsFromConfig(ctx, "org", model.AIModelProvider("unknown"), nil)
	if unknown.ImageIn || unknown.AudioIn {
		t.Fatalf("unknown provider: %+v", unknown)
	}
}

func TestMediaAllowedRejectsAnthropicAudio(t *testing.T) {
	err := MediaAllowed(aimodel.Capabilities{TextIn: true, ImageIn: true}, []ChatPart{{Type: "audio"}})
	if err == nil {
		t.Fatal("expected error")
	}
	if !strings.Contains(strings.ToLower(err.Error()), "audio") {
		t.Fatal(err)
	}
	if err := MediaAllowed(aimodel.Capabilities{ImageIn: true}, []ChatPart{{Type: "image"}}); err != nil {
		t.Fatal(err)
	}
	if err := MediaAllowed(aimodel.Capabilities{AudioIn: true}, []ChatPart{{Type: "image"}}); err == nil {
		t.Fatal("expected image error")
	}
}

func TestMediaCapabilities(t *testing.T) {
	got := MediaCapabilities(aimodel.Capabilities{ImageIn: true, AudioIn: false, DocumentIn: true, Tools: true})
	if !got.ImageIn || got.AudioIn || !got.DocumentIn {
		t.Fatalf("%+v", got)
	}
}

func TestMediaAllowedAllowsFileWithoutDocumentIn(t *testing.T) {
	if err := MediaAllowed(aimodel.Capabilities{TextIn: true}, []ChatPart{{Type: "file"}}); err != nil {
		t.Fatalf("file parts must not be rejected by MediaAllowed: %v", err)
	}
}
