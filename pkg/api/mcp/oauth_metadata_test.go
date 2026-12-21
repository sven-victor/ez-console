package mcpapi

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"
)

func TestAuthorizationServerMetadata(t *testing.T) {
	r := gin.New()
	RegisterWellKnownRoutes(r)
	req := httptest.NewRequest(http.MethodGet, "/.well-known/oauth-authorization-server", nil)
	req.Host = "console.example"
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)
	if w.Code != 200 {
		t.Fatalf("status %d", w.Code)
	}
	var body map[string]any
	if err := json.Unmarshal(w.Body.Bytes(), &body); err != nil {
		t.Fatal(err)
	}
	if body["issuer"] != "http://console.example" {
		t.Fatalf("issuer %v", body["issuer"])
	}
	if body["client_id_metadata_document_supported"] != true {
		t.Fatal("CIMD must be advertised")
	}
	methods, _ := body["token_endpoint_auth_methods_supported"].([]any)
	if len(methods) != 1 || methods[0] != "none" {
		t.Fatalf("auth methods %v", methods)
	}
	if body["authorization_endpoint"] != "http://console.example/api/mcp/oauth/authorize" {
		t.Fatalf("authorization_endpoint %v", body["authorization_endpoint"])
	}
	if body["token_endpoint"] != "http://console.example/api/mcp/oauth/token" {
		t.Fatalf("token_endpoint %v", body["token_endpoint"])
	}
	if body["registration_endpoint"] != "http://console.example/api/mcp/oauth/register" {
		t.Fatalf("registration_endpoint %v", body["registration_endpoint"])
	}
	if body["revocation_endpoint"] != "http://console.example/api/mcp/oauth/revoke" {
		t.Fatalf("revocation_endpoint %v", body["revocation_endpoint"])
	}
	assertStringSlice(t, body["response_types_supported"], []string{"code"})
	assertStringSlice(t, body["grant_types_supported"], []string{"authorization_code", "refresh_token"})
	assertStringSlice(t, body["code_challenge_methods_supported"], []string{"S256"})
	if body["authorization_response_iss_parameter_supported"] != true {
		t.Fatal("iss parameter must be advertised")
	}
	assertStringSlice(t, body["scopes_supported"], []string{"mcp"})

	oidcReq := httptest.NewRequest(http.MethodGet, "/.well-known/openid-configuration", nil)
	oidcReq.Host = "console.example"
	oidcW := httptest.NewRecorder()
	r.ServeHTTP(oidcW, oidcReq)
	if oidcW.Code != 200 {
		t.Fatalf("oidc status %d", oidcW.Code)
	}
	var oidc map[string]any
	if err := json.Unmarshal(oidcW.Body.Bytes(), &oidc); err != nil {
		t.Fatal(err)
	}
	if oidc["issuer"] != body["issuer"] {
		t.Fatalf("oidc issuer %v", oidc["issuer"])
	}
	if oidc["authorization_endpoint"] != body["authorization_endpoint"] {
		t.Fatalf("oidc authorization_endpoint %v", oidc["authorization_endpoint"])
	}
	if oidc["token_endpoint"] != body["token_endpoint"] {
		t.Fatalf("oidc token_endpoint %v", oidc["token_endpoint"])
	}
	if oidc["registration_endpoint"] != body["registration_endpoint"] {
		t.Fatalf("oidc registration_endpoint %v", oidc["registration_endpoint"])
	}
	if oidc["revocation_endpoint"] != body["revocation_endpoint"] {
		t.Fatalf("oidc revocation_endpoint %v", oidc["revocation_endpoint"])
	}
}

func TestProtectedResourceMetadata(t *testing.T) {
	r := gin.New()
	RegisterWellKnownRoutes(r)
	req := httptest.NewRequest(http.MethodGet, "/.well-known/oauth-protected-resource/api/mcp", nil)
	req.Host = "console.example"
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)
	if w.Code != 200 {
		t.Fatalf("status %d", w.Code)
	}
	var body map[string]any
	if err := json.Unmarshal(w.Body.Bytes(), &body); err != nil {
		t.Fatal(err)
	}
	if body["resource"] != "http://console.example/api/mcp" {
		t.Fatalf("resource %v", body["resource"])
	}
	assertStringSlice(t, body["authorization_servers"], []string{"http://console.example"})
	assertStringSlice(t, body["scopes_supported"], []string{"mcp"})
	assertStringSlice(t, body["bearer_methods_supported"], []string{"header"})

	rootReq := httptest.NewRequest(http.MethodGet, "/.well-known/oauth-protected-resource", nil)
	rootReq.Host = "console.example"
	rootW := httptest.NewRecorder()
	r.ServeHTTP(rootW, rootReq)
	if rootW.Code != 200 {
		t.Fatalf("root protected resource status %d", rootW.Code)
	}
	var rootBody map[string]any
	if err := json.Unmarshal(rootW.Body.Bytes(), &rootBody); err != nil {
		t.Fatal(err)
	}
	if rootBody["resource"] != "http://console.example/api/mcp" {
		t.Fatalf("root resource %v", rootBody["resource"])
	}
	assertStringSlice(t, rootBody["authorization_servers"], []string{"http://console.example"})
}

func assertStringSlice(t *testing.T, got any, want []string) {
	t.Helper()
	values, ok := got.([]any)
	if !ok {
		t.Fatalf("got %T %v, want %v", got, got, want)
	}
	if len(values) != len(want) {
		t.Fatalf("got %v, want %v", values, want)
	}
	for i, value := range values {
		if value != want[i] {
			t.Fatalf("got %v, want %v", values, want)
		}
	}
}
