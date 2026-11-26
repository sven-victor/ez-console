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
	"fmt"
	"strings"
)

// PreloadExplicitSkills loads SKILL.md for each explicitly selected skill id and
// returns one system-prompt block. The block is not a chat row. LoadContent marks
// each skill loaded so its tools are visible on the first ListTools call.
// An empty id list returns an empty string and does not mark any skill loaded.
func PreloadExplicitSkills(ctx context.Context, loader *SkillLoader, skillIDs []string) (string, error) {
	if len(skillIDs) == 0 {
		return "", nil
	}
	var b strings.Builder
	for _, id := range skillIDs {
		body, err := loader.LoadContent(ctx, id, "SKILL.md")
		if err != nil {
			return "", err
		}
		if b.Len() > 0 {
			b.WriteByte('\n')
		}
		name := explicitSkillName(loader, id)
		fmt.Fprintf(&b, "<skill id=%q name=%q>\n%s", id, name, body)
		if !strings.HasSuffix(body, "\n") {
			b.WriteByte('\n')
		}
		b.WriteString("</skill>")
	}
	return b.String(), nil
}

func explicitSkillName(loader *SkillLoader, id string) string {
	if loader == nil {
		return ""
	}
	for _, sk := range loader.skills {
		if sk != nil && sk.ResourceID == id {
			return sk.Name
		}
	}
	return ""
}
