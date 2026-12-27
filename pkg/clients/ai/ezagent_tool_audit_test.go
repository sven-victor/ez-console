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

package ai

import (
	"context"
	"testing"

	"github.com/sashabaranov/go-openai"
	"github.com/sven-victor/ez-agent/tool"
	"github.com/sven-victor/ez-console/pkg/toolset"
)

func TestToolRegistryAttachesToolCallID(t *testing.T) {
	var gotCallID string
	reg := newToolSetsRegistry(func() context.Context { return context.Background() }, func(ctx context.Context) (toolset.ToolSets, error) {
		return toolset.ToolSets{
			"mcp3": toolset.NewAdHocToolSet(toolset.NewAdHocTool(openai.Tool{
				Type: openai.ToolTypeFunction,
				Function: &openai.FunctionDefinition{
					Name:       "query",
					Parameters: map[string]any{"type": "object"},
				},
			}, func(ctx context.Context, name, parameters string) (string, error) {
				gotCallID = toolset.ToolCallIDFrom(ctx)
				return "ok", nil
			})),
		}, nil
	}, nil)

	h, ok := reg.Lookup("mcp3_query")
	if !ok {
		t.Fatal("lookup mcp3_query")
	}
	if _, err := h(context.Background(), tool.Call{ID: "call-7", Name: "mcp3_query", Input: []byte(`{}`)}); err != nil {
		t.Fatal(err)
	}
	if gotCallID != "call-7" {
		t.Fatalf("tool_call_id=%q", gotCallID)
	}
}
