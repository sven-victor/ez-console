package cache

import (
	"context"
	"errors"
	"testing"
	"time"
)

func TestInvalidateMCPServerAndSiteClear(t *testing.T) {
	ctx := context.Background()
	servers := NewTypedCache[string]("mcp_server_test:", time.Minute, nil, time.Minute)
	RegisterLogicalCache(CacheNameMCPServers, servers)

	if err := servers.Set(ctx, "sa-1", "old"); err != nil {
		t.Fatal(err)
	}
	if err := servers.Set(ctx, "user-1", "keep"); err != nil {
		t.Fatal(err)
	}

	InvalidateMCPServer(ctx, "sa-1")
	if _, err := servers.Get(ctx, "sa-1"); !errors.Is(err, ErrCacheMiss) {
		t.Fatalf("service account MCP server should be dropped, got %v", err)
	}
	if got, err := servers.Get(ctx, "user-1"); err != nil || got != "keep" {
		t.Fatalf("other account should stay cached, got %q %v", got, err)
	}

	InvalidateMCPServer(ctx, "")
	if got, err := servers.Get(ctx, "user-1"); err != nil || got != "keep" {
		t.Fatalf("empty account id should not clear the cache, got %q %v", got, err)
	}

	InvalidateAllMCPServers(ctx)
	if _, err := servers.Get(ctx, "user-1"); !errors.Is(err, ErrCacheMiss) {
		t.Fatalf("role change should drop every MCP server, got %v", err)
	}

	if err := servers.Set(ctx, "sa-2", "again"); err != nil {
		t.Fatal(err)
	}
	if err := Init(nil, nil); err != nil {
		t.Fatal(err)
	}
	if err := servers.Set(ctx, "sa-2", "again"); err != nil {
		t.Fatal(err)
	}
	if err := ClearSiteCache(ctx); err != nil {
		t.Fatal(err)
	}
	if _, err := servers.Get(ctx, "sa-2"); !errors.Is(err, ErrCacheMiss) {
		t.Fatalf("site cache clear should drop MCP servers, got %v", err)
	}
}
