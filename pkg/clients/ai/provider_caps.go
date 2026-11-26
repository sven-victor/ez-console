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
	"fmt"

	aimodel "github.com/sven-victor/ez-agent/model"
	"github.com/sven-victor/ez-console/pkg/model"
)

// ProviderCapabilities returns provider-level input defaults.
// OpenAI and Gemini accept image and audio. Anthropic accepts image only.
// An unknown provider accepts neither.
func ProviderCapabilities(provider model.AIModelProvider) aimodel.Capabilities {
	switch provider {
	case model.AIModelProviderOpenAI, model.AIModelProviderGemini:
		return aimodel.Capabilities{TextIn: true, ImageIn: true, AudioIn: true}
	case model.AIModelProviderAnthropic:
		return aimodel.Capabilities{TextIn: true, ImageIn: true}
	default:
		return aimodel.Capabilities{}
	}
}

// MediaAllowed reports whether every image or audio part is allowed by caps.
func MediaAllowed(caps aimodel.Capabilities, parts []ChatPart) error {
	for _, part := range parts {
		switch part.Type {
		case "image":
			if !caps.ImageIn {
				return fmt.Errorf("provider does not support image input")
			}
		case "audio":
			if !caps.AudioIn {
				return fmt.Errorf("provider does not support audio input")
			}
		}
	}
	return nil
}
