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

package dialect

import (
	"errors"
	"fmt"
	"sync"
	"testing"
	"time"

	"github.com/glebarez/sqlite"
	"gorm.io/gorm"
)

func TestIsLockError(t *testing.T) {
	if IsLockError(nil) {
		t.Fatal("nil error must not be a lock error")
	}
	if !IsLockError(errors.New("database is locked (5) (SQLITE_BUSY)")) {
		t.Fatal("SQLITE_BUSY must be a lock error")
	}
	if IsLockError(errors.New("record not found")) {
		t.Fatal("unrelated error must not be a lock error")
	}
}

func TestSQLiteImmediateTransactionSerializesWriters(t *testing.T) {
	dsn := fmt.Sprintf("file:dialect-tx-%d?mode=memory&cache=shared&_pragma=busy_timeout(5000)", time.Now().UnixNano())
	dbConn, err := gorm.Open(sqlite.Open(dsn), &gorm.Config{})
	if err != nil {
		t.Fatal(err)
	}
	sqlDB, err := dbConn.DB()
	if err != nil {
		t.Fatal(err)
	}
	sqlDB.SetMaxOpenConns(4)
	if err := dbConn.Exec("CREATE TABLE items (id INTEGER PRIMARY KEY, n INTEGER)").Error; err != nil {
		t.Fatal(err)
	}
	if err := dbConn.Exec("INSERT INTO items (id, n) VALUES (1, 0)").Error; err != nil {
		t.Fatal(err)
	}

	var wg sync.WaitGroup
	errCh := make(chan error, 8)
	for i := 0; i < 8; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			errCh <- Transaction(dbConn, func(tx *gorm.DB) error {
				var n int
				if err := tx.Raw("SELECT n FROM items WHERE id = 1").Scan(&n).Error; err != nil {
					return err
				}
				return tx.Exec("UPDATE items SET n = ? WHERE id = 1", n+1).Error
			})
		}()
	}
	wg.Wait()
	close(errCh)
	for err := range errCh {
		if err != nil {
			t.Fatalf("transaction failed: %v", err)
		}
	}
	var n int
	if err := dbConn.Raw("SELECT n FROM items WHERE id = 1").Scan(&n).Error; err != nil {
		t.Fatal(err)
	}
	if n != 8 {
		t.Fatalf("n = %d, want 8", n)
	}
}
