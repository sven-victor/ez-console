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

package mcpapi

import (
	"context"
	"testing"

	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/toolset"
)

func TestValidateConsentTools(t *testing.T) {
	allowed := []model.MCPOAuthAllowedTool{
		{ToolSetID: "ts-1", ToolName: "now"},
		{ToolSetID: "ts-1", ToolName: "sleep"},
	}
	_, err := validateConsentTools(nil, allowed)
	require.ErrorIs(t, err, errSelectAtLeastOneTool)

	_, err = validateConsentTools([]model.MCPOAuthAllowedTool{{ToolSetID: "ts-1", ToolName: "missing"}}, allowed)
	require.ErrorIs(t, err, errSelectedToolNotAllowed)

	got, err := validateConsentTools([]model.MCPOAuthAllowedTool{
		{ToolSetID: "ts-1", ToolName: "now"},
		{ToolSetID: "ts-1", ToolName: "now"},
	}, allowed)
	require.NoError(t, err)
	require.Equal(t, []model.MCPOAuthAllowedTool{{ToolSetID: "ts-1", ToolName: "now"}}, got)
}

func TestFilterMCPToolSetsByAllowlist(t *testing.T) {
	inner := &toolset.UtilsToolSet{}
	sets := toolset.ToolSets{
		"utils1": toolset.NewBindingAwareToolSet(inner, "ts-1", "utils"),
	}
	legacy := filterMCPToolSetsByAllowlist(context.Background(), sets, nil)
	require.Len(t, legacy, 1)

	filtered := filterMCPToolSetsByAllowlist(context.Background(), sets, []model.MCPOAuthAllowedTool{
		{ToolSetID: "ts-1", ToolName: "now"},
	})
	require.Len(t, filtered, 1)
	tools, err := filtered["utils1"].ListTools(context.Background())
	require.NoError(t, err)
	require.Len(t, tools, 1)
	require.Equal(t, "now", tools[0].Function.Name)

	none := filterMCPToolSetsByAllowlist(context.Background(), sets, []model.MCPOAuthAllowedTool{
		{ToolSetID: "other", ToolName: "now"},
	})
	require.Empty(t, none)
}
