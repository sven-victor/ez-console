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
	"strings"
)

// Query is a trimmed search string plus a lowercase form for matching.
type Query struct {
	Raw        string
	Normalized string
}

// NewQuery trims raw and builds a normalized lowercase copy.
func NewQuery(raw string) Query {
	trimmed := strings.TrimSpace(raw)
	return Query{Raw: trimmed, Normalized: strings.ToLower(trimmed)}
}

// Hit is one command-palette result returned by a retriever.
type Hit struct {
	ID       string   `json:"id"`
	Provider string   `json:"provider"`
	Type     string   `json:"type"`
	Group    string   `json:"group"`
	Title    string   `json:"title"`
	Subtitle string   `json:"subtitle,omitempty"`
	Tags     []string `json:"tags,omitempty"`
	Icon     string   `json:"icon,omitempty"`
	URL      string   `json:"url"`
	Score    float64  `json:"score,omitempty"`
}

// Error records a retriever failure without failing the whole search.
type Error struct {
	Provider string `json:"provider"`
	Code     string `json:"code"`
	Message  string `json:"message"`
}

// Result is the aggregated search payload.
type Result struct {
	Hits   []Hit   `json:"hits"`
	Errors []Error `json:"errors"`
}

// Request is the per-search context passed to retrievers.
type Request struct {
	Query          Query
	Limit          int
	Language       string
	UserID         string
	OrganizationID string
	HasPermission  func(code string) bool
}

// Retriever searches one source of command-palette hits.
type Retriever interface {
	Name() string
	Priority() int
	Permissions() []string
	Match(query Query) bool
	Search(ctx context.Context, req Request) ([]Hit, error)
}
