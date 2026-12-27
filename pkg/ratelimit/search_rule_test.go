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

package ratelimit

import (
	"testing"

	"github.com/sven-victor/ez-console/pkg/model"
)

func TestBuiltinRulesIncludeSearch(t *testing.T) {
	var user, sa bool
	for _, rule := range BuiltinRules() {
		if rule.Path != PathSearch || rule.Method != "GET" {
			continue
		}
		if rule.SubjectType == model.RateLimitSubjectUser && rule.Limit.Rate == 60 && rule.Limit.Burst == 20 {
			user = true
		}
		if rule.SubjectType == model.RateLimitSubjectServiceAccount && rule.Limit.Rate == 120 && rule.Limit.Burst == 40 {
			sa = true
		}
	}
	if !user || !sa {
		t.Fatalf("missing search rate-limit rules: user=%v service_account=%v", user, sa)
	}
}
