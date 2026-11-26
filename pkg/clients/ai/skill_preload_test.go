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
}
