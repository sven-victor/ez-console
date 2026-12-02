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
	"errors"
	"fmt"
	"strings"
)

// ErrSkillNotAvailable is returned when an explicit skill id is not in the
// loader's enabled, organization-scoped skill set (unknown, disabled, or foreign).
var ErrSkillNotAvailable = errors.New("skill is not available")

// PreloadExplicitSkills loads SKILL.md for each explicitly selected skill id and
// returns one system-prompt block. The block is not a chat row. Every body is
// read before any skill is marked loaded. LoadContent then marks each skill
// loaded so its tools are visible on the first ListTools call. The activation
// callback stays disabled until every LoadContent succeeds; a later failure
// restores the previous loaded set and does not run the callback.
// An empty id list returns an empty string and does not mark any skill loaded.
func PreloadExplicitSkills(ctx context.Context, loader *SkillLoader, skillIDs []string) (string, error) {
	if len(skillIDs) == 0 {
		return "", nil
	}
	if loader == nil {
		return "", fmt.Errorf("skill loader is not configured")
	}
	if loader.loadContent == nil {
		return "", fmt.Errorf("skill content loader is not configured")
	}
	for _, id := range skillIDs {
		if !loader.hasSkill(id) {
			return "", fmt.Errorf("%w: %s", ErrSkillNotAvailable, id)
		}
	}
	bodies := make([]string, len(skillIDs))
	for i, id := range skillIDs {
		body, err := loader.loadContent(ctx, id, "SKILL.md")
		if err != nil {
			return "", err
		}
		bodies[i] = body
	}

	loader.mu.Lock()
	snapshot := append([]string(nil), loader.loadedSkills...)
	onLoaded := loader.OnContentLoaded
	loader.OnContentLoaded = nil
	loader.mu.Unlock()

	var loadErr error
	defer func() {
		loader.mu.Lock()
		if loadErr != nil {
			loader.loadedSkills = append([]string(nil), snapshot...)
		}
		loader.OnContentLoaded = onLoaded
		loader.mu.Unlock()
	}()

	for _, id := range skillIDs {
		if _, err := loader.LoadContent(ctx, id, "SKILL.md"); err != nil {
			loadErr = err
			return "", err
		}
	}

	loader.mu.Lock()
	loader.OnContentLoaded = onLoaded
	loader.mu.Unlock()

	if onLoaded != nil {
		already := make(map[string]struct{}, len(snapshot))
		for _, id := range snapshot {
			already[id] = struct{}{}
		}
		for _, id := range skillIDs {
			if _, ok := already[id]; ok {
				continue
			}
			already[id] = struct{}{}
			onLoaded(ctx, id)
		}
	}
	var b strings.Builder
	for i, id := range skillIDs {
		body := bodies[i]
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

// hasSkill reports whether id is one of the skills this loader was built with.
func (s *SkillLoader) hasSkill(id string) bool {
	for _, sk := range s.skills {
		if sk != nil && sk.ResourceID == id {
			return true
		}
	}
	return false
}
