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
	"strings"
	"time"

	"gorm.io/gorm"
)

const sqliteLockRetryAttempts = 8

// IsLockError reports whether err is a SQLite busy or locked failure.
func IsLockError(err error) bool {
	if err == nil {
		return false
	}
	msg := strings.ToLower(err.Error())
	return strings.Contains(msg, "database is locked") ||
		strings.Contains(msg, "database table is locked") ||
		strings.Contains(msg, "deadlocked")
}

// Transaction runs fn in a transaction. SQLite uses BEGIN IMMEDIATE so a
// read-then-write transaction takes the write lock before the first SELECT.
// Lock errors are retried briefly because SQLite allows only one writer.
func Transaction(dbConn *gorm.DB, fn func(tx *gorm.DB) error) error {
	var lastErr error
	for attempt := 0; attempt < sqliteLockRetryAttempts; attempt++ {
		err := runTransaction(dbConn, fn)
		if err == nil || !IsLockError(err) {
			return err
		}
		lastErr = err
		time.Sleep(time.Duration(attempt+1) * 5 * time.Millisecond)
	}
	return lastErr
}

func runTransaction(dbConn *gorm.DB, fn func(tx *gorm.DB) error) error {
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
