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
	"errors"
	"testing"
	"time"
)

type funcRetriever struct {
	name        string
	priority    int
	permissions []string
	match       func(Query) bool
	search      func(context.Context, Request) ([]Hit, error)
}

func (f funcRetriever) Name() string          { return f.name }
func (f funcRetriever) Priority() int         { return f.priority }
func (f funcRetriever) Permissions() []string { return f.permissions }
func (f funcRetriever) Match(q Query) bool {
	if f.match == nil {
		return true
	}
	return f.match(q)
}
func (f funcRetriever) Search(ctx context.Context, req Request) ([]Hit, error) {
	return f.search(ctx, req)
}

func allowAll(string) bool { return true }

func sampleHit(provider, id, title, url string, score float64) Hit {
	return Hit{
		ID:       id,
		Provider: provider,
		Type:     "item",
		Group:    provider,
		Title:    title,
		URL:      url,
		Score:    score,
	}
}

func TestExecuteSkipsUnmatchedRetriever(t *testing.T) {
	ResetForTest()
	called := false
	if err := Register(funcRetriever{
		name:  "skip.me",
		match: func(Query) bool { return false },
		search: func(context.Context, Request) ([]Hit, error) {
			called = true
			return []Hit{sampleHit("skip.me", "1", "X", "/x", 1)}, nil
		},
	}); err != nil {
		t.Fatal(err)
	}
	got := Execute(context.Background(), Request{Query: NewQuery("abc"), Limit: 32, HasPermission: allowAll})
	if called {
		t.Fatal("Search should not run when Match is false")
	}
	if len(got.Hits) != 0 {
		t.Fatalf("hits = %#v", got.Hits)
	}
}

func TestExecuteSkipsUnauthorizedRetriever(t *testing.T) {
	ResetForTest()
	if err := Register(funcRetriever{
		name:        "secret.items",
		priority:    90,
		permissions: []string{"secret:view"},
		search: func(context.Context, Request) ([]Hit, error) {
			return []Hit{sampleHit("secret.items", "1", "Secret", "/secret", 1)}, nil
		},
	}); err != nil {
		t.Fatal(err)
	}
	if err := Register(funcRetriever{
		name:     "public.items",
		priority: 10,
		search: func(context.Context, Request) ([]Hit, error) {
			return []Hit{sampleHit("public.items", "2", "Public", "/public", 1)}, nil
		},
	}); err != nil {
		t.Fatal(err)
	}
	got := Execute(context.Background(), Request{
		Query: NewQuery("abc"),
		Limit: 32,
		HasPermission: func(code string) bool {
			return code != "secret:view"
		},
	})
	if len(got.Hits) != 1 || got.Hits[0].Provider != "public.items" {
		t.Fatalf("hits = %#v", got.Hits)
	}
}

func TestExecuteRecordsRetrieverErrorAndKeepsOtherHits(t *testing.T) {
	ResetForTest()
	if err := Register(funcRetriever{
		name: "broken.items",
		search: func(context.Context, Request) ([]Hit, error) {
			return nil, errors.New("boom")
		},
	}); err != nil {
		t.Fatal(err)
	}
	if err := Register(funcRetriever{
		name: "ok.items",
		search: func(context.Context, Request) ([]Hit, error) {
			return []Hit{sampleHit("ok.items", "1", "Ok", "/ok", 1)}, nil
		},
	}); err != nil {
		t.Fatal(err)
	}
	got := Execute(context.Background(), Request{Query: NewQuery("abc"), Limit: 32, HasPermission: allowAll})
	if len(got.Hits) != 1 || got.Hits[0].ID != "1" {
		t.Fatalf("hits = %#v", got.Hits)
	}
	if len(got.Errors) != 1 || got.Errors[0].Provider != "broken.items" || got.Errors[0].Code != "error" {
		t.Fatalf("errors = %#v", got.Errors)
	}
}

func TestExecuteRecordsTimeout(t *testing.T) {
	ResetForTest()
	if err := Register(funcRetriever{
		name: "slow.items",
		search: func(ctx context.Context, req Request) ([]Hit, error) {
			select {
			case <-ctx.Done():
				return nil, ctx.Err()
			case <-time.After(2 * time.Second):
				return []Hit{sampleHit("slow.items", "1", "Slow", "/slow", 1)}, nil
			}
		},
	}); err != nil {
		t.Fatal(err)
	}
	got := Execute(context.Background(), Request{Query: NewQuery("abc"), Limit: 32, HasPermission: allowAll})
	if len(got.Hits) != 0 {
		t.Fatalf("hits = %#v", got.Hits)
	}
	if len(got.Errors) != 1 || got.Errors[0].Code != "timeout" {
		t.Fatalf("errors = %#v", got.Errors)
	}
}

func TestExecuteDropsInvalidURL(t *testing.T) {
	ResetForTest()
	if err := Register(funcRetriever{
		name: "bad.url",
		search: func(context.Context, Request) ([]Hit, error) {
			return []Hit{
				sampleHit("bad.url", "1", "Bad", "https://example.com", 1),
				sampleHit("bad.url", "2", "Good", "/good", 1),
			}, nil
		},
	}); err != nil {
		t.Fatal(err)
	}
	got := Execute(context.Background(), Request{Query: NewQuery("abc"), Limit: 32, HasPermission: allowAll})
	if len(got.Hits) != 1 || got.Hits[0].URL != "/good" {
		t.Fatalf("hits = %#v", got.Hits)
	}
}

func TestExecuteSortsByPriorityScoreAndTitle(t *testing.T) {
	ResetForTest()
	if err := Register(funcRetriever{
		name:     "low.items",
		priority: 10,
		search: func(context.Context, Request) ([]Hit, error) {
			return []Hit{sampleHit("low.items", "l", "Low", "/low", 9)}, nil
		},
	}); err != nil {
		t.Fatal(err)
	}
	if err := Register(funcRetriever{
		name:     "high.items",
		priority: 80,
		search: func(context.Context, Request) ([]Hit, error) {
			return []Hit{
				sampleHit("high.items", "b", "Beta", "/b", 0.5),
				sampleHit("high.items", "a", "Alpha", "/a", 0.5),
				sampleHit("high.items", "c", "Gamma", "/c", 0.9),
			}, nil
		},
	}); err != nil {
		t.Fatal(err)
	}
	got := Execute(context.Background(), Request{Query: NewQuery("abc"), Limit: 32, HasPermission: allowAll})
	if len(got.Hits) != 4 {
		t.Fatalf("hits = %#v", got.Hits)
	}
	want := []string{"c", "a", "b", "l"}
	for i, id := range want {
		if got.Hits[i].ID != id {
			t.Fatalf("order = %#v, want ids %v", got.Hits, want)
		}
	}
}

func TestExecuteCapsTotalHits(t *testing.T) {
	ResetForTest()
	if err := Register(funcRetriever{
		name: "many.items",
		search: func(context.Context, Request) ([]Hit, error) {
			return []Hit{
				sampleHit("many.items", "1", "A", "/1", 3),
				sampleHit("many.items", "2", "B", "/2", 2),
				sampleHit("many.items", "3", "C", "/3", 1),
			}, nil
		},
	}); err != nil {
		t.Fatal(err)
	}
	got := Execute(context.Background(), Request{Query: NewQuery("abc"), Limit: 2, HasPermission: allowAll})
	if len(got.Hits) != 2 {
		t.Fatalf("hits = %#v", got.Hits)
	}
}
