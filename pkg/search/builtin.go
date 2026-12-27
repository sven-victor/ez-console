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
	"context"
	"fmt"
	"strings"
	"unicode/utf8"

	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/service"
)

var builtinService *service.Service

// RegisterBuiltins registers the framework retrievers. It must run after the service is created.
func RegisterBuiltins(svc *service.Service) error {
	if svc == nil {
		return fmt.Errorf("search service is required")
	}
	builtinService = svc
	for _, retriever := range []Retriever{
		userRetriever{},
		roleRetriever{},
		serviceAccountRetriever{},
		taskRetriever{},
	} {
		if err := Register(retriever); err != nil {
			return err
		}
	}
	return nil
}

func matchNonEmpty(query Query) bool {
	return utf8.RuneCountInString(query.Raw) >= 1
}

func scoreMatch(query Query, fields ...string) float64 {
	best := 0.0
	for _, field := range fields {
		value := strings.ToLower(strings.TrimSpace(field))
		if value == "" {
			continue
		}
		switch {
		case value == query.Normalized:
			if 1.0 > best {
				best = 1.0
			}
		case strings.HasPrefix(value, query.Normalized):
			if 0.9 > best {
				best = 0.9
			}
		case strings.Contains(value, query.Normalized):
			if 0.7 > best {
				best = 0.7
			}
		}
	}
	return best
}

func hasPermission(req Request, code string) bool {
	return req.HasPermission != nil && req.HasPermission(code)
}

func listOrgScope(ctx context.Context, req Request, globalPermission string) (*string, bool) {
	if middleware.HasGlobalRolePermission(ctx, globalPermission) {
		return nil, true
	}
	if req.OrganizationID != "" {
		orgID := req.OrganizationID
		return &orgID, true
	}
	return nil, false
}

func userHit(user model.User, canView bool) Hit {
	title := strings.TrimSpace(user.FullName)
	if title == "" {
		title = user.Username
	}
	url := "/authorization/users"
	if canView {
		url = "/authorization/users/" + user.ResourceID
	}
	return Hit{
		ID:       "user:" + user.ResourceID,
		Provider: "authorization.users",
		Type:     "user",
		Group:    "users",
		Title:    title,
		Subtitle: user.Username + " · " + user.Email,
		Tags:     []string{user.Status},
		Icon:     "user",
		URL:      url,
		Score:    0,
	}
}

func roleHit(role model.Role) Hit {
	return Hit{
		ID:       "role:" + role.ResourceID,
		Provider: "authorization.roles",
		Type:     "role",
		Group:    "roles",
		Title:    role.Name,
		Subtitle: role.Description,
		Tags:     []string{"role"},
		Icon:     "role",
		URL:      "/authorization/roles",
	}
}

func serviceAccountHit(account model.ServiceAccount, canView bool) Hit {
	url := "/authorization/service-accounts"
	if canView {
		url = "/authorization/service-accounts/" + account.ResourceID
	}
	return Hit{
		ID:       "service_account:" + account.ResourceID,
		Provider: "authorization.service_accounts",
		Type:     "service_account",
		Group:    "service_accounts",
		Title:    account.Name,
		Subtitle: account.Description,
		Tags:     []string{account.Status},
		Icon:     "service_account",
		URL:      url,
	}
}

func taskHit(task *model.Task) Hit {
	return Hit{
		ID:       "task:" + task.ResourceID,
		Provider: "task.tasks",
		Type:     "task",
		Group:    "tasks",
		Title:    string(task.Type),
		Subtitle: task.ResourceID,
		Tags:     []string{string(task.Status)},
		Icon:     "task",
		URL:      "/tasks/" + task.ResourceID,
	}
}

type userRetriever struct{}

func (userRetriever) Name() string          { return "authorization.users" }
func (userRetriever) Priority() int         { return 80 }
func (userRetriever) Permissions() []string { return []string{"authorization:user:list"} }
func (userRetriever) Match(query Query) bool {
	return matchNonEmpty(query)
}
func (userRetriever) Search(ctx context.Context, req Request) ([]Hit, error) {
	if builtinService == nil {
		return nil, fmt.Errorf("search service is not registered")
	}
	limit := req.Limit
	if limit <= 0 {
		limit = 8
	}
	users, _, err := builtinService.ListUsers(ctx, req.Query.Raw, "", 1, limit)
	if err != nil {
		return nil, err
	}
	canView := hasPermission(req, "authorization:user:view")
	hits := make([]Hit, 0, len(users))
	for _, user := range users {
		hit := userHit(user, canView)
		hit.Score = scoreMatch(req.Query, user.FullName, user.Username, user.Email)
		hits = append(hits, hit)
	}
	return hits, nil
}

type roleRetriever struct{}

func (roleRetriever) Name() string          { return "authorization.roles" }
func (roleRetriever) Priority() int         { return 70 }
func (roleRetriever) Permissions() []string { return []string{"authorization:role:view"} }
func (roleRetriever) Match(query Query) bool {
	return matchNonEmpty(query)
}
func (roleRetriever) Search(ctx context.Context, req Request) ([]Hit, error) {
	if builtinService == nil {
		return nil, fmt.Errorf("search service is not registered")
	}
	orgID, ok := listOrgScope(ctx, req, "authorization:role:view")
	if !ok {
		return []Hit{}, nil
	}
	limit := req.Limit
	if limit <= 0 {
		limit = 8
	}
	roles, _, err := builtinService.RoleService.ListRoles(ctx, 1, limit, req.Query.Raw, orgID)
	if err != nil {
		return nil, err
	}
	hits := make([]Hit, 0, len(roles))
	for _, role := range roles {
		hit := roleHit(role)
		hit.Score = scoreMatch(req.Query, role.Name, role.Description)
		hits = append(hits, hit)
	}
	return hits, nil
}

type serviceAccountRetriever struct{}

func (serviceAccountRetriever) Name() string { return "authorization.service_accounts" }
func (serviceAccountRetriever) Priority() int {
	return 60
}
func (serviceAccountRetriever) Permissions() []string {
	return []string{"authorization:service_account:list"}
}
func (serviceAccountRetriever) Match(query Query) bool {
	return matchNonEmpty(query)
}
func (serviceAccountRetriever) Search(ctx context.Context, req Request) ([]Hit, error) {
	if builtinService == nil {
		return nil, fmt.Errorf("search service is not registered")
	}
	orgID, ok := listOrgScope(ctx, req, "authorization:service_account:list")
	if !ok {
		return []Hit{}, nil
	}
	limit := req.Limit
	if limit <= 0 {
		limit = 8
	}
	accounts, _, err := builtinService.GetServiceAccountList(ctx, 1, limit, req.Query.Raw, orgID)
	if err != nil {
		return nil, err
	}
	canView := hasPermission(req, "authorization:service_account:view")
	hits := make([]Hit, 0, len(accounts))
	for _, account := range accounts {
		hit := serviceAccountHit(account, canView)
		hit.Score = scoreMatch(req.Query, account.Name, account.Description)
		hits = append(hits, hit)
	}
	return hits, nil
}

type taskRetriever struct{}

func (taskRetriever) Name() string          { return "task.tasks" }
func (taskRetriever) Priority() int         { return 50 }
func (taskRetriever) Permissions() []string { return nil }
func (taskRetriever) Match(query Query) bool {
	return matchNonEmpty(query)
}
func (taskRetriever) Search(ctx context.Context, req Request) ([]Hit, error) {
	if builtinService == nil {
		return nil, fmt.Errorf("search service is not registered")
	}
	limit := req.Limit
	if limit <= 0 {
		limit = 8
	}
	tasks, _, err := builtinService.ListTasks(ctx, 1, limit, req.Query.Raw, "")
	if err != nil {
		return nil, err
	}
	hits := make([]Hit, 0, len(tasks))
	for _, task := range tasks {
		if task == nil {
			continue
		}
		hit := taskHit(task)
		hit.Score = scoreMatch(req.Query, string(task.Type), task.ResourceID)
		hits = append(hits, hit)
	}
	return hits, nil
}
