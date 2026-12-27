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
	"fmt"
	"sync"
)

var (
	registryMu sync.RWMutex
	registry   []Retriever
	byName     = map[string]struct{}{}
)

// Register adds a retriever. Duplicate or empty names fail.
func Register(r Retriever) error {
	if r == nil {
		return fmt.Errorf("retriever is required")
	}
	name := r.Name()
	if name == "" {
		return fmt.Errorf("retriever name is required")
	}
	registryMu.Lock()
	defer registryMu.Unlock()
	if _, exists := byName[name]; exists {
		return fmt.Errorf("retriever %s already registered", name)
	}
	byName[name] = struct{}{}
	registry = append(registry, r)
	return nil
}

// Registered returns a copy of the registered retrievers.
func Registered() []Retriever {
	registryMu.RLock()
	defer registryMu.RUnlock()
	out := make([]Retriever, len(registry))
	copy(out, registry)
	return out
}

// ResetForTest clears the registry. Tests only.
func ResetForTest() {
	registryMu.Lock()
	defer registryMu.Unlock()
	registry = nil
	byName = map[string]struct{}{}
}
