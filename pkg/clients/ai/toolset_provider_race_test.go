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
	"sync"
	"testing"

	"github.com/sashabaranov/go-openai"
	"github.com/sven-victor/ez-console/pkg/toolset"
)

type staticToolSet struct{}

func (staticToolSet) GetName() string            { return "mcp" }
func (staticToolSet) GetDescription() string     { return "" }
func (staticToolSet) Validate() error            { return nil }
func (staticToolSet) Test(context.Context) error { return nil }
func (staticToolSet) Call(context.Context, string, string) (string, error) {
	return "", nil
}
func (staticToolSet) ListTools(context.Context) ([]openai.Tool, error) {
	return []openai.Tool{{
		Type:     openai.ToolTypeFunction,
		Function: &openai.FunctionDefinition{Name: "list_versions"},
	}}, nil
}

func TestAppendToolSetsProviderLeavesCachedMapUnchanged(t *testing.T) {
	shared := toolset.ToolSets{"mcp20": staticToolSet{}}
	opts := &ChatCompletionOptions{}
	WithChatToolSetsProvider(func(ctx context.Context) (toolset.ToolSets, error) {
		return shared, nil
	})(opts)
	WithChatAppendToolSetsProvider(func(ctx context.Context) (toolset.ToolSets, error) {
		return toolset.ToolSets{"extra": staticToolSet{}}, nil
	})(opts)

	var wg sync.WaitGroup
	for i := 0; i < 32; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			ts, err := opts.ToolSetsProvider(context.Background())
			if err != nil {
				t.Errorf("provider: %v", err)
				return
			}
			if _, ok := ts["extra"]; !ok {
				t.Errorf("appended toolset missing")
			}
			if _, ok := ts["mcp20"]; !ok {
				t.Errorf("original toolset missing")
			}
		}()
	}
	wg.Wait()
	if _, ok := shared["extra"]; ok {
		t.Fatal("cached toolsets map was mutated")
	}
}

func TestRegistryLoadLeavesCachedMapUnchanged(t *testing.T) {
	shared := toolset.ToolSets{"mcp20": staticToolSet{}}
	provider := toolset.NewCachedToolSetsProvider(func(ctx context.Context) (toolset.ToolSets, error) {
		return shared, nil
	})
	clientTools := []openai.Tool{{
		Type:     openai.ToolTypeFunction,
		Function: &openai.FunctionDefinition{Name: "ui_confirm"},
	}}

	var wg sync.WaitGroup
	for i := 0; i < 16; i++ {
		wg.Add(2)
		go func() {
			defer wg.Done()
			reg := newToolSetsRegistry(func() context.Context { return context.Background() }, provider, clientTools)
			if _, ok := reg.Lookup("mcp20_list_versions"); !ok {
				t.Errorf("server tool not found")
			}
			if _, ok := reg.Lookup("ui_confirm"); !ok {
				t.Errorf("client tool not found")
			}
		}()
		go func() {
			defer wg.Done()
			ts, err := provider(context.Background())
			if err != nil {
				t.Errorf("provider: %v", err)
				return
			}
			for k := range ts {
				_ = k
			}
		}()
	}
	wg.Wait()
	if _, ok := shared[clientToolSetKey]; ok {
		t.Fatal("cached toolsets map was mutated")
	}
}
