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
	"testing"
)

type stubRetriever struct {
	name string
}

func (s stubRetriever) Name() string          { return s.name }
func (s stubRetriever) Priority() int         { return 40 }
func (s stubRetriever) Permissions() []string { return nil }
func (s stubRetriever) Match(Query) bool      { return true }
func (s stubRetriever) Search(context.Context, Request) ([]Hit, error) {
	return nil, nil
}

func TestRegisterRejectsDuplicateName(t *testing.T) {
	ResetForTest()
	if err := Register(stubRetriever{name: "logs.entries"}); err != nil {
		t.Fatalf("first Register() error = %v", err)
	}
	if err := Register(stubRetriever{name: "logs.entries"}); err == nil {
		t.Fatal("expected duplicate register to fail")
	}
}

func TestRegisterRejectsEmptyName(t *testing.T) {
	ResetForTest()
	if err := Register(stubRetriever{name: ""}); err == nil {
		t.Fatal("expected empty name to fail")
	}
}

func TestRegisteredReturnsCopy(t *testing.T) {
	ResetForTest()
	if err := Register(stubRetriever{name: "logs.entries"}); err != nil {
		t.Fatal(err)
	}
	got := Registered()
	if len(got) != 1 || got[0].Name() != "logs.entries" {
		t.Fatalf("Registered() = %#v", got)
	}
	got[0] = stubRetriever{name: "mutated"}
	again := Registered()
	if again[0].Name() != "logs.entries" {
		t.Fatal("Registered() should return a copy")
	}
}
