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
	"strings"
	"testing"

	aimodel "github.com/sven-victor/ez-agent/model"
	"github.com/sven-victor/ez-console/pkg/model"
)

func TestProviderCapabilities(t *testing.T) {
	openai := ProviderCapabilities(model.AIModelProviderOpenAI)
	if !openai.AudioIn || !openai.ImageIn {
		t.Fatal("openai")
	}
	gemini := ProviderCapabilities(model.AIModelProviderGemini)
	if !gemini.ImageIn || !gemini.AudioIn {
		t.Fatalf("gemini %+v", gemini)
	}
	anth := ProviderCapabilities(model.AIModelProviderAnthropic)
	if !anth.ImageIn || anth.AudioIn {
		t.Fatalf("%+v", anth)
	}
	unknown := ProviderCapabilities(model.AIModelProvider("unknown"))
	if unknown.ImageIn || unknown.AudioIn {
		t.Fatalf("%+v", unknown)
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
