package service

import (
	"fmt"
	"sync"
	"testing"
	"time"

	"github.com/glebarez/sqlite"
	"github.com/sven-victor/ez-console/pkg/model"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

func setupActivatedSkillDB(t *testing.T) *gorm.DB {
	t.Helper()
	dsn := fmt.Sprintf("file:activated-skill-%d?mode=memory&cache=shared&_pragma=busy_timeout(5000)", time.Now().UnixNano())
	gdb, err := gorm.Open(sqlite.Open(dsn), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Silent),
	})
	if err != nil {
		t.Fatal(err)
	}
	sqlDB, err := gdb.DB()
	if err != nil {
		t.Fatal(err)
	}
	sqlDB.SetMaxOpenConns(8)
	t.Cleanup(func() { _ = sqlDB.Close() })
	if err := gdb.AutoMigrate(&model.AIChatSession{}); err != nil {
		t.Fatal(err)
	}
	return gdb
}

func createActivatedSkillSession(t *testing.T, gdb *gorm.DB) *model.AIChatSession {
	t.Helper()
	session := model.NewAIChatSession("org-1", "user-1", "chat", "model-1", false)
	if err := gdb.Create(session).Error; err != nil {
		t.Fatal(err)
	}
	return session
}

func loadActivatedSkillIDs(t *testing.T, gdb *gorm.DB, sessionID string) []string {
	t.Helper()
	var session model.AIChatSession
	if err := gdb.Where("resource_id = ?", sessionID).First(&session).Error; err != nil {
		t.Fatal(err)
	}
	return session.ActivatedSkillIDs
}

func TestAppendSessionActivatedSkillKeepsOrderAndDeduplicates(t *testing.T) {
	gdb := setupActivatedSkillDB(t)
	session := createActivatedSkillSession(t, gdb)

	if err := appendSessionActivatedSkill(gdb, "org-1", "user-1", session.ResourceID, "skill-a"); err != nil {
		t.Fatal(err)
	}
	if err := appendSessionActivatedSkill(gdb, "org-1", "user-1", session.ResourceID, "skill-b"); err != nil {
		t.Fatal(err)
	}
	if err := appendSessionActivatedSkill(gdb, "org-1", "user-1", session.ResourceID, "skill-a"); err != nil {
		t.Fatal(err)
	}
	if err := appendSessionActivatedSkill(gdb, "org-1", "user-1", session.ResourceID, ""); err != nil {
		t.Fatal(err)
	}

	got := loadActivatedSkillIDs(t, gdb, session.ResourceID)
	if len(got) != 2 || got[0] != "skill-a" || got[1] != "skill-b" {
		t.Fatalf("activated skill ids = %#v", got)
	}
}

func TestAppendSessionActivatedSkillConcurrentKeepsAllIDs(t *testing.T) {
	gdb := setupActivatedSkillDB(t)
	session := createActivatedSkillSession(t, gdb)

	const n = 24
	var wg sync.WaitGroup
	errCh := make(chan error, n)
	for i := 0; i < n; i++ {
		wg.Add(1)
		go func(i int) {
			defer wg.Done()
			skillID := fmt.Sprintf("skill-%02d", i)
			errCh <- appendSessionActivatedSkill(gdb, "org-1", "user-1", session.ResourceID, skillID)
		}(i)
	}
	wg.Wait()
	close(errCh)
	for err := range errCh {
		if err != nil {
			t.Fatal(err)
		}
	}

	got := loadActivatedSkillIDs(t, gdb, session.ResourceID)
	seen := make(map[string]struct{}, len(got))
	for _, id := range got {
		if _, ok := seen[id]; ok {
			t.Fatalf("duplicate skill id %q in %#v", id, got)
		}
		seen[id] = struct{}{}
	}
	if len(got) != n {
		t.Fatalf("got %d activated skills, want %d: %#v", len(got), n, got)
	}
	for i := 0; i < n; i++ {
		skillID := fmt.Sprintf("skill-%02d", i)
		if _, ok := seen[skillID]; !ok {
			t.Fatalf("missing %s in %#v", skillID, got)
		}
	}
}

func TestAppendSessionActivatedSkillConcurrentSameIDStoresOnce(t *testing.T) {
	gdb := setupActivatedSkillDB(t)
	session := createActivatedSkillSession(t, gdb)

	const n = 16
	var wg sync.WaitGroup
	errCh := make(chan error, n)
	for i := 0; i < n; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			errCh <- appendSessionActivatedSkill(gdb, "org-1", "user-1", session.ResourceID, "skill-same")
		}()
	}
	wg.Wait()
	close(errCh)
	for err := range errCh {
		if err != nil {
			t.Fatal(err)
		}
	}

	got := loadActivatedSkillIDs(t, gdb, session.ResourceID)
	if len(got) != 1 || got[0] != "skill-same" {
		t.Fatalf("activated skill ids = %#v", got)
	}
}
