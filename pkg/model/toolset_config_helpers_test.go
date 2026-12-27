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

package model

import "testing"

func TestApprovalToolNamesFromConfig(t *testing.T) {
	got := ApprovalToolNamesFromConfig(ToolSetConfig{"approval_tools": []interface{}{"delete_user", ""}})
	if _, ok := got["delete_user"]; !ok || len(got) != 1 {
		t.Fatalf("%#v", got)
	}
}

func TestAuditToolNamesFromConfig(t *testing.T) {
	got := AuditToolNamesFromConfig(ToolSetConfig{"audit_tools": []interface{}{"query", "", "list"}})
	if _, ok := got["query"]; !ok {
		t.Fatalf("missing query: %#v", got)
	}
	if _, ok := got["list"]; !ok {
		t.Fatalf("missing list: %#v", got)
	}
	if len(got) != 2 {
		t.Fatalf("%#v", got)
	}
	if len(AuditToolNamesFromConfig(nil)) != 0 {
		t.Fatal("nil config must be empty")
	}
	if len(AuditToolNamesFromConfig(ToolSetConfig{"audit_tools": []interface{}{}})) != 0 {
		t.Fatal("empty list must be empty")
	}
}
