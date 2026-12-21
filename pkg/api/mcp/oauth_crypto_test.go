package mcpapi

import "testing"

func TestValidMCPOAuthRedirectURI(t *testing.T) {
	cases := map[string]bool{
		"https://client.example/callback":      true,
		"http://127.0.0.1:6274/oauth/callback": true,
		"http://localhost:6274/oauth/callback": true,
		"http://[::1]:6274/oauth/callback":     true,
		"http://example.com/callback":          false,
		"https://client.example/callback#x":    false,
	}
	for raw, want := range cases {
		if got := ValidMCPOAuthRedirectURI(raw); got != want {
			t.Fatalf("%s: got %v want %v", raw, got, want)
		}
	}
}

func TestVerifyPKCES256(t *testing.T) {
	verifier := "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"
	challenge := "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM"
	if !VerifyPKCES256(verifier, challenge) {
		t.Fatal("expected RFC 7636 example to verify")
	}
	if VerifyPKCES256("wrong", challenge) {
		t.Fatal("wrong verifier must fail")
	}
}
