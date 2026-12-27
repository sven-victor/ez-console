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

package search

import (
	"testing"

	"github.com/sven-victor/ez-console/pkg/model"
)

func TestUserHitUsesFullNameAndDetailURL(t *testing.T) {
	hit := userHit(model.User{
		Base:     model.Base{ResourceID: "550e8400-e29b-41d4-a716-446655440000"},
		Username: "zhangsan",
		Email:    "zhangsan@example.com",
		FullName: "张三",
		Status:   model.UserStatusActive,
	}, true)
	if hit.Title != "张三" || hit.URL != "/authorization/users/550e8400-e29b-41d4-a716-446655440000" {
		t.Fatalf("hit = %#v", hit)
	}
	if len(hit.Tags) != 1 || hit.Tags[0] != "active" {
		t.Fatalf("tags = %#v", hit.Tags)
	}
	if hit.Subtitle != "zhangsan · zhangsan@example.com" {
		t.Fatalf("subtitle = %q", hit.Subtitle)
	}
}

func TestUserHitFallsBackToUsernameAndListURL(t *testing.T) {
	hit := userHit(model.User{
		Base:     model.Base{ResourceID: "550e8400-e29b-41d4-a716-446655440000"},
		Username: "zhangsan",
		Email:    "zhangsan@example.com",
		Status:   model.UserStatusDisabled,
	}, false)
	if hit.Title != "zhangsan" || hit.URL != "/authorization/users" {
		t.Fatalf("hit = %#v", hit)
	}
}

func TestRoleHitUsesNameAndListURL(t *testing.T) {
	hit := roleHit(model.Role{
		Base:        model.Base{ResourceID: "550e8400-e29b-41d4-a716-446655440001"},
		Name:        "auditor",
		Description: "Read-only auditor",
	})
	if hit.Title != "auditor" || hit.URL != "/authorization/roles" {
		t.Fatalf("hit = %#v", hit)
	}
	if hit.Subtitle != "Read-only auditor" {
		t.Fatalf("subtitle = %q", hit.Subtitle)
	}
	if len(hit.Tags) != 1 || hit.Tags[0] != "role" {
		t.Fatalf("tags = %#v", hit.Tags)
	}
}

func TestServiceAccountHitUsesStoredStatus(t *testing.T) {
	hit := serviceAccountHit(model.ServiceAccount{
		Base:        model.Base{ResourceID: "550e8400-e29b-41d4-a716-446655440002"},
		Name:        "ci-bot",
		Description: "CI pipeline",
		Status:      model.ServiceAccountStatusDisabled,
	}, true)
	if hit.Title != "ci-bot" || hit.URL != "/authorization/service-accounts/550e8400-e29b-41d4-a716-446655440002" {
		t.Fatalf("hit = %#v", hit)
	}
	if len(hit.Tags) != 1 || hit.Tags[0] != "disabled" {
		t.Fatalf("tags = %#v", hit.Tags)
	}
}

func TestTaskHitUsesTypeAndDetailURL(t *testing.T) {
	hit := taskHit(&model.Task{
		Base:   model.Base{ResourceID: "550e8400-e29b-41d4-a716-446655440003"},
		Type:   "user.export",
		Status: model.TaskStatusRunning,
	})
	if hit.Title != "user.export" || hit.URL != "/tasks/550e8400-e29b-41d4-a716-446655440003" {
		t.Fatalf("hit = %#v", hit)
	}
	if hit.Subtitle != "550e8400-e29b-41d4-a716-446655440003" {
		t.Fatalf("subtitle = %q", hit.Subtitle)
	}
	if len(hit.Tags) != 1 || hit.Tags[0] != "running" {
		t.Fatalf("tags = %#v", hit.Tags)
	}
}

func TestBuiltinMatchRequiresNonEmptyQuery(t *testing.T) {
	r := userRetriever{}
	if r.Match(NewQuery("   ")) {
		t.Fatal("expected empty query not to match")
	}
	if !r.Match(NewQuery("a")) {
		t.Fatal("expected single-character query to match")
	}
}
