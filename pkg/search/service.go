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
	"sort"
	"strings"
	"sync"
	"time"

	"github.com/go-kit/log/level"
	"github.com/sven-victor/ez-utils/log"
)

const (
	retrieverTimeout = 800 * time.Millisecond
	requestTimeout   = 1500 * time.Millisecond
	perRetrieverCap  = 8
	defaultTotalCap  = 32
	maxTotalCap      = 32
)

type retrieverOutcome struct {
	priority int
	hits     []Hit
	err      *Error
}

// Execute runs matched retrievers concurrently and returns merged hits.
func Execute(ctx context.Context, req Request) Result {
	limit := normalizeLimit(req.Limit)
	req.Limit = perRetrieverCap
	if limit < perRetrieverCap {
		req.Limit = limit
	}

	ctx, cancel := context.WithTimeout(ctx, requestTimeout)
	defer cancel()

	var wg sync.WaitGroup
	outcomes := make(chan retrieverOutcome, len(Registered()))
	for _, retriever := range Registered() {
		if retriever == nil || !retriever.Match(req.Query) {
			continue
		}
		if !allowed(retriever, req) {
			continue
		}
		wg.Add(1)
		go func(r Retriever) {
			defer wg.Done()
			outcomes <- runRetriever(ctx, r, req)
		}(retriever)
	}

	go func() {
		wg.Wait()
		close(outcomes)
	}()

	result := Result{Hits: []Hit{}, Errors: []Error{}}
	type rankedHit struct {
		priority int
		hit      Hit
	}
	var ranked []rankedHit
	for outcome := range outcomes {
		if outcome.err != nil {
			result.Errors = append(result.Errors, *outcome.err)
		}
		for _, hit := range outcome.hits {
			ranked = append(ranked, rankedHit{priority: outcome.priority, hit: hit})
		}
	}

	sort.SliceStable(ranked, func(i, j int) bool {
		if ranked[i].priority != ranked[j].priority {
			return ranked[i].priority > ranked[j].priority
		}
		if ranked[i].hit.Score != ranked[j].hit.Score {
			return ranked[i].hit.Score > ranked[j].hit.Score
		}
		return ranked[i].hit.Title < ranked[j].hit.Title
	})

	for _, item := range ranked {
		if len(result.Hits) >= limit {
			break
		}
		result.Hits = append(result.Hits, item.hit)
	}
	return result
}

func runRetriever(ctx context.Context, r Retriever, req Request) (outcome retrieverOutcome) {
	outcome.priority = r.Priority()
	defer func() {
		if recovered := recover(); recovered != nil {
			outcome.hits = nil
			outcome.err = &Error{Provider: r.Name(), Code: "error", Message: "Retriever failed"}
		}
	}()

	rctx, cancel := context.WithTimeout(ctx, retrieverTimeout)
	defer cancel()

	type searchResult struct {
		hits []Hit
		err  error
	}
	done := make(chan searchResult, 1)
	go func() {
		defer func() {
			if recovered := recover(); recovered != nil {
				done <- searchResult{err: errPanic}
			}
		}()
		hits, err := r.Search(rctx, req)
		done <- searchResult{hits: hits, err: err}
	}()

	select {
	case <-rctx.Done():
		outcome.err = timeoutOrCancel(r.Name(), rctx.Err())
		return outcome
	case got := <-done:
		if rctx.Err() != nil && got.err != nil {
			outcome.err = timeoutOrCancel(r.Name(), rctx.Err())
			return outcome
		}
		if got.err != nil {
			outcome.err = &Error{Provider: r.Name(), Code: "error", Message: "Retriever failed"}
			return outcome
		}
		outcome.hits = sanitizeHits(ctx, r.Name(), got.hits, req.Limit)
		return outcome
	}
}

var errPanic = errString("retriever panic")

type errString string

func (e errString) Error() string { return string(e) }

func timeoutOrCancel(provider string, err error) *Error {
	if err == context.DeadlineExceeded {
		return &Error{Provider: provider, Code: "timeout", Message: "Retriever timed out"}
	}
	return &Error{Provider: provider, Code: "error", Message: "Retriever failed"}
}

func allowed(r Retriever, req Request) bool {
	perms := r.Permissions()
	if len(perms) == 0 {
		return true
	}
	if req.HasPermission == nil {
		return false
	}
	for _, code := range perms {
		if req.HasPermission(code) {
			return true
		}
	}
	return false
}

func sanitizeHits(ctx context.Context, provider string, hits []Hit, limit int) []Hit {
	out := make([]Hit, 0, len(hits))
	for _, hit := range hits {
		if hit.Provider == "" {
			hit.Provider = provider
		}
		if !validHit(hit) {
			level.Warn(log.GetContextLogger(ctx)).Log("msg", "Dropping invalid search hit", "provider", provider, "id", hit.ID, "url", hit.URL)
			continue
		}
		out = append(out, hit)
		if limit > 0 && len(out) >= limit {
			break
		}
	}
	return out
}

func validHit(hit Hit) bool {
	if hit.ID == "" || hit.Provider == "" || hit.Type == "" || hit.Group == "" || hit.Title == "" {
		return false
	}
	return strings.HasPrefix(hit.URL, "/")
}

func normalizeLimit(limit int) int {
	if limit <= 0 {
		return defaultTotalCap
	}
	if limit > maxTotalCap {
		return maxTotalCap
	}
	return limit
}
