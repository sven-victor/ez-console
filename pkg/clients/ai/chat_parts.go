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
	"encoding/json"
	"strings"

	"github.com/sven-victor/ez-console/pkg/model"
)

const chatPartsMetadataKey = "parts"

const (
	// MaxChatImages is the most image parts one user message may carry.
	MaxChatImages = 4
	// MaxChatAudio is the most audio parts one user message may carry.
	MaxChatAudio = 1
	// MaxChatFiles is the most text/code file parts one user message may carry.
	MaxChatFiles = 4
	// MaxChatFileBytes is the largest text/code file accepted for chat parts.
	MaxChatFileBytes = 256 * 1024
	// MaxChatMediaBytes is the largest media payload sent to a provider per part.
	MaxChatMediaBytes = chatMediaMaxBytes
)

// ChatPart is one ordered node of a user message.
// Type is text, image, audio, file, or skill. Bytes is server-only: it carries the
// media payload read from upload storage and is never stored or serialized.
type ChatPart struct {
	Type      string `json:"type"`
	Text      string `json:"text,omitempty" validate:"optional"`
	FileID    string `json:"file_id,omitempty" validate:"optional"`
	MIME      string `json:"mime,omitempty" validate:"optional"`
	Name      string `json:"name,omitempty" validate:"optional"`
	SkillType string `json:"skill_type,omitempty" validate:"optional"` // skill or domain
	ID        string `json:"id,omitempty" validate:"optional"`
	Bytes     []byte `json:"-"`
}

// DeriveContent concatenates text parts and skill display names in order.
// Image and audio parts contribute nothing.
func DeriveContent(parts []ChatPart) string {
	var b strings.Builder
	for _, p := range parts {
		switch p.Type {
		case "text":
			b.WriteString(p.Text)
		case "skill":
			b.WriteString(p.Name)
		}
	}
	return b.String()
}

// PartsFromMetadata reads parts stored under "parts".
// Values may be a typed slice or the map form produced by JSON scan.
// Bytes is omitted.
func PartsFromMetadata(m model.AIChatMessageMetadata) []ChatPart {
	if len(m) == 0 {
		return nil
	}
	raw, ok := m[chatPartsMetadataKey]
	if !ok || raw == nil {
		return nil
	}
	var parts []ChatPart
	switch v := raw.(type) {
	case []ChatPart:
		parts = append([]ChatPart(nil), v...)
	default:
		encoded, err := json.Marshal(raw)
		if err != nil {
			return nil
		}
		if err := json.Unmarshal(encoded, &parts); err != nil {
			return nil
		}
	}
	for i := range parts {
		parts[i].Bytes = nil
	}
	return parts
}

// MetadataWithParts returns a copy of m with parts stored under "parts".
// Bytes are cleared so they are not persisted.
func MetadataWithParts(m model.AIChatMessageMetadata, parts []ChatPart) model.AIChatMessageMetadata {
	stored := make([]ChatPart, len(parts))
	for i, p := range parts {
		p.Bytes = nil
		stored[i] = p
	}
	out := make(model.AIChatMessageMetadata, len(m)+1)
	for k, v := range m {
		out[k] = v
	}
	out[chatPartsMetadataKey] = stored
	return out
}

// MediaUnavailableText is the placeholder used when an image or audio part has no readable file.
func MediaUnavailableText(partType string) string {
	switch partType {
	case "audio":
		return "[audio unavailable]"
	case "file":
		return "[file unavailable]"
	default:
		return "[image unavailable]"
	}
}
