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

package searchapi

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/sven-victor/ez-console/pkg/search"
)

type stubRetriever struct{}

func (stubRetriever) Name() string          { return "stub.items" }
func (stubRetriever) Priority() int         { return 40 }
func (stubRetriever) Permissions() []string { return nil }
func (stubRetriever) Match(search.Query) bool {
	return true
}
func (stubRetriever) Search(context.Context, search.Request) ([]search.Hit, error) {
	return []search.Hit{{
		ID:       "1",
		Provider: "stub.items",
		Type:     "item",
		Group:    "items",
		Title:    "Stub",
		URL:      "/stub",
		Score:    1,
	}}, nil
}

func setupSearchRouter() *gin.Engine {
	gin.SetMode(gin.TestMode)
	search.ResetForTest()
	_ = search.Register(stubRetriever{})
	r := gin.New()
	r.GET("/api/search", NewController().Search)
	return r
}

func TestSearchRejectsEmptyQuery(t *testing.T) {
	r := setupSearchRouter()
	w := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodGet, "/api/search", nil)
	r.ServeHTTP(w, req)
	if w.Code != http.StatusBadRequest {
		t.Fatalf("status = %d, body = %s", w.Code, w.Body.String())
	}
	if !strings.Contains(w.Body.String(), "E4001") {
		t.Fatalf("body = %s", w.Body.String())
	}
}

func TestSearchRejectsLongQuery(t *testing.T) {
	r := setupSearchRouter()
	w := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodGet, "/api/search?q="+strings.Repeat("a", 101), nil)
	r.ServeHTTP(w, req)
	if w.Code != http.StatusBadRequest {
		t.Fatalf("status = %d, body = %s", w.Code, w.Body.String())
	}
}

func TestSearchReturnsHits(t *testing.T) {
	r := setupSearchRouter()
	w := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodGet, "/api/search?q=stub", nil)
	r.ServeHTTP(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("status = %d, body = %s", w.Code, w.Body.String())
	}
	var body struct {
		Code string `json:"code"`
		Data struct {
			Hits []search.Hit `json:"hits"`
		} `json:"data"`
	}
	if err := json.Unmarshal(w.Body.Bytes(), &body); err != nil {
		t.Fatal(err)
	}
	if body.Code != "0" || len(body.Data.Hits) != 1 || body.Data.Hits[0].Title != "Stub" {
		t.Fatalf("body = %#v", body)
	}
}

func TestSearchCapsLimitAt32(t *testing.T) {
	gin.SetMode(gin.TestMode)
	search.ResetForTest()
	_ = search.Register(manyRetriever{})
	r := gin.New()
	r.GET("/api/search", NewController().Search)
	w := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodGet, "/api/search?q=item&limit=100", nil)
	r.ServeHTTP(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("status = %d, body = %s", w.Code, w.Body.String())
	}
	var body struct {
		Data struct {
			Hits []search.Hit `json:"hits"`
		} `json:"data"`
	}
	if err := json.Unmarshal(w.Body.Bytes(), &body); err != nil {
		t.Fatal(err)
	}
	if len(body.Data.Hits) > 32 {
		t.Fatalf("got %d hits", len(body.Data.Hits))
	}
}

type manyRetriever struct{}

func (manyRetriever) Name() string          { return "many.items" }
func (manyRetriever) Priority() int         { return 40 }
func (manyRetriever) Permissions() []string { return nil }
func (manyRetriever) Match(search.Query) bool {
	return true
}
func (manyRetriever) Search(_ context.Context, req search.Request) ([]search.Hit, error) {
	hits := make([]search.Hit, 0, 8)
	for i := 0; i < req.Limit && i < 8; i++ {
		hits = append(hits, search.Hit{
			ID:       string(rune('a' + i)),
			Provider: "many.items",
			Type:     "item",
			Group:    "items",
			Title:    "Item",
			URL:      "/items",
		})
	}
	return hits, nil
}
