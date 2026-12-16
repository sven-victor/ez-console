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

package toolset

import "testing"

func TestToolSetsMergeLeavesSourceUnchanged(t *testing.T) {
	src := ToolSets{"mcp20": nil}
	got := src.Merge(ToolSets{"skill_loader": nil})
	if _, ok := src["skill_loader"]; ok {
		t.Fatal("Merge wrote into the source map")
	}
	if _, ok := got["mcp20"]; !ok {
		t.Fatal("merged map missing original entry")
	}
	if _, ok := got["skill_loader"]; !ok {
		t.Fatal("merged map missing added entry")
	}
	got["extra"] = nil
	if _, ok := src["extra"]; ok {
		t.Fatal("mutating the merged map wrote into the source map")
	}
}
