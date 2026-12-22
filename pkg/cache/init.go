package cache

import (
	"context"
	"encoding/json"
	"sync"
	"time"

	"github.com/sven-victor/ez-console/pkg/config"
	"github.com/sven-victor/ez-console/pkg/model"
)

const (
	defaultGCInterval = time.Minute
	// Sessions are security-sensitive so we use a short TTL; EventBus
	// invalidation brings the inconsistency window down to sub-second for
	// normal operations.  The short TTL is the fallback for when an
	// invalidation event is lost.
	sessionCacheTTL        = 45 * time.Second
	roleCacheTTL           = 10 * time.Minute
	settingCacheTTL        = 10 * time.Minute
	orgCacheTTL            = 10 * time.Minute
	serviceAccountCacheTTL = 10 * time.Minute
	rateLimitRulesCacheTTL = 10 * time.Minute
)

// Logical cache names used in cache.invalidate events.
const (
	CacheNameSessions        = "sessions"
	CacheNameRoles           = "roles"
	CacheNameSettings        = "settings"
	CacheNameAllSettings     = "all_settings"
	CacheNameOrganizations   = "organizations"
	CacheNameServiceAccounts = "service_accounts"
	CacheNameRateLimitRules  = "rate_limit_rules"
	// CacheNameMCPServers is the per-account, per-organization MCP server snapshot
	// (authorized tools). Key: "<accountID>:<organizationID>". Invalidating an
	// account ID drops every organization entry for that account. Key "*" clears every entry.
	CacheNameMCPServers = "mcp_servers"
)

// Global cache instances, initialised by Init.
var (
	// Sessions is a typed L1 cache for authenticated sessions (hot path).
	// Key: tokenHash (sha256 hex of the raw JWT), Value: CachedSession.
	// Truth source: t_session / t_user / t_user_roles / t_role.
	Sessions *TypedCache[CachedSession]

	// Roles caches full Role objects (with Permissions & AIToolPermissions).
	// Key: roleID (ResourceID), Value: model.Role. Truth source: t_role.
	Roles *TypedCache[model.Role]

	// Settings caches individual system settings by key.
	// Truth source: t_setting.
	Settings *TypedCache[model.Setting]

	// AllSettings caches the full settings list under a single key.
	// Truth source: t_setting.
	AllSettings *TypedCache[[]model.Setting]

	// Organizations caches Organization objects by resource_id.
	// Truth source: t_organization.
	Organizations *TypedCache[model.Organization]

	// ServiceAccounts caches service account auth data (status, policy,
	// role IDs) by resource_id. Full Role objects are loaded via Roles cache.
	// Truth source: t_service_account / service_account_roles.
	ServiceAccounts *TypedCache[CachedServiceAccount]

	// RateLimitRules caches all DB rate-limit policy rows under a single key.
	// Truth source: t_rate_limit_rule.
	RateLimitRules *TypedCache[[]model.RateLimitRule]
)

// logicalCache is a process-local cache that supports keyed invalidation and
// the site-wide Clear/GC hooks.
type logicalCache interface {
	CacheInterface
	InvalidateByKey(ctx context.Context, key string)
}

// logicalNameToCache maps the logical cache name used in invalidation events
// to the concrete cache instance so that the EventBus subscriber can perform
// targeted invalidation by key.
var (
	logicalNameMu         sync.RWMutex
	logicalNameToCache    = map[string]logicalCache{}
	externalLogicalCaches = map[string]logicalCache{}
)

// RegisterLogicalCache makes a cache created outside Init addressable by
// PublishInvalidate and keeps it registered across later Init calls.
// The cache must already be registered for Clear/GC, or it is registered here
// under "logical:<name>".
func RegisterLogicalCache(name string, c logicalCache) {
	if name == "" || c == nil {
		return
	}
	logicalNameMu.Lock()
	defer logicalNameMu.Unlock()
	if logicalNameToCache == nil {
		logicalNameToCache = map[string]logicalCache{}
	}
	if externalLogicalCaches == nil {
		externalLogicalCaches = map[string]logicalCache{}
	}
	logicalNameToCache[name] = c
	externalLogicalCaches[name] = c
	RegisterCache("logical:"+name, c)
}

// invalidatePublishHook, when set, is called after a local cache invalidation
// so the caller can broadcast a cache.invalidate event to other cluster nodes.
// It is set once at startup via SetInvalidatePublishHook.
var invalidatePublishHook func(ctx context.Context, cacheName, key string)

// SetInvalidatePublishHook registers the EventBus publish callback.  Call this
// once during server startup after the EventBus has been initialised.
func SetInvalidatePublishHook(fn func(ctx context.Context, cacheName, key string)) {
	invalidatePublishHook = fn
}

var rateLimitInvalidateHook func()

// SetRateLimitInvalidateHook is called when rate-limit policy cache is flushed
// so the in-process compiled RuleSet is dropped.
func SetRateLimitInvalidateHook(fn func()) {
	rateLimitInvalidateHook = fn
}

// PublishInvalidate deletes a key from the named local cache AND calls the
// registered publish hook so that all cluster nodes evict the same entry.
// Use this everywhere instead of calling cache.X.Delete directly when the
// change should propagate across nodes.
func PublishInvalidate(ctx context.Context, cacheName, key string) {
	InvalidateByKey(ctx, cacheName, key)
	if cacheName == CacheNameRateLimitRules && rateLimitInvalidateHook != nil {
		rateLimitInvalidateHook()
	}
	if invalidatePublishHook != nil {
		invalidatePublishHook(ctx, cacheName, key)
	}
}

// Init creates the in-memory L1 caches and wires up the global instances.
// The external L2 cache (DB-backed / Redis-backed) is no longer used; all
// caches are pure in-process L1.  Cross-node invalidation is handled via the
// EventBus (see RegisterCacheInvalidationHandler).
// Must be called once at startup before any cache access.
func Init(_ *config.CacheConfig, session DBSessionFunc) error {
	ResetCacheRegistry()
	if session != nil {
		SetSessionActivityDB(session)
		StartSessionLastActiveFlusher()
	}

	Sessions = NewTypedCache[CachedSession]("session:", sessionCacheTTL, nil, defaultGCInterval)
	Roles = NewTypedCache[model.Role]("role:", roleCacheTTL, nil, defaultGCInterval)
	Settings = NewTypedCache[model.Setting]("setting:", settingCacheTTL, nil, defaultGCInterval)
	AllSettings = NewTypedCache[[]model.Setting]("all_settings:", settingCacheTTL, nil, defaultGCInterval)
	Organizations = NewTypedCache[model.Organization]("org:", orgCacheTTL, nil, defaultGCInterval)
	ServiceAccounts = NewTypedCache[CachedServiceAccount]("sa:", serviceAccountCacheTTL, nil, defaultGCInterval)
	RateLimitRules = NewTypedCache[[]model.RateLimitRule]("rl_rules:", rateLimitRulesCacheTTL, nil, defaultGCInterval)

	logicalNameMu.Lock()
	logicalNameToCache = map[string]logicalCache{
		CacheNameSessions:        Sessions,
		CacheNameRoles:           Roles,
		CacheNameSettings:        Settings,
		CacheNameAllSettings:     AllSettings,
		CacheNameOrganizations:   Organizations,
		CacheNameServiceAccounts: ServiceAccounts,
		CacheNameRateLimitRules:  RateLimitRules,
	}
	externalNames := make([]string, 0, len(externalLogicalCaches))
	externalCaches := make([]logicalCache, 0, len(externalLogicalCaches))
	for name, c := range externalLogicalCaches {
		logicalNameToCache[name] = c
		externalNames = append(externalNames, name)
		externalCaches = append(externalCaches, c)
	}
	logicalNameMu.Unlock()
	// ResetCacheRegistry above dropped caches registered before Init.
	for i, c := range externalCaches {
		RegisterCache("logical:"+externalNames[i], c)
	}
	return nil
}

// InvalidateByKey deletes a single key from the named logical cache.
// key == "*" clears the entire cache.
func InvalidateByKey(ctx context.Context, cacheName, key string) {
	logicalNameMu.RLock()
	c, ok := logicalNameToCache[cacheName]
	logicalNameMu.RUnlock()
	if !ok {
		return
	}
	c.InvalidateByKey(ctx, key)
}

// InvalidateMCPServer drops one account's cached MCP servers on every node.
// accountID is the service account ID or the user ID. Organization-specific
// cache keys are "<accountID>:<organizationID>", so account invalidation must
// drop every organization entry for that account.
func InvalidateMCPServer(ctx context.Context, accountID string) {
	if accountID == "" {
		return
	}
	PublishInvalidate(ctx, CacheNameMCPServers, accountID)
}

// InvalidateAllMCPServers drops every cached MCP server on every node.
// Role permission changes affect every account that already snapshotted tools.
func InvalidateAllMCPServers(ctx context.Context) {
	PublishInvalidate(ctx, CacheNameMCPServers, "*")
}

// HandleCacheInvalidateEvent is the EventBus subscriber for "cache.invalidate"
// events.  It parses the JSON payload and calls InvalidateByKey.
func HandleCacheInvalidateEvent(payload []byte) {
	var p struct {
		CacheName string `json:"cache_name"`
		Key       string `json:"key"`
	}
	if err := json.Unmarshal(payload, &p); err != nil {
		return
	}
	InvalidateByKey(context.Background(), p.CacheName, p.Key)
	if p.CacheName == CacheNameRateLimitRules && rateLimitInvalidateHook != nil {
		rateLimitInvalidateHook()
	}
}
