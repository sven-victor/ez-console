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

package service

import (
	"context"
	"fmt"
	"sync"
	"testing"

	"github.com/sven-victor/ez-console/pkg/clients/ai"
	"github.com/sven-victor/ez-console/pkg/toolset"
)

func TestWithSkillLoaderToolSetConcurrentDoesNotMutateCache(t *testing.T) {
	shared := toolset.ToolSets{"mcp20": nil}
	cached := toolset.NewCachedToolSetsProvider(func(ctx context.Context) (toolset.ToolSets, error) {
		return shared, nil
	})

	var wg sync.WaitGroup
	errCh := make(chan error, 64)
	for i := 0; i < 32; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			ts, err := withSkillLoaderToolSet(context.Background(), cached, nil)
			if err != nil {
				errCh <- err
				return
			}
			if _, ok := ts[ai.SkillLoaderToolSetKey]; !ok {
				errCh <- fmt.Errorf("skill loader toolset missing")
				return
			}
			if _, ok := ts["mcp20"]; !ok {
				errCh <- fmt.Errorf("authorized toolset missing")
				return
			}
			for k := range ts {
				_ = k
			}
		}()
	}
	wg.Wait()
	close(errCh)
	for err := range errCh {
		t.Error(err)
	}
	if _, ok := shared[ai.SkillLoaderToolSetKey]; ok {
		t.Fatal("cached toolsets map was mutated")
	}
}
