package service

import (
	"context"

	"github.com/sven-victor/ez-console/pkg/db"
	"gorm.io/gorm"
)

// sessionDBOverride is set only by tests. Production leaves it nil.
var sessionDBOverride func(context.Context) *gorm.DB

func sessionDB(ctx context.Context) *gorm.DB {
	if sessionDBOverride != nil {
		return sessionDBOverride(ctx)
	}
	return db.Session(ctx)
}