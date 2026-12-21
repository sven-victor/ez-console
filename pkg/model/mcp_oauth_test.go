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

func TestMCPOAuthTableNames(t *testing.T) {
	if (MCPOAuthClient{}).TableName() != "t_mcp_oauth_client" {
		t.Fatalf("unexpected client table")
	}
	if (MCPOAuthToken{}).TableName() != "t_mcp_oauth_token" {
		t.Fatalf("unexpected token table")
	}
	if EphemeralTokenMCPOAuthCode != "mcp_oauth_code" {
		t.Fatalf("unexpected code purpose")
	}
	if EphemeralTokenMCPOAuthRequest != "mcp_oauth_request" {
		t.Fatalf("unexpected request purpose")
	}
}
