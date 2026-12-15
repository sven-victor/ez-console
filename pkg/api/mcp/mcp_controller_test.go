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

	if err := ctrl.serverCache.Set(ctx, "sa-1", server); err != nil {
		t.Fatal(err)
	}
	cache.InvalidateMCPServer(ctx, "sa-1")
	if _, err := ctrl.serverCache.Get(ctx, "sa-1"); !errors.Is(err, cache.ErrCacheMiss) {
		t.Fatalf("account invalidation should drop the MCP server, got %v", err)
	}

	if err := ctrl.serverCache.Set(ctx, "sa-2", server); err != nil {
		t.Fatal(err)
	}
	cache.InvalidateAllMCPServers(ctx)
	if _, err := ctrl.serverCache.Get(ctx, "sa-2"); !errors.Is(err, cache.ErrCacheMiss) {
		t.Fatalf("full invalidation should drop the MCP server, got %v", err)
	}

	if err := ctrl.serverCache.Set(ctx, "sa-3", server); err != nil {
		t.Fatal(err)
	}
	if err := cache.ClearSiteCache(ctx); err != nil {
		t.Fatal(err)
	}
	if _, err := ctrl.serverCache.Get(ctx, "sa-3"); !errors.Is(err, cache.ErrCacheMiss) {
		t.Fatalf("site cache clear should drop the MCP server, got %v", err)
	}
}
