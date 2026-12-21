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
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"strings"
	"sync"
	"time"

	"github.com/sven-victor/ez-console/pkg/cache"
	"github.com/sven-victor/ez-console/pkg/db"
	dbdialect "github.com/sven-victor/ez-console/pkg/db/dialect"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/util"
	"gorm.io/gorm"
)

const (
	mcpOAuthAccessTTL      = time.Hour
	mcpOAuthRefreshTTL     = 30 * 24 * time.Hour
	mcpOAuthTokenLen       = 48
	mcpOAuthDCRClientIDLen = 32
	mcpOAuthRequestIDLen   = 32
	mcpOAuthCodeLen        = 48
	mcpOAuthCIMDCacheTTL   = 5 * time.Minute
	mcpOAuthCIMDMaxBody    = 64 << 10
	mcpOAuthCIMDTimeout    = 10 * time.Second
	MCPOAuthRequestTTL     = 10 * time.Minute
	MCPOAuthCodeTTL        = 10 * time.Minute
)

var (
	ErrMCPOAuthClientNotFound     = errors.New("MCP OAuth client not found")
	ErrMCPOAuthTokenInvalid       = errors.New("MCP OAuth token is invalid, expired, or revoked")
	ErrMCPOAuthRefreshReuse       = errors.New("MCP OAuth refresh token reuse detected")
	ErrMCPOAuthCIMDInvalid        = errors.New("MCP OAuth client metadata document is invalid")
	ErrMCPOAuthInvalidRedirectURI = errors.New("MCP OAuth redirect URI is not allowed")
	ErrMCPOAuthRequestInvalid     = errors.New("MCP OAuth authorization request is invalid or expired")

	mcpOAuthCIMDCache     *cache.TypedCache[MCPOAuthResolvedClient]
	mcpOAuthCIMDCacheOnce sync.Once
	mcpOAuthLookupIP      = net.LookupIP
)

type mcpOAuthCIMDPinKey struct{}

// mcpOAuthCIMDPinnedAddrs holds the addresses that passed the CIMD fetch check
// for each host. Dial uses these IPs so a later DNS answer cannot rebind the
// connection to a different address.
type mcpOAuthCIMDPinnedAddrs struct {
	mu    sync.Mutex
	addrs map[string][]net.IP
}

// MCPOAuthGrant is the authorization grant bound to an issued token pair.
type MCPOAuthGrant struct {
	UserID, ClientID, OrganizationID, Resource, Scope string
}

// MCPOAuthResolvedClient is the client identity used by authorize and token.
type MCPOAuthResolvedClient struct {
	ClientID, ClientName string
	RedirectURIs         []string
}

// MCPOAuthPendingRequest is the stored authorize payload shown on the consent page.
type MCPOAuthPendingRequest struct {
	ClientID      string `json:"client_id"`
	ClientName    string `json:"client_name"`
	RedirectURI   string `json:"redirect_uri"`
	State         string `json:"state"`
	CodeChallenge string `json:"code_challenge"`
	Resource      string `json:"resource"`
	Scope         string `json:"scope"`
}

// MCPOAuthCodePayload is the one-time authorization code binding.
type MCPOAuthCodePayload struct {
	UserID         string `json:"user_id"`
	ClientID       string `json:"client_id"`
	RedirectURI    string `json:"redirect_uri"`
	CodeChallenge  string `json:"code_challenge"`
	OrganizationID string `json:"organization_id"`
	Resource       string `json:"resource"`
	Scope          string `json:"scope"`
}

// MCPOAuthService persists dynamically registered MCP OAuth clients and tokens.
type MCPOAuthService interface {
	CreateDCRClient(ctx context.Context, name string, redirectURIs []string) (*model.MCPOAuthClient, error)
	GetDCRClient(ctx context.Context, clientID string) (*model.MCPOAuthClient, error)
	ResolveClient(ctx context.Context, clientID string) (*MCPOAuthResolvedClient, error)
	CreateAuthorizationRequest(ctx context.Context, pending MCPOAuthPendingRequest) (requestID string, err error)
	GetAuthorizationRequest(ctx context.Context, requestID string) (*MCPOAuthPendingRequest, error)
	ConsumeAuthorizationRequest(ctx context.Context, requestID string) (*MCPOAuthPendingRequest, error)
	CreateAuthorizationCode(ctx context.Context, payload MCPOAuthCodePayload) (code string, err error)
	IssueTokens(ctx context.Context, grant MCPOAuthGrant) (accessToken, refreshToken string, err error)
	LookupAccessToken(ctx context.Context, raw string) (*model.MCPOAuthToken, error)
	RefreshTokens(ctx context.Context, rawRefresh, clientID, resource string) (accessToken, refreshToken string, err error)
	RevokeToken(ctx context.Context, raw string) error
}

type mcpOAuthService struct {
	session    func(context.Context) *gorm.DB
	httpClient *http.Client
}

// NewMCPOAuthService returns the MCP OAuth persistence service.
func NewMCPOAuthService() MCPOAuthService {
	return &mcpOAuthService{}
}

// NewMCPOAuthServiceWithDB returns an MCP OAuth service bound to the given database.
func NewMCPOAuthServiceWithDB(gdb *gorm.DB) MCPOAuthService {
	return &mcpOAuthService{session: func(ctx context.Context) *gorm.DB {
		return gdb.WithContext(ctx)
	}}
}

func (s *mcpOAuthService) db(ctx context.Context) *gorm.DB {
	if s != nil && s.session != nil {
		return s.session(ctx)
	}
	return db.Session(ctx)
}

func hashMCPOAuthSecret(raw string) string {
	sum := sha256.Sum256([]byte(raw))
	return hex.EncodeToString(sum[:])
}

// ValidMCPOAuthRedirectURI reports whether raw is an allowed OAuth redirect URI.
// HTTPS is always allowed. HTTP is allowed only on localhost, 127.0.0.1, or ::1.
func ValidMCPOAuthRedirectURI(raw string) bool {
	u, err := url.Parse(raw)
	if err != nil || u.Fragment != "" || u.Host == "" {
		return false
	}
	if u.Scheme == "https" {
		return true
	}
	if u.Scheme != "http" {
		return false
	}
	host := u.Hostname()
	return host == "localhost" || host == "127.0.0.1" || host == "::1"
}

func (s *mcpOAuthService) CreateDCRClient(ctx context.Context, name string, redirectURIs []string) (*model.MCPOAuthClient, error) {
	if len(redirectURIs) == 0 {
		return nil, ErrMCPOAuthInvalidRedirectURI
	}
	for _, uri := range redirectURIs {
		if !ValidMCPOAuthRedirectURI(uri) {
			return nil, ErrMCPOAuthInvalidRedirectURI
		}
	}
	client := &model.MCPOAuthClient{
		ClientID:     "mcp-" + util.GenerateRandomString(mcpOAuthDCRClientIDLen),
		ClientName:   name,
		RedirectURIs: redirectURIs,
	}
	if err := s.db(ctx).Create(client).Error; err != nil {
		return nil, err
	}
	return client, nil
}

func (s *mcpOAuthService) GetDCRClient(ctx context.Context, clientID string) (*model.MCPOAuthClient, error) {
	var client model.MCPOAuthClient
	err := s.db(ctx).Where("client_id = ?", clientID).First(&client).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrMCPOAuthClientNotFound
		}
		return nil, err
	}
	return &client, nil
}

func (s *mcpOAuthService) ResolveClient(ctx context.Context, clientID string) (*MCPOAuthResolvedClient, error) {
	if clientID == "" {
		return nil, ErrMCPOAuthClientNotFound
	}
	if isMCPOAuthURLClientID(clientID) {
		return s.resolveCIMDClient(ctx, clientID)
	}
	client, err := s.GetDCRClient(ctx, clientID)
	if err != nil {
		return nil, err
	}
	return &MCPOAuthResolvedClient{
		ClientID:     client.ClientID,
		ClientName:   client.ClientName,
		RedirectURIs: append([]string(nil), client.RedirectURIs...),
	}, nil
}

func (s *mcpOAuthService) resolveCIMDClient(ctx context.Context, clientID string) (*MCPOAuthResolvedClient, error) {
	if !validMCPOAuthCIMDClientURL(clientID) {
		return nil, ErrMCPOAuthCIMDInvalid
	}
	cached, err := getMCPOAuthCIMDCache().GetOrLoad(ctx, clientID, func() (MCPOAuthResolvedClient, error) {
		return s.fetchCIMDClient(ctx, clientID)
	})
	if err != nil {
		return nil, err
	}
	resolved := cached
	resolved.RedirectURIs = append([]string(nil), cached.RedirectURIs...)
	return &resolved, nil
}

func (s *mcpOAuthService) fetchCIMDClient(ctx context.Context, clientID string) (MCPOAuthResolvedClient, error) {
	var zero MCPOAuthResolvedClient
	host, ips, err := resolveMCPOAuthCIMDFetchTarget(clientID)
	if err != nil {
		return zero, err
	}
	pins := newMCPOAuthCIMDPinnedAddrs()
	pins.set(host, ips)
	ctx = context.WithValue(ctx, mcpOAuthCIMDPinKey{}, pins)
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, clientID, nil)
	if err != nil {
		return zero, fmt.Errorf("%w: %v", ErrMCPOAuthCIMDInvalid, err)
	}
	req.Header.Set("Accept", "application/json")

	resp, err := s.cimdHTTPClient().Do(req)
	if err != nil {
		return zero, fmt.Errorf("%w: %v", ErrMCPOAuthCIMDInvalid, err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return zero, fmt.Errorf("%w: metadata fetch returned HTTP %d", ErrMCPOAuthCIMDInvalid, resp.StatusCode)
	}

	var doc struct {
		ClientID     string   `json:"client_id"`
		ClientName   string   `json:"client_name"`
		RedirectURIs []string `json:"redirect_uris"`
	}
	if err := json.NewDecoder(io.LimitReader(resp.Body, mcpOAuthCIMDMaxBody)).Decode(&doc); err != nil {
		return zero, fmt.Errorf("%w: %v", ErrMCPOAuthCIMDInvalid, err)
	}
	if doc.ClientID == "" || doc.ClientName == "" || len(doc.RedirectURIs) == 0 {
		return zero, ErrMCPOAuthCIMDInvalid
	}
	if doc.ClientID != clientID {
		return zero, ErrMCPOAuthCIMDInvalid
	}
	for _, uri := range doc.RedirectURIs {
		if !ValidMCPOAuthRedirectURI(uri) {
			return zero, ErrMCPOAuthInvalidRedirectURI
		}
	}
	return MCPOAuthResolvedClient{
		ClientID:     doc.ClientID,
		ClientName:   doc.ClientName,
		RedirectURIs: append([]string(nil), doc.RedirectURIs...),
	}, nil
}

func (s *mcpOAuthService) cimdHTTPClient() *http.Client {
	var client http.Client
	if s != nil && s.httpClient != nil {
		// Keep injected TLS trust (tests) while always applying CIMD redirect and dial rules.
		client = *s.httpClient
	}
	client.CheckRedirect = checkMCPOAuthCIMDRedirect
	if client.Timeout == 0 {
		client.Timeout = mcpOAuthCIMDTimeout
	}
	client.Transport = mcpOAuthCIMDTransport(client.Transport)
	return &client
}

func getMCPOAuthCIMDCache() *cache.TypedCache[MCPOAuthResolvedClient] {
	mcpOAuthCIMDCacheOnce.Do(func() {
		mcpOAuthCIMDCache = cache.NewTypedCache[MCPOAuthResolvedClient]("mcp_oauth_cimd:", mcpOAuthCIMDCacheTTL, nil, time.Minute)
	})
	return mcpOAuthCIMDCache
}

func isMCPOAuthURLClientID(clientID string) bool {
	return strings.HasPrefix(clientID, "https://") || strings.HasPrefix(clientID, "http://")
}

func validMCPOAuthCIMDClientURL(clientID string) bool {
	u, err := url.Parse(clientID)
	if err != nil || u.Host == "" || u.Path == "" || u.Fragment != "" || u.User != nil {
		return false
	}
	if u.Scheme == "https" {
		return true
	}
	if u.Scheme != "http" {
		return false
	}
	host := u.Hostname()
	return host == "localhost" || host == "127.0.0.1" || host == "::1"
}

func checkMCPOAuthCIMDRedirect(req *http.Request, via []*http.Request) error {
	if len(via) >= 10 {
		return errors.New("stopped after 10 redirects")
	}
	if req == nil || req.URL == nil || !validMCPOAuthCIMDClientURL(req.URL.String()) {
		return errors.New("CIMD metadata redirect URL must use HTTPS, or HTTP on loopback")
	}
	if len(via) > 0 && req.URL.Host != via[0].URL.Host {
		return errors.New("CIMD metadata redirect to a different host is not allowed")
	}
	host, ips, err := resolveMCPOAuthCIMDFetchTarget(req.URL.String())
	if err != nil {
		return err
	}
	if pins, _ := req.Context().Value(mcpOAuthCIMDPinKey{}).(*mcpOAuthCIMDPinnedAddrs); pins != nil {
		pins.set(host, ips)
	}
	return nil
}

func resolveMCPOAuthCIMDFetchTarget(raw string) (string, []net.IP, error) {
	if !validMCPOAuthCIMDClientURL(raw) {
		return "", nil, ErrMCPOAuthCIMDInvalid
	}
	u, err := url.Parse(raw)
	if err != nil {
		return "", nil, ErrMCPOAuthCIMDInvalid
	}
	host := u.Hostname()
	ips, lookupErr := lookupMCPOAuthCIMDHost(host)
	if lookupErr != nil {
		return "", nil, lookupErr
	}
	if u.Scheme == "http" {
		// Loopback HTTP is allowed for local CIMD documents. Pin the resolved
		// addresses without requiring them to be public.
		return host, ips, nil
	}
	for _, ip := range ips {
		if !isMCPOAuthPublicIP(ip) {
			return "", nil, fmt.Errorf("%w: metadata host resolves to a non-public address", ErrMCPOAuthCIMDInvalid)
		}
	}
	return host, ips, nil
}

func lookupMCPOAuthCIMDHost(host string) ([]net.IP, error) {
	if ip := net.ParseIP(host); ip != nil {
		return []net.IP{ip}, nil
	}
	ips, err := mcpOAuthLookupIP(host)
	if err != nil || len(ips) == 0 {
		return nil, fmt.Errorf("%w: metadata host could not be resolved", ErrMCPOAuthCIMDInvalid)
	}
	return ips, nil
}

func newMCPOAuthCIMDPinnedAddrs() *mcpOAuthCIMDPinnedAddrs {
	return &mcpOAuthCIMDPinnedAddrs{addrs: make(map[string][]net.IP)}
}

func (p *mcpOAuthCIMDPinnedAddrs) set(host string, ips []net.IP) {
	if p == nil {
		return
	}
	copied := make([]net.IP, 0, len(ips))
	for _, ip := range ips {
		if ip == nil {
			continue
		}
		copied = append(copied, append(net.IP(nil), ip...))
	}
	p.mu.Lock()
	p.addrs[strings.ToLower(host)] = copied
	p.mu.Unlock()
}

func (p *mcpOAuthCIMDPinnedAddrs) get(host string) []net.IP {
	if p == nil {
		return nil
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	ips := p.addrs[strings.ToLower(host)]
	if len(ips) == 0 {
		return nil
	}
	copied := make([]net.IP, len(ips))
	copy(copied, ips)
	return copied
}

func mcpOAuthCIMDTransport(base http.RoundTripper) http.RoundTripper {
	if base == nil {
		base = http.DefaultTransport
	}
	transport, ok := base.(*http.Transport)
	if !ok {
		return base
	}
	cloned := transport.Clone()
	// Dial the metadata host directly so the pinned public addresses are used.
	cloned.Proxy = nil
	origDial := cloned.DialContext
	if origDial == nil && cloned.Dial != nil {
		origDial = func(ctx context.Context, network, addr string) (net.Conn, error) {
			return cloned.Dial(network, addr)
		}
	}
	if origDial == nil {
		dialer := &net.Dialer{Timeout: 30 * time.Second, KeepAlive: 30 * time.Second}
		origDial = dialer.DialContext
	}
	cloned.Dial = nil
	cloned.DialContext = func(ctx context.Context, network, addr string) (net.Conn, error) {
		return dialMCPOAuthCIMDPinned(ctx, network, addr, origDial)
	}
	return cloned
}

func dialMCPOAuthCIMDPinned(ctx context.Context, network, addr string, origDial func(context.Context, string, string) (net.Conn, error)) (net.Conn, error) {
	host, port, err := net.SplitHostPort(addr)
	if err != nil {
		return nil, err
	}
	pins, _ := ctx.Value(mcpOAuthCIMDPinKey{}).(*mcpOAuthCIMDPinnedAddrs)
	ips := pins.get(host)
	if len(ips) == 0 {
		return nil, fmt.Errorf("%w: metadata host has no pinned addresses", ErrMCPOAuthCIMDInvalid)
	}
	var lastErr error
	for _, ip := range ips {
		if ip == nil {
			continue
		}
		if !isMCPOAuthPublicIP(ip) && !ip.IsLoopback() {
			return nil, fmt.Errorf("%w: metadata host resolves to a non-public address", ErrMCPOAuthCIMDInvalid)
		}
		dialNetwork := network
		if network == "tcp" {
			if ip.To4() != nil {
				dialNetwork = "tcp4"
			} else {
				dialNetwork = "tcp6"
			}
		}
		conn, dialErr := origDial(ctx, dialNetwork, net.JoinHostPort(ip.String(), port))
		if dialErr == nil {
			return conn, nil
		}
		lastErr = dialErr
	}
	if lastErr == nil {
		lastErr = fmt.Errorf("%w: metadata host has no pinned addresses", ErrMCPOAuthCIMDInvalid)
	}
	return nil, lastErr
}

func isMCPOAuthPublicIP(ip net.IP) bool {
	if ip == nil {
		return false
	}
	if ip.IsLoopback() || ip.IsPrivate() || ip.IsLinkLocalUnicast() || ip.IsLinkLocalMulticast() || ip.IsMulticast() || ip.IsUnspecified() || ip.IsInterfaceLocalMulticast() {
		return false
	}
	if ip4 := ip.To4(); ip4 != nil {
		// Shared address space (RFC 6598), benchmarking, and documentation ranges.
		if ip4[0] == 100 && ip4[1] >= 64 && ip4[1] <= 127 {
			return false
		}
		if ip4[0] == 192 && ip4[1] == 0 && ip4[2] == 2 {
			return false
		}
		if ip4[0] == 198 && ip4[1] == 51 && ip4[2] == 100 {
			return false
		}
		if ip4[0] == 203 && ip4[1] == 0 && ip4[2] == 113 {
			return false
		}
		if ip4[0] >= 240 {
			return false
		}
	}
	return ip.IsGlobalUnicast()
}

func (s *mcpOAuthService) IssueTokens(ctx context.Context, grant MCPOAuthGrant) (string, string, error) {
	access, refresh, row := newMCPOAuthTokenRow(grant)
	if err := s.db(ctx).Create(&row).Error; err != nil {
		return "", "", err
	}
	return access, refresh, nil
}

func (s *mcpOAuthService) LookupAccessToken(ctx context.Context, raw string) (*model.MCPOAuthToken, error) {
	if raw == "" {
		return nil, ErrMCPOAuthTokenInvalid
	}
	var row model.MCPOAuthToken
	err := s.db(ctx).Where("token_hash = ?", hashMCPOAuthSecret(raw)).First(&row).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrMCPOAuthTokenInvalid
		}
		return nil, err
	}
	if row.Revoked || !row.ExpiresAt.After(time.Now()) {
		return nil, ErrMCPOAuthTokenInvalid
	}
	return &row, nil
}

func (s *mcpOAuthService) RefreshTokens(ctx context.Context, rawRefresh, clientID, resource string) (string, string, error) {
	if rawRefresh == "" {
		return "", "", ErrMCPOAuthTokenInvalid
	}
	var lastErr error
	for attempt := 0; attempt < 8; attempt++ {
		access, refresh, err := s.refreshTokensOnce(ctx, rawRefresh, clientID, resource)
		if err == nil || !isSQLiteLockError(err) {
			return access, refresh, err
		}
		lastErr = err
		time.Sleep(time.Duration(attempt+1) * 5 * time.Millisecond)
	}
	return "", "", lastErr
}

func (s *mcpOAuthService) refreshTokensOnce(ctx context.Context, rawRefresh, clientID, resource string) (string, string, error) {
	var access, refresh string
	var reuse bool
	err := s.withRefreshTx(ctx, func(tx *gorm.DB) error {
		var row model.MCPOAuthToken
		if err := dbdialect.LockForUpdate(tx).Where("refresh_token_hash = ?", hashMCPOAuthSecret(rawRefresh)).First(&row).Error; err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				return ErrMCPOAuthTokenInvalid
			}
			return err
		}
		if row.Revoked {
			if err := revokeMCPOAuthGrant(tx, row.UserID, row.ClientID); err != nil {
				return err
			}
			reuse = true
			return nil
		}
		if row.ClientID != clientID || row.Resource != resource {
			return ErrMCPOAuthTokenInvalid
		}
		if !row.RefreshExpiresAt.After(time.Now()) {
			return ErrMCPOAuthTokenInvalid
		}
		if err := assertMCPOAuthRefreshUser(ctx, tx, row.UserID); err != nil {
			return err
		}
		claimed, err := claimMCPOAuthRefresh(tx, row.ID)
		if err != nil {
			return err
		}
		if !claimed {
			if err := revokeMCPOAuthGrant(tx, row.UserID, row.ClientID); err != nil {
				return err
			}
			reuse = true
			return nil
		}
		var next model.MCPOAuthToken
		access, refresh, next = newMCPOAuthTokenRow(MCPOAuthGrant{
			UserID:         row.UserID,
			ClientID:       row.ClientID,
			OrganizationID: row.OrganizationID,
			Resource:       row.Resource,
			Scope:          row.Scope,
		})
		return tx.Create(&next).Error
	})
	if err != nil {
		return "", "", err
	}
	if reuse {
		return "", "", ErrMCPOAuthRefreshReuse
	}
	return access, refresh, nil
}

func (s *mcpOAuthService) withRefreshTx(ctx context.Context, fn func(tx *gorm.DB) error) error {
	dbConn := s.db(ctx)
	if dbConn.Dialector.Name() != "sqlite" {
		return dbConn.Transaction(fn)
	}
	return dbConn.Session(&gorm.Session{SkipDefaultTransaction: true}).Connection(func(conn *gorm.DB) error {
		tx := conn.Session(&gorm.Session{SkipDefaultTransaction: true})
		if err := tx.Exec("BEGIN IMMEDIATE").Error; err != nil {
			return err
		}
		if err := fn(tx); err != nil {
			_ = tx.Exec("ROLLBACK").Error
			return err
		}
		return tx.Exec("COMMIT").Error
	})
}

func isSQLiteLockError(err error) bool {
	if err == nil {
		return false
	}
	msg := strings.ToLower(err.Error())
	return strings.Contains(msg, "database is locked") ||
		strings.Contains(msg, "database table is locked") ||
		strings.Contains(msg, "deadlocked")
}

func assertMCPOAuthRefreshUser(ctx context.Context, tx *gorm.DB, userID string) error {
	if userID == "" {
		return ErrMCPOAuthTokenInvalid
	}
	var user model.User
	if err := tx.Where("resource_id = ?", userID).First(&user).Error; err != nil {
		return ErrMCPOAuthTokenInvalid
	}
	if user.Status != model.UserStatusActive || user.IsLocked() {
		return ErrMCPOAuthTokenInvalid
	}
	expired, err := middleware.MCPUserPasswordExpired(ctx, &user)
	if err != nil || expired {
		return ErrMCPOAuthTokenInvalid
	}
	return nil
}

func claimMCPOAuthRefresh(tx *gorm.DB, id uint) (bool, error) {
	res := tx.Model(&model.MCPOAuthToken{}).
		Where("id = ? AND revoked = ?", id, false).
		Update("revoked", true)
	if res.Error != nil {
		return false, res.Error
	}
	return res.RowsAffected == 1, nil
}

func (s *mcpOAuthService) RevokeToken(ctx context.Context, raw string) error {
	if raw == "" {
		return nil
	}
	hash := hashMCPOAuthSecret(raw)
	return s.db(ctx).Model(&model.MCPOAuthToken{}).
		Where("token_hash = ? OR refresh_token_hash = ?", hash, hash).
		Update("revoked", true).Error
}

func newMCPOAuthTokenRow(grant MCPOAuthGrant) (access, refresh string, row model.MCPOAuthToken) {
	access = util.GenerateRandomString(mcpOAuthTokenLen)
	refresh = util.GenerateRandomString(mcpOAuthTokenLen)
	now := time.Now()
	row = model.MCPOAuthToken{
		TokenHash:        hashMCPOAuthSecret(access),
		RefreshTokenHash: hashMCPOAuthSecret(refresh),
		UserID:           grant.UserID,
		ClientID:         grant.ClientID,
		OrganizationID:   grant.OrganizationID,
		Resource:         grant.Resource,
		Scope:            grant.Scope,
		ExpiresAt:        now.Add(mcpOAuthAccessTTL),
		RefreshExpiresAt: now.Add(mcpOAuthRefreshTTL),
	}
	return access, refresh, row
}

func revokeMCPOAuthGrant(tx *gorm.DB, userID, clientID string) error {
	return tx.Model(&model.MCPOAuthToken{}).
		Where("user_id = ? AND client_id = ? AND revoked = ?", userID, clientID, false).
		Update("revoked", true).Error
}

func (s *mcpOAuthService) CreateAuthorizationRequest(ctx context.Context, pending MCPOAuthPendingRequest) (string, error) {
	if pending.ClientID == "" || pending.RedirectURI == "" || pending.CodeChallenge == "" || pending.Resource == "" {
		return "", ErrMCPOAuthRequestInvalid
	}
	if pending.Scope == "" {
		pending.Scope = "mcp"
	}
	raw, err := json.Marshal(pending)
	if err != nil {
		return "", err
	}
	requestID := util.GenerateRandomString(mcpOAuthRequestIDLen)
	if err := GetEphemeralTokenService().Create(ctx, model.EphemeralTokenMCPOAuthRequest, requestID, string(raw), MCPOAuthRequestTTL); err != nil {
		return "", err
	}
	return requestID, nil
}

func (s *mcpOAuthService) GetAuthorizationRequest(ctx context.Context, requestID string) (*MCPOAuthPendingRequest, error) {
	if requestID == "" {
		return nil, ErrMCPOAuthRequestInvalid
	}
	if err := s.requireEphemeralPurpose(ctx, requestID, model.EphemeralTokenMCPOAuthRequest); err != nil {
		return nil, err
	}
	var pending MCPOAuthPendingRequest
	err := GetEphemeralTokenService().Mutate(ctx, requestID, func(payload string) (string, bool, error) {
		parsed, err := parseMCPOAuthPendingRequest(payload)
		if err != nil {
			return "", false, err
		}
		pending = *parsed
		return payload, false, nil
	})
	if err != nil {
		if errors.Is(err, ErrEphemeralTokenInvalidOrUsed) {
			return nil, ErrMCPOAuthRequestInvalid
		}
		return nil, err
	}
	return &pending, nil
}

func (s *mcpOAuthService) ConsumeAuthorizationRequest(ctx context.Context, requestID string) (*MCPOAuthPendingRequest, error) {
	if requestID == "" {
		return nil, ErrMCPOAuthRequestInvalid
	}
	if err := s.requireEphemeralPurpose(ctx, requestID, model.EphemeralTokenMCPOAuthRequest); err != nil {
		return nil, err
	}
	payload, err := GetEphemeralTokenService().ConsumeAndGetPayload(ctx, requestID)
	if err != nil {
		if errors.Is(err, ErrEphemeralTokenInvalidOrUsed) {
			return nil, ErrMCPOAuthRequestInvalid
		}
		return nil, err
	}
	return parseMCPOAuthPendingRequest(payload)
}

func (s *mcpOAuthService) requireEphemeralPurpose(ctx context.Context, raw string, purpose model.EphemeralTokenPurpose) error {
	var row model.EphemeralToken
	err := s.db(ctx).Where("token_hash = ? AND purpose = ? AND expires_at > ?", hashMCPOAuthSecret(raw), purpose, time.Now().UTC()).First(&row).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return ErrMCPOAuthRequestInvalid
		}
		return err
	}
	return nil
}

func (s *mcpOAuthService) CreateAuthorizationCode(ctx context.Context, payload MCPOAuthCodePayload) (string, error) {
	if payload.UserID == "" || payload.ClientID == "" || payload.RedirectURI == "" || payload.CodeChallenge == "" || payload.OrganizationID == "" || payload.Resource == "" {
		return "", ErrMCPOAuthRequestInvalid
	}
	if payload.Scope == "" {
		payload.Scope = "mcp"
	}
	raw, err := json.Marshal(payload)
	if err != nil {
		return "", err
	}
	code := util.GenerateRandomString(mcpOAuthCodeLen)
	if err := GetEphemeralTokenService().Create(ctx, model.EphemeralTokenMCPOAuthCode, code, string(raw), MCPOAuthCodeTTL); err != nil {
		return "", err
	}
	return code, nil
}

func parseMCPOAuthPendingRequest(payload string) (*MCPOAuthPendingRequest, error) {
	var pending MCPOAuthPendingRequest
	if err := json.Unmarshal([]byte(payload), &pending); err != nil {
		return nil, ErrMCPOAuthRequestInvalid
	}
	if pending.ClientID == "" || pending.RedirectURI == "" || pending.CodeChallenge == "" || pending.Resource == "" {
		return nil, ErrMCPOAuthRequestInvalid
	}
	if pending.Scope == "" {
		pending.Scope = "mcp"
	}
	return &pending, nil
}

// MCPOAuthRedirectURIAllowed reports whether redirectURI exactly matches one of the client's registered URIs.
func MCPOAuthRedirectURIAllowed(redirectURI string, registered []string) bool {
	if redirectURI == "" || !ValidMCPOAuthRedirectURI(redirectURI) {
		return false
	}
	for _, allowed := range registered {
		if allowed == redirectURI {
			return true
		}
	}
	return false
}
