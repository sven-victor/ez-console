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

// ChatPart is one ordered node of a user message.
// Type is text, image, audio, or skill. Path is server-only and is never stored.
type ChatPart struct {
	Type      string `json:"type"`
	Text      string `json:"text,omitempty" validate:"optional"`
	FileID    string `json:"file_id,omitempty" validate:"optional"`
	MIME      string `json:"mime,omitempty" validate:"optional"`
	Name      string `json:"name,omitempty" validate:"optional"`
	SkillType string `json:"skill_type,omitempty" validate:"optional"` // skill or domain
	ID        string `json:"id,omitempty" validate:"optional"`
	Path      string `json:"-"`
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
// Path is omitted.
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
		parts[i].Path = ""
	}
	return parts
}

// MetadataWithParts returns a copy of m with parts stored under "parts".
// Path is cleared so it is not persisted.
func MetadataWithParts(m model.AIChatMessageMetadata, parts []ChatPart) model.AIChatMessageMetadata {
	stored := make([]ChatPart, len(parts))
	for i, p := range parts {
		p.Path = ""
		stored[i] = p
	}
	out := make(model.AIChatMessageMetadata, len(m)+1)
	for k, v := range m {
		out[k] = v
	}
	out[chatPartsMetadataKey] = stored
	return out
}
