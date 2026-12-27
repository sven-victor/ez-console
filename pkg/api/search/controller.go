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

package searchapi

import (
	"context"
	"net/http"
	"strings"
	"unicode/utf8"

	"github.com/gin-gonic/gin"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/search"
	"github.com/sven-victor/ez-console/pkg/util"
)

// Controller handles global search requests.
type Controller struct{}

// NewController creates a search controller.
func NewController() *Controller {
	return &Controller{}
}

// RegisterRoutes registers GET /api/search.
func (c *Controller) RegisterRoutes(ctx context.Context, router *gin.RouterGroup) {
	router.GET("/search", c.Search)
}

type searchQuery struct {
	Q     string `form:"q"`
	Limit int    `form:"limit"`
	Lang  string `form:"lang"`
}

// Search godoc
//
//	@Summary		Global search
//	@Description	Search registered retrievers and return command-palette hits
//	@ID				globalSearch
//	@Tags			Search
//	@Produce		json
//	@Param			q		query	string	true	"Search query"
//	@Param			limit	query	int		false	"Max hits"	default(32)
//	@Param			lang	query	string	false	"UI language"
//	@Success		200		{object}	util.Response[search.Result]
//	@Failure		400		{object}	util.ErrorResponse
//	@Router			/api/search [get]
func (c *Controller) Search(ctx *gin.Context) {
	var q searchQuery
	if err := ctx.ShouldBindQuery(&q); err != nil {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Invalid query parameters", err))
		return
	}
	query := search.NewQuery(q.Q)
	if query.Raw == "" || utf8.RuneCountInString(query.Raw) > 100 {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Query must be 1 to 100 characters"))
		return
	}
	limit := q.Limit
	if limit <= 0 {
		limit = 32
	}
	if limit > 32 {
		limit = 32
	}
	result := search.Execute(ctx, search.Request{
		Query:          query,
		Limit:          limit,
		Language:       resolveLanguage(q.Lang, ctx.GetHeader("Accept-Language")),
		UserID:         middleware.GetUserIDFromContext(ctx),
		OrganizationID: ctx.GetString("organization_id"),
		HasPermission: func(code string) bool {
			return middleware.HasPermission(ctx, code) == nil
		},
	})
	util.RespondWithSuccess(ctx, http.StatusOK, result)
}

func resolveLanguage(lang, accept string) string {
	if trimmed := strings.TrimSpace(lang); trimmed != "" {
		return trimmed
	}
	if accept == "" {
		return "en-US"
	}
	first := strings.TrimSpace(strings.Split(accept, ",")[0])
	if i := strings.Index(first, ";"); i >= 0 {
		first = strings.TrimSpace(first[:i])
	}
	if first == "" {
		return "en-US"
	}
	return first
}
