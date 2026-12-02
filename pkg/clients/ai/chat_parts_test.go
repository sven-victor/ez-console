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

import "testing"

func TestDeriveContentUsesSkillNameOnly(t *testing.T) {
	got := DeriveContent([]ChatPart{
		{Type: "text", Text: "看这张"},
		{Type: "image", FileID: "f1", MIME: "image/jpeg", Name: "shot.jpg"},
		{Type: "text", Text: "，按 "},
		{Type: "skill", SkillType: "skill", ID: "s1", Name: "billing"},
		{Type: "text", Text: " 处理"},
	})
	if got != "看这张，按 billing 处理" {
		t.Fatalf("%q", got)
	}
}
