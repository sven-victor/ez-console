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
	"strings"
	"testing"

	"github.com/sven-victor/ez-console/pkg/model"
)

func TestPreloadExplicitSkills(t *testing.T) {
	const skillID = "skill-billing"
	loader := NewSkillLoader([]*model.Skill{{
		Base: model.Base{ResourceID: skillID},
		Name: "billing",
	}}, nil, func(ctx context.Context, id, path string) (string, error) {
		if path != "SKILL.md" {
			t.Fatalf("LoadContent path = %q, want SKILL.md", path)
		}
		if id != skillID {
			t.Fatalf("LoadContent skillID = %q, want %s", id, skillID)
		}
		return "# Billing\n", nil
	})

	block, err := PreloadExplicitSkills(context.Background(), loader, []string{skillID})
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(block, "# Billing") {
		t.Fatalf("block %q does not contain skill body", block)
	}
	if !strings.Contains(block, `<skill id="skill-billing" name="billing">`) {
		t.Fatalf("block %q missing skill wrapper", block)
	}
	if _, ok := loader.loadedSkillIDSet()[skillID]; !ok {
		t.Fatalf("skill %s was not marked loaded", skillID)
	}

	emptyLoader := NewSkillLoader([]*model.Skill{{
		Base: model.Base{ResourceID: skillID},
		Name: "billing",
	}}, nil, func(ctx context.Context, id, path string) (string, error) {
		t.Fatal("LoadContent should not be called for an empty id list")
		return "", nil
	})
	got, err := PreloadExplicitSkills(context.Background(), emptyLoader, nil)
	if err != nil {
		t.Fatal(err)
	}
	if got != "" {
		t.Fatalf("empty id list returned %q, want empty string", got)
	}
	if len(emptyLoader.loadedSkillIDSet()) != 0 {
		t.Fatalf("empty id list marked skills loaded: %v", emptyLoader.loadedSkillIDSet())
	}

	const secondID = "skill-shipping"
	readErr := errors.New("missing skill file")
	var onLoaded []string
	reads := map[string]int{}
	partialLoader := NewSkillLoader([]*model.Skill{
		{Base: model.Base{ResourceID: skillID}, Name: "billing"},
		{Base: model.Base{ResourceID: secondID}, Name: "shipping"},
	}, nil, func(ctx context.Context, id, path string) (string, error) {
		if path != "SKILL.md" {
			t.Fatalf("LoadContent path = %q, want SKILL.md", path)
		}
		reads[id]++
		switch id {
		case skillID:
			return "# Billing\n", nil
		case secondID:
			if reads[id] == 1 {
				return "# Shipping\n", nil
			}
			return "", readErr
		default:
			t.Fatalf("LoadContent skillID = %q", id)
			return "", nil
		}
	})
	partialLoader.OnContentLoaded = func(ctx context.Context, id string) {
		onLoaded = append(onLoaded, id)
	}
	if _, err := PreloadExplicitSkills(context.Background(), partialLoader, []string{skillID, secondID}); err == nil {
		t.Fatal("expected error when a later explicit skill fails to load")
	}
	if _, ok := partialLoader.loadedSkillIDSet()[skillID]; ok {
		t.Fatalf("skill %s was marked loaded after a failed preload", skillID)
	}
	if len(onLoaded) != 0 {
		t.Fatalf("OnContentLoaded was called: %v", onLoaded)
	}
	if partialLoader.OnContentLoaded == nil {
		t.Fatal("OnContentLoaded was left nil after a failed preload")
	}
}

func TestPreloadExplicitSkillsRejectsUnavailableSkill(t *testing.T) {
	loader := NewSkillLoader([]*model.Skill{{
		Base: model.Base{ResourceID: "known"},
		Name: "known",
	}}, nil, func(ctx context.Context, id, path string) (string, error) {
		t.Fatal("LoadContent must not run when an id is unavailable")
		return "", nil
	})
	_, err := PreloadExplicitSkills(context.Background(), loader, []string{"known", "other-org-skill"})
	if !errors.Is(err, ErrSkillNotAvailable) {
		t.Fatalf("err = %v, want ErrSkillNotAvailable", err)
	}
	if _, ok := loader.loadedSkillIDSet()["known"]; ok {
		t.Fatal("no skill may be marked loaded after a failed preload")
	}
}
