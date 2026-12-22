package mcpapi

import (
	"context"
	"errors"
	"testing"

	"github.com/modelcontextprotocol/go-sdk/mcp"
	"github.com/sven-victor/ez-console/pkg/cache"
)

func TestMCPServerCacheInvalidation(t *testing.T) {
	ctrl := NewMCPController(nil)
	ctx := context.Background()
	server := mcp.NewServer(&mcp.Implementation{Name: "test", Version: "0"}, nil)

	if err := ctrl.serverCache.Set(ctx, mcpServerCacheKey("sa-1", "org-a", ""), server); err != nil {
		t.Fatal(err)
	}
	if err := ctrl.serverCache.Set(ctx, mcpServerCacheKey("sa-1", "org-b", ""), server); err != nil {
		t.Fatal(err)
	}
	if err := ctrl.serverCache.Set(ctx, mcpServerCacheKey("sa-keep", "org-a", ""), server); err != nil {
		t.Fatal(err)
	}
	cache.InvalidateMCPServer(ctx, "sa-1")
	if _, err := ctrl.serverCache.Get(ctx, mcpServerCacheKey("sa-1", "org-a", "")); !errors.Is(err, cache.ErrCacheMiss) {
		t.Fatalf("account invalidation should drop the MCP server, got %v", err)
	}
	if _, err := ctrl.serverCache.Get(ctx, mcpServerCacheKey("sa-1", "org-b", "")); !errors.Is(err, cache.ErrCacheMiss) {
		t.Fatalf("account invalidation should drop every organization server, got %v", err)
	}
	if _, err := ctrl.serverCache.Get(ctx, mcpServerCacheKey("sa-keep", "org-a", "")); err != nil {
		t.Fatalf("other account should stay cached, got %v", err)
	}

	if err := ctrl.serverCache.Set(ctx, mcpServerCacheKey("sa-2", "org-a", ""), server); err != nil {
		t.Fatal(err)
	}
	cache.InvalidateAllMCPServers(ctx)
	if _, err := ctrl.serverCache.Get(ctx, mcpServerCacheKey("sa-2", "org-a", "")); !errors.Is(err, cache.ErrCacheMiss) {
		t.Fatalf("full invalidation should drop the MCP server, got %v", err)
	}

	if err := ctrl.serverCache.Set(ctx, mcpServerCacheKey("sa-3", "org-a", ""), server); err != nil {
		t.Fatal(err)
	}
	if err := cache.ClearSiteCache(ctx); err != nil {
		t.Fatal(err)
	}
	if _, err := ctrl.serverCache.Get(ctx, mcpServerCacheKey("sa-3", "org-a", "")); !errors.Is(err, cache.ErrCacheMiss) {
		t.Fatalf("site cache clear should drop the MCP server, got %v", err)
	}

	if err := ctrl.serverCache.Set(ctx, mcpServerCacheKey("user-1", "org-a", "grant-1"), server); err != nil {
		t.Fatal(err)
	}
	if err := ctrl.serverCache.Set(ctx, mcpServerCacheKey("user-1", "org-a", "grant-2"), server); err != nil {
		t.Fatal(err)
	}
	cache.InvalidateMCPServer(ctx, "user-1")
	if _, err := ctrl.serverCache.Get(ctx, mcpServerCacheKey("user-1", "org-a", "grant-1")); !errors.Is(err, cache.ErrCacheMiss) {
		t.Fatalf("account invalidation should drop grant servers, got %v", err)
	}
	if _, err := ctrl.serverCache.Get(ctx, mcpServerCacheKey("user-1", "org-a", "grant-2")); !errors.Is(err, cache.ErrCacheMiss) {
		t.Fatalf("account invalidation should drop every grant server, got %v", err)
	}
}
