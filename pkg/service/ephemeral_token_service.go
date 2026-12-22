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
	"errors"
	"fmt"
	"os"
	"time"

	"github.com/go-kit/log/level"
	"github.com/sven-victor/ez-console/pkg/db"
	dbdialect "github.com/sven-victor/ez-console/pkg/db/dialect"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-utils/log"
	"github.com/sven-victor/ez-utils/safe"
	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

// ErrEphemeralTokenInvalidOrUsed is returned when a token cannot be consumed
// because it does not exist, has already been used, or has expired.
var ErrEphemeralTokenInvalidOrUsed = errors.New("token is invalid, expired, or already used")

// EphemeralTokenService manages short-lived, one-time-use tokens backed by
// the t_ephemeral_token table so that they work correctly across multiple
// backend instances.
type EphemeralTokenService interface {
	// Create stores a new ephemeral token.  The raw token value is hashed
	// before storage; only the hash is persisted.  The payload is encrypted
	// with the application encrypt-key before being stored.
	Create(ctx context.Context, purpose model.EphemeralTokenPurpose, token, payload string, ttl time.Duration) error

	// ConsumeAndGetPayload atomically validates and consumes the token.
	// Returns ErrEphemeralTokenInvalidOrUsed when the token does not exist,
	// has already been consumed, or has expired.  On success the decrypted
	// payload is returned and the token is irrevocably deleted.
	ConsumeAndGetPayload(ctx context.Context, token string) (string, error)

	// DeleteExpired removes all expired tokens for a given purpose (or all
	// purposes when purpose is empty).  Intended to be called from a
	// leader-only cleanup job.
	DeleteExpired(ctx context.Context, purpose model.EphemeralTokenPurpose) error

	// Latest returns the newest unexpired token for purpose and subject.
	// Returns gorm.ErrRecordNotFound when none exists.
	Latest(ctx context.Context, purpose model.EphemeralTokenPurpose, subject string) (*model.EphemeralToken, error)

	// Replace deletes unexpired and expired tokens for purpose and subject, then stores a new one.
	// Subject must be non-empty. Other purposes and empty subjects are left alone.
	Replace(ctx context.Context, purpose model.EphemeralTokenPurpose, subject, token, payload string, ttl time.Duration) error

	// ReserveSubject inserts one unexpired row for purpose and subject when none exists.
	// acquired is false when an unexpired row is already present.
	ReserveSubject(ctx context.Context, purpose model.EphemeralTokenPurpose, subject string, ttl time.Duration) (acquired bool, err error)

	// ReleaseSubject deletes every row for purpose and subject, including expired ones.
	ReleaseSubject(ctx context.Context, purpose model.EphemeralTokenPurpose, subject string) error

	// Mutate locks the unexpired token and applies fn to its decrypted payload.
	// A nil error from fn commits: consume deletes the row, otherwise updated replaces the payload.
	// A non-nil error from fn rolls the transaction back and leaves the row unchanged.
	Mutate(ctx context.Context, token string, fn func(payload string) (updated string, consume bool, err error)) error

	// GetPayload returns the decrypted payload of an unexpired token without writing.
	GetPayload(ctx context.Context, token string) (string, error)
}

type ephemeralTokenService struct {
	session func(context.Context) *gorm.DB
}

func (s *ephemeralTokenService) db(ctx context.Context) *gorm.DB {
	if s != nil && s.session != nil {
		return s.session(ctx)
	}
	return db.Session(ctx)
}

var globalEphemeralTokenService EphemeralTokenService = &ephemeralTokenService{}

// GetEphemeralTokenService returns the global EphemeralTokenService.
func GetEphemeralTokenService() EphemeralTokenService {
	return globalEphemeralTokenService
}

func hashToken(token string) string {
	h := sha256.Sum256([]byte(token))
	return fmt.Sprintf("%x", h)
}

func (s *ephemeralTokenService) Create(ctx context.Context, purpose model.EphemeralTokenPurpose, token, payload string, ttl time.Duration) error {
	encKey := os.Getenv(safe.SecretEnvName)
	encPayload := safe.NewEncryptedString(payload, encKey).String()

	row := model.EphemeralToken{
		Purpose:   purpose,
		TokenHash: hashToken(token),
		Payload:   encPayload,
		ExpiresAt: time.Now().UTC().Add(ttl),
	}
	return s.db(ctx).
		Clauses(clause.OnConflict{DoNothing: true}).
		Create(&row).Error
}

// ConsumeAndGetPayload uses a dialect-appropriate atomic consume strategy.
//
// For PostgreSQL: a single DELETE ... RETURNING is used for maximum atomicity.
// For MySQL / SQLite: a single-transaction SELECT FOR UPDATE + DELETE.
//
// In both cases RowsAffected == 1 (or one returned row) is the sole winner.
func (s *ephemeralTokenService) ConsumeAndGetPayload(ctx context.Context, token string) (string, error) {
	hash := hashToken(token)
	dbConn := s.db(ctx)

	switch dbConn.Dialector.Name() {
	case "postgres":
		return s.consumePostgres(ctx, dbConn, hash)
	default:
		return s.consumeDefault(ctx, dbConn, hash)
	}
}

func (s *ephemeralTokenService) consumePostgres(ctx context.Context, dbConn *gorm.DB, hash string) (string, error) {
	var rows []model.EphemeralToken
	res := dbConn.Raw(
		"DELETE FROM t_ephemeral_token WHERE token_hash = ? AND expires_at > NOW() AND deleted_at IS NULL RETURNING *",
		hash,
	).Scan(&rows)
	if res.Error != nil {
		return "", res.Error
	}
	if len(rows) == 0 {
		return "", ErrEphemeralTokenInvalidOrUsed
	}
	return decryptPayload(rows[0].Payload)
}

func (s *ephemeralTokenService) consumeDefault(ctx context.Context, dbConn *gorm.DB, hash string) (string, error) {
	logger := log.GetContextLogger(ctx)
	var payload string
	err := dbdialect.Transaction(dbConn, func(tx *gorm.DB) error {
		var row model.EphemeralToken
		// SELECT FOR UPDATE to serialise concurrent consume attempts.
		level.Debug(logger).Log("msg", "Consuming ephemeral token")
		if err := dbdialect.LockForUpdate(tx).
			Where("token_hash = ? AND expires_at > ?", hash, dbdialect.Now(tx)).
			First(&row).Error; err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				return ErrEphemeralTokenInvalidOrUsed
			}
			return err
		}
		// Hard-delete so the unique index is freed and it cannot be replayed.
		res := tx.Unscoped().Delete(&row)
		if res.Error != nil {
			return res.Error
		}
		if res.RowsAffected == 0 {
			return ErrEphemeralTokenInvalidOrUsed
		}
		var err error
		payload, err = decryptPayload(row.Payload)
		return err
	})
	return payload, err
}

func decryptPayload(encPayload string) (string, error) {
	encKey := os.Getenv(safe.SecretEnvName)
	s := safe.NewEncryptedString(encPayload, encKey)
	raw, err := s.UnsafeString()
	if err != nil {
		return "", fmt.Errorf("failed to decrypt ephemeral token payload: %w", err)
	}
	return raw, nil
}

func (s *ephemeralTokenService) DeleteExpired(ctx context.Context, purpose model.EphemeralTokenPurpose) error {
	dbConn := s.db(ctx)
	q := dbConn.Unscoped().
		Where("expires_at < ?", dbdialect.Now(dbConn))
	if purpose != "" {
		q = q.Where("purpose = ?", purpose)
	}
	return q.Delete(&model.EphemeralToken{}).Error
}

func (s *ephemeralTokenService) Latest(ctx context.Context, purpose model.EphemeralTokenPurpose, subject string) (*model.EphemeralToken, error) {
	var row model.EphemeralToken
	err := s.db(ctx).
		Where("purpose = ? AND subject = ? AND expires_at > ?", purpose, subject, time.Now().UTC()).
		Order("created_at DESC").
		First(&row).Error
	if err != nil {
		return nil, err
	}
	return &row, nil
}

func (s *ephemeralTokenService) ReserveSubject(ctx context.Context, purpose model.EphemeralTokenPurpose, subject string, ttl time.Duration) (bool, error) {
	if subject == "" {
		return false, errors.New("ephemeral token subject is required")
	}
	acquired := false
	err := dbdialect.Transaction(s.db(ctx), func(tx *gorm.DB) error {
		now := time.Now().UTC()
		var row model.EphemeralToken
		err := dbdialect.LockForUpdate(tx).
			Where("purpose = ? AND subject = ? AND expires_at > ?", purpose, subject, now).
			Order("created_at DESC").
			First(&row).Error
		if err == nil {
			return nil
		}
		if !errors.Is(err, gorm.ErrRecordNotFound) {
			return err
		}
		if err := tx.Unscoped().Where("purpose = ? AND subject = ?", purpose, subject).Delete(&model.EphemeralToken{}).Error; err != nil {
			return err
		}
		encKey := os.Getenv(safe.SecretEnvName)
		row = model.EphemeralToken{
			Purpose:   purpose,
			Subject:   subject,
			TokenHash: hashToken(string(purpose) + ":" + subject),
			Payload:   safe.NewEncryptedString("{}", encKey).String(),
			ExpiresAt: now.Add(ttl),
		}
		if err := tx.Create(&row).Error; err != nil {
			var existing model.EphemeralToken
			if qErr := tx.Where("purpose = ? AND subject = ? AND expires_at > ?", purpose, subject, time.Now().UTC()).First(&existing).Error; qErr == nil {
				return nil
			}
			return err
		}
		acquired = true
		return nil
	})
	if err != nil {
		return false, err
	}
	return acquired, nil
}

func (s *ephemeralTokenService) ReleaseSubject(ctx context.Context, purpose model.EphemeralTokenPurpose, subject string) error {
	return s.db(ctx).Unscoped().
		Where("purpose = ? AND subject = ?", purpose, subject).
		Delete(&model.EphemeralToken{}).Error
}

func (s *ephemeralTokenService) GetPayload(ctx context.Context, token string) (string, error) {
	var row model.EphemeralToken
	err := s.db(ctx).
		Where("token_hash = ? AND expires_at > ?", hashToken(token), time.Now().UTC()).
		First(&row).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return "", ErrEphemeralTokenInvalidOrUsed
		}
		return "", err
	}
	return decryptPayload(row.Payload)
}

func (s *ephemeralTokenService) Mutate(ctx context.Context, token string, fn func(payload string) (updated string, consume bool, err error)) error {
	hash := hashToken(token)
	return dbdialect.Transaction(s.db(ctx), func(tx *gorm.DB) error {
		var row model.EphemeralToken
		err := dbdialect.LockForUpdate(tx).
			Where("token_hash = ? AND expires_at > ?", hash, dbdialect.Now(tx)).
			First(&row).Error
		if err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				return ErrEphemeralTokenInvalidOrUsed
			}
			return err
		}
		payload, err := decryptPayload(row.Payload)
		if err != nil {
			return err
		}
		updated, consume, err := fn(payload)
		if err != nil {
			return err
		}
		if consume {
			res := tx.Unscoped().Delete(&row)
			if res.Error != nil {
				return res.Error
			}
			if res.RowsAffected == 0 {
				return ErrEphemeralTokenInvalidOrUsed
			}
			return nil
		}
		encKey := os.Getenv(safe.SecretEnvName)
		return tx.Model(&model.EphemeralToken{}).
			Where("id = ?", row.ID).
			Update("payload", safe.NewEncryptedString(updated, encKey).String()).Error
	})
}

func (s *ephemeralTokenService) Replace(ctx context.Context, purpose model.EphemeralTokenPurpose, subject, token, payload string, ttl time.Duration) error {
	if subject == "" {
		return errors.New("ephemeral token subject is required")
	}
	encKey := os.Getenv(safe.SecretEnvName)
	row := model.EphemeralToken{
		Purpose:   purpose,
		Subject:   subject,
		TokenHash: hashToken(token),
		Payload:   safe.NewEncryptedString(payload, encKey).String(),
		ExpiresAt: time.Now().UTC().Add(ttl),
	}
	return dbdialect.Transaction(s.db(ctx), func(tx *gorm.DB) error {
		if err := tx.Unscoped().
			Where("purpose = ? AND subject = ? AND subject <> ''", purpose, subject).
			Delete(&model.EphemeralToken{}).Error; err != nil {
			return err
		}
		return tx.Create(&row).Error
	})
}
