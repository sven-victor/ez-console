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

package service

import (
	"context"
	"encoding/json"
	"net"
	"net/http"
	"net/http/httptest"
	"net/url"
	"testing"

	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/model"
)

func newTestMCPOAuthServiceWithHTTPClient(t *testing.T, client *http.Client) (MCPOAuthService, *mcpOAuthService) {
	t.Helper()
	svc, _ := newTestMCPOAuthServiceDB(t)
	impl := svc.(*mcpOAuthService)
	// Inject TLS trust only. Production CIMD redirect checks are applied by cimdHTTPClient.
	trusted := *client
	trusted.CheckRedirect = nil
	impl.httpClient = &trusted
	return svc, impl
}

func mockCIMDPublicLookup(t *testing.T, hosts ...string) {
	t.Helper()
	allowed := map[string]struct{}{}
	for _, host := range hosts {
		allowed[host] = struct{}{}
	}
	prev := mcpOAuthLookupIP
	mcpOAuthLookupIP = func(host string) ([]net.IP, error) {
		if _, ok := allowed[host]; ok {
			return []net.IP{net.ParseIP("8.8.8.8")}, nil
		}
		return prev(host)
	}
	t.Cleanup(func() { mcpOAuthLookupIP = prev })
}

func cimdPublicTLSClientID(t *testing.T, server *httptest.Server, host, path string) string {
	t.Helper()
	u, err := url.Parse(server.URL)
	require.NoError(t, err)
	mockCIMDPublicLookup(t, host)
	return "https://" + host + ":" + u.Port() + path
}

func cimdPublicHostTLSClient(t *testing.T, server *httptest.Server) *http.Client {
	t.Helper()
	tlsTransport := server.Client().Transport.(*http.Transport).Clone()
	tlsTransport.DialContext = func(ctx context.Context, network, _ string) (net.Conn, error) {
		var d net.Dialer
		return d.DialContext(ctx, network, server.Listener.Addr().String())
	}
	return &http.Client{
		Transport: tlsTransport,
		Timeout:   mcpOAuthCIMDTimeout,
	}
}

func TestResolveCIMDClient(t *testing.T) {
	mux := http.NewServeMux()
	server := httptest.NewTLSServer(mux)
	t.Cleanup(server.Close)

	clientID := cimdPublicTLSClientID(t, server, "example.com", "/client.json")
	mux.HandleFunc("/client.json", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(map[string]any{
			"client_id":     clientID,
			"client_name":   "Inspector",
			"redirect_uris": []string{"http://127.0.0.1:6274/oauth/callback"},
		})
	})

	svc, impl := newTestMCPOAuthServiceWithHTTPClient(t, cimdPublicHostTLSClient(t, server))
	got, err := svc.ResolveClient(context.Background(), clientID)
	require.NoError(t, err)
	require.Equal(t, clientID, got.ClientID)
	require.Equal(t, "Inspector", got.ClientName)
	require.Equal(t, []string{"http://127.0.0.1:6274/oauth/callback"}, got.RedirectURIs)

	var count int64
	require.NoError(t, impl.db(context.Background()).Model(&model.MCPOAuthClient{}).Count(&count).Error)
	require.Equal(t, int64(0), count, "CIMD clients must not be inserted as DCR rows")
}

func TestResolveCIMDClientRejectsMismatchedClientID(t *testing.T) {
	mux := http.NewServeMux()
	server := httptest.NewTLSServer(mux)
	t.Cleanup(server.Close)

	clientID := cimdPublicTLSClientID(t, server, "example.com", "/client.json")
	mux.HandleFunc("/client.json", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(map[string]any{
			"client_id":     "https://example.com/other.json",
			"client_name":   "Inspector",
			"redirect_uris": []string{"http://127.0.0.1:6274/oauth/callback"},
		})
	})

	svc, _ := newTestMCPOAuthServiceWithHTTPClient(t, cimdPublicHostTLSClient(t, server))
	_, err := svc.ResolveClient(context.Background(), clientID)
	require.Error(t, err)
}

func tlsTrustingCIMDClient(server *httptest.Server) *http.Client {
	base := server.Client()
	return &http.Client{
		Transport: base.Transport,
		Timeout:   mcpOAuthCIMDTimeout,
	}
}

func TestResolveCIMDClientRejectsSameHostHTTPSToHTTPRedirect(t *testing.T) {
	httpMux := http.NewServeMux()
	httpServer := httptest.NewServer(httpMux)
	t.Cleanup(httpServer.Close)

	tlsMux := http.NewServeMux()
	tlsServer := httptest.NewTLSServer(tlsMux)
	t.Cleanup(tlsServer.Close)

	tlsURL, err := url.Parse(tlsServer.URL)
	require.NoError(t, err)
	clientID := "https://example.com:" + tlsURL.Port() + "/client.json"
	httpRedirect := "http://example.com:" + tlsURL.Port() + "/client.json"

	tlsMux.HandleFunc("/client.json", func(w http.ResponseWriter, r *http.Request) {
		http.Redirect(w, r, httpRedirect, http.StatusFound)
	})
	httpMux.HandleFunc("/client.json", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(map[string]any{
			"client_id":     clientID,
			"client_name":   "Inspector",
			"redirect_uris": []string{"http://127.0.0.1:6274/oauth/callback"},
		})
	})

	mockCIMDPublicLookup(t, "example.com")
	svc, _ := newTestMCPOAuthServiceWithHTTPClient(t, cimdExampleHostClient(t, tlsServer, httpServer))
	_, err = svc.ResolveClient(context.Background(), clientID)
	require.Error(t, err)
}

func cimdExampleHostClient(t *testing.T, tlsServer, httpServer *httptest.Server) *http.Client {
	t.Helper()
	tlsTransport := tlsServer.Client().Transport.(*http.Transport).Clone()
	tlsTransport.DialContext = func(ctx context.Context, network, _ string) (net.Conn, error) {
		var d net.Dialer
		return d.DialContext(ctx, network, tlsServer.Listener.Addr().String())
	}
	httpTransport := http.DefaultTransport.(*http.Transport).Clone()
	httpTransport.DialContext = func(ctx context.Context, network, _ string) (net.Conn, error) {
		var d net.Dialer
		return d.DialContext(ctx, network, httpServer.Listener.Addr().String())
	}
	return &http.Client{
		Transport: &cimdSchemeTransport{https: tlsTransport, http: httpTransport},
	}
}

type cimdSchemeTransport struct {
	https http.RoundTripper
	http  http.RoundTripper
}

func (t *cimdSchemeTransport) RoundTrip(req *http.Request) (*http.Response, error) {
	if req.URL.Scheme == "https" {
		return t.https.RoundTrip(req)
	}
	return t.http.RoundTrip(req)
}

func TestResolveCIMDClientRejectsDisallowedRedirectURI(t *testing.T) {
	mux := http.NewServeMux()
	server := httptest.NewTLSServer(mux)
	t.Cleanup(server.Close)

	clientID := cimdPublicTLSClientID(t, server, "example.com", "/client.json")
	mux.HandleFunc("/client.json", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(map[string]any{
			"client_id":     clientID,
			"client_name":   "Inspector",
			"redirect_uris": []string{"http://example.com/callback"},
		})
	})

	svc, _ := newTestMCPOAuthServiceWithHTTPClient(t, cimdPublicHostTLSClient(t, server))
	_, err := svc.ResolveClient(context.Background(), clientID)
	require.Error(t, err)
}

func TestResolveCIMDClientRejectsPrivateHTTPSAddress(t *testing.T) {
	svc := newTestMCPOAuthService(t)
	_, err := svc.ResolveClient(context.Background(), "https://169.254.169.254/client.json")
	require.Error(t, err)
	_, err = svc.ResolveClient(context.Background(), "https://10.0.0.8/client.json")
	require.Error(t, err)
	_, err = svc.ResolveClient(context.Background(), "https://127.0.0.1/client.json")
	require.Error(t, err)
}

func TestResolveCIMDClientAllowsLoopbackHTTP(t *testing.T) {
	mux := http.NewServeMux()
	server := httptest.NewServer(mux)
	t.Cleanup(server.Close)

	clientID := server.URL + "/client.json"
	mux.HandleFunc("/client.json", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(map[string]any{
			"client_id":     clientID,
			"client_name":   "Local",
			"redirect_uris": []string{"http://127.0.0.1:6274/oauth/callback"},
		})
	})

	svc, _ := newTestMCPOAuthServiceWithHTTPClient(t, server.Client())
	got, err := svc.ResolveClient(context.Background(), clientID)
	require.NoError(t, err)
	require.Equal(t, clientID, got.ClientID)
	require.Equal(t, "Local", got.ClientName)
}

func TestResolveCIMDClientRejectsHostResolvingToPrivateIP(t *testing.T) {
	prev := mcpOAuthLookupIP
	mcpOAuthLookupIP = func(host string) ([]net.IP, error) {
		if host == "metadata.internal" {
			return []net.IP{net.ParseIP("169.254.169.254")}, nil
		}
		return prev(host)
	}
	t.Cleanup(func() { mcpOAuthLookupIP = prev })

	svc := newTestMCPOAuthService(t)
	_, err := svc.ResolveClient(context.Background(), "https://metadata.internal/client.json")
	require.Error(t, err)
}

func TestResolveCIMDClientPinsCheckedAddressesAgainstDNSRebinding(t *testing.T) {
	mux := http.NewServeMux()
	server := httptest.NewTLSServer(mux)
	t.Cleanup(server.Close)

	u, err := url.Parse(server.URL)
	require.NoError(t, err)
	clientID := "https://example.com:" + u.Port() + "/client.json"
	mux.HandleFunc("/client.json", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(map[string]any{
			"client_id":     clientID,
			"client_name":   "Inspector",
			"redirect_uris": []string{"http://127.0.0.1:6274/oauth/callback"},
		})
	})

	lookups := 0
	prev := mcpOAuthLookupIP
	mcpOAuthLookupIP = func(host string) ([]net.IP, error) {
		if host != "example.com" {
			return prev(host)
		}
		lookups++
		if lookups == 1 {
			return []net.IP{net.ParseIP("8.8.8.8")}, nil
		}
		return []net.IP{net.ParseIP("127.0.0.1")}, nil
	}
	t.Cleanup(func() { mcpOAuthLookupIP = prev })

	var dialed []string
	tlsTransport := server.Client().Transport.(*http.Transport).Clone()
	tlsTransport.DialContext = func(ctx context.Context, network, addr string) (net.Conn, error) {
		dialed = append(dialed, addr)
		var d net.Dialer
		return d.DialContext(ctx, network, server.Listener.Addr().String())
	}
	svc, _ := newTestMCPOAuthServiceWithHTTPClient(t, &http.Client{
		Transport: tlsTransport,
		Timeout:   mcpOAuthCIMDTimeout,
	})

	_, err = svc.ResolveClient(context.Background(), clientID)
	if err != nil {
		require.GreaterOrEqual(t, lookups, 2, "a later private resolution must be what blocked the fetch")
		for _, addr := range dialed {
			host, _, splitErr := net.SplitHostPort(addr)
			require.NoError(t, splitErr)
			require.NotEqual(t, "127.0.0.1", host, "CIMD fetch must not dial a rebound private address")
			require.NotEqual(t, "example.com", host, "CIMD fetch must not dial by hostname after the public-IP check")
		}
		return
	}

	require.NotEmpty(t, dialed)
	for _, addr := range dialed {
		host, _, splitErr := net.SplitHostPort(addr)
		require.NoError(t, splitErr)
		require.Equal(t, "8.8.8.8", host, "CIMD dialer must use only the addresses that passed the public-IP check")
	}
}

func TestResolveDCRClient(t *testing.T) {
	svc := newTestMCPOAuthService(t)
	created, err := svc.CreateDCRClient(context.Background(), "Inspector", []string{"http://127.0.0.1:6274/oauth/callback"})
	require.NoError(t, err)
	require.Regexp(t, `^mcp-[A-Z0-9]{32}$`, created.ClientID)

	got, err := svc.ResolveClient(context.Background(), created.ClientID)
	require.NoError(t, err)
	require.Equal(t, created.ClientID, got.ClientID)
	require.Equal(t, "Inspector", got.ClientName)
	require.Equal(t, created.RedirectURIs, got.RedirectURIs)
}
