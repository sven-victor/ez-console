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
	"net/http"

	"github.com/gin-gonic/gin"
)

type protectedResourceMetadata struct {
	Resource               string   `json:"resource"`
	AuthorizationServers   []string `json:"authorization_servers"`
	ScopesSupported        []string `json:"scopes_supported"`
	BearerMethodsSupported []string `json:"bearer_methods_supported"`
}

type authorizationServerMetadata struct {
	Issuer                                     string   `json:"issuer"`
	AuthorizationEndpoint                      string   `json:"authorization_endpoint"`
	TokenEndpoint                              string   `json:"token_endpoint"`
	RegistrationEndpoint                       string   `json:"registration_endpoint"`
	RevocationEndpoint                         string   `json:"revocation_endpoint"`
	ResponseTypesSupported                     []string `json:"response_types_supported"`
	GrantTypesSupported                        []string `json:"grant_types_supported"`
	CodeChallengeMethodsSupported              []string `json:"code_challenge_methods_supported"`
	TokenEndpointAuthMethodsSupported          []string `json:"token_endpoint_auth_methods_supported"`
	ClientIDMetadataDocumentSupported          bool     `json:"client_id_metadata_document_supported"`
	AuthorizationResponseIssParameterSupported bool     `json:"authorization_response_iss_parameter_supported"`
	ScopesSupported                            []string `json:"scopes_supported"`
}

// RegisterWellKnownRoutes registers public OAuth discovery documents on the Gin engine.
func RegisterWellKnownRoutes(engine *gin.Engine) {
	engine.GET("/.well-known/oauth-protected-resource", serveProtectedResourceMetadata)
	engine.GET("/.well-known/oauth-protected-resource/api/mcp", serveProtectedResourceMetadata)
	engine.GET("/.well-known/oauth-authorization-server", serveAuthorizationServerMetadata)
	engine.GET("/.well-known/openid-configuration", serveAuthorizationServerMetadata)
}

func serveProtectedResourceMetadata(c *gin.Context) {
	issuer := MCPOAuthIssuer(c)
	c.JSON(http.StatusOK, protectedResourceMetadata{
		Resource:               issuer + "/api/mcp",
		AuthorizationServers:   []string{issuer},
		ScopesSupported:        []string{"mcp"},
		BearerMethodsSupported: []string{"header"},
	})
}

func serveAuthorizationServerMetadata(c *gin.Context) {
	issuer := MCPOAuthIssuer(c)
	c.JSON(http.StatusOK, authorizationServerMetadata{
		Issuer:                                     issuer,
		AuthorizationEndpoint:                      issuer + "/api/mcp/oauth/authorize",
		TokenEndpoint:                              issuer + "/api/mcp/oauth/token",
		RegistrationEndpoint:                       issuer + "/api/mcp/oauth/register",
		RevocationEndpoint:                         issuer + "/api/mcp/oauth/revoke",
		ResponseTypesSupported:                     []string{"code"},
		GrantTypesSupported:                        []string{"authorization_code", "refresh_token"},
		CodeChallengeMethodsSupported:              []string{"S256"},
		TokenEndpointAuthMethodsSupported:          []string{"none"},
		ClientIDMetadataDocumentSupported:          true,
		AuthorizationResponseIssParameterSupported: true,
		ScopesSupported:                            []string{"mcp"},
	})
}
