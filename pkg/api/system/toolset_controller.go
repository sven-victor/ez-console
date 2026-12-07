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

package systemapi

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/service"
	"github.com/sven-victor/ez-console/pkg/toolset"
	"github.com/sven-victor/ez-console/pkg/util"
)

// ToolSetController handles toolset management
type ToolSetController struct {
	service *service.Service
}

// NewToolSetController creates a new toolset controller
func NewToolSetController(service *service.Service) *ToolSetController {
	return &ToolSetController{service: service}
}

func toolSetDestinationKeys() []string {
	return []string{"endpoint"}
}

func prepareToolSetConfig(fields []util.ConfigField, incoming, existing model.ToolSetConfig) error {
	if incoming == nil {
		return fmt.Errorf("config is required")
	}
	if err := util.ApplyConfigSecrets(fields, incoming, existing, toolSetDestinationKeys()); err != nil {
		return err
	}
	for _, field := range fields {
		if field.Required && util.ConfigValueBlank(incoming, field.Name) {
			return fmt.Errorf("config field %s is required", field.Name)
		}
	}
	return nil
}

func maskToolSetSecrets(ts *model.ToolSet) {
	if ts == nil {
		return
	}
	factory, ok := toolset.GetToolSetFactory(ts.Type)
	if !ok {
		util.StripConfigSecrets(nil, ts.Config)
		return
	}
	util.StripConfigSecrets(factory.GetConfigFields(), ts.Config)
}


// RegisterRoutes registers toolset routes
func (c *ToolSetController) RegisterRoutes(router *gin.RouterGroup) {
	toolsets := router.Group("/toolsets")
	{
		toolsets.GET("", middleware.RequirePermission("system:toolsets:view"), c.ListToolSets)
		toolsets.POST("", middleware.RequirePermission("system:toolsets:create"), c.CreateToolSet)
		toolsets.POST("/test", middleware.RequireAnyPermission("system:toolsets:test", "system:toolsets:create", "system:toolsets:update"), c.TestToolSetConfig)
		toolsets.POST("/tools/preview", middleware.RequireAnyPermission("system:toolsets:test", "system:toolsets:create", "system:toolsets:update"), c.PreviewToolSetTools)
		toolsets.GET("/:id", middleware.RequirePermission("system:toolsets:view"), c.GetToolSet)
		toolsets.PUT("/:id", middleware.RequirePermission("system:toolsets:update"), c.UpdateToolSet)
		toolsets.DELETE("/:id", middleware.RequirePermission("system:toolsets:delete"), c.DeleteToolSet)
		toolsets.POST("/:id/test", middleware.RequirePermission("system:toolsets:test"), c.TestToolSet)
		toolsets.POST("/:id/call", middleware.RequirePermission("system:toolsets:test"), c.CallTool)
		toolsets.GET("/:id/tools", middleware.RequirePermission("system:toolsets:view"), c.GetToolSetTools)
		toolsets.PUT("/:id/status", middleware.RequirePermission("system:toolsets:update"), c.UpdateToolSetStatus)
		toolsets.GET("/types", middleware.RequirePermission("system:toolsets:view"), c.GetToolSetTypeDefinitions)
	}
}

// CreateToolSetRequest represents the request to create a toolset
type CreateToolSetRequest struct {
	Name        string              `json:"name" binding:"required"`
	Description string              `json:"description" validate:"optional"`
	Type        toolset.ToolSetType `json:"type" binding:"required"`
	Config      model.ToolSetConfig `json:"config" validate:"optional" swaggertype:"object"`
}

// UpdateToolSetRequest represents the request to update a toolset
type UpdateToolSetRequest struct {
	Name        string              `json:"name" binding:"required"`
	Description string              `json:"description" validate:"optional"`
	Type        toolset.ToolSetType `json:"type" binding:"required"`
	Config      model.ToolSetConfig `json:"config" validate:"optional" swaggertype:"object"`
	Status      model.ToolSetStatus `json:"status" validate:"optional"`
}

// ListToolSets lists toolsets with pagination
//
//	@Summary		List toolsets
//	@Description	List toolsets with pagination and search
//	@ID             listToolSets
//	@Tags			ToolSets
//	@Accept			json
//	@Produce		json
//	@Param			current		query		int		false	"Current page number"	default(1)
//	@Param			page_size	query		int		false	"Page size"				default(10)
//	@Param			type		query		string	false	"Toolset type"
//	@Param			search		query		string	false	"Search keyword"
//	@Param			include_tools	query		bool	false	"Include tool definitions in response"
//	@Param			is_preset	query		boolean	false	"Filter by built-in flag (true = preset only, false = user toolsets only; omit for all)"
//	@Success		200	{object}	util.PaginationResponse[model.ToolSet]
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/toolsets [get]
func (c *ToolSetController) ListToolSets(ctx *gin.Context) {
	current, _ := strconv.Atoi(ctx.DefaultQuery("current", "1"))
	pageSize, _ := strconv.Atoi(ctx.DefaultQuery("page_size", "10"))
	toolSetType := ctx.Query("type")
	search := ctx.Query("search")
	includeTools := false
	if value := ctx.Query("include_tools"); value != "" {
		switch value {
		case "1", "true", "TRUE", "True":
			includeTools = true
		}
	}
	var isPreset *bool
	if raw := ctx.Query("is_preset"); raw != "" {
		v, err := strconv.ParseBool(raw)
		if err != nil {
			util.RespondWithError(ctx, util.NewErrorMessage("E4001", "is_preset must be a boolean"))
			return
		}
		isPreset = &v
	}
	// Get organization ID from context
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}
	toolsets, total, err := c.service.ListToolSets(ctx, organizationID, current, pageSize, search, toolSetType, includeTools, isPreset)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}
	for i := range toolsets {
		maskToolSetSecrets(&toolsets[i])
	}

	util.RespondWithSuccessList(ctx, http.StatusOK, toolsets, total, current, pageSize)
}

// CreateToolSet creates a new toolset
//
//	@Summary		Create toolset
//	@Description	Create a new toolset
//	@ID             createToolSet
//	@Tags			ToolSets
//	@Accept			json
//	@Produce		json
//	@Param			request	body		CreateToolSetRequest	true	"Toolset data"
//	@Success		201	{object}	util.Response[model.ToolSet]
//	@Failure		400	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/toolsets [post]
func (c *ToolSetController) CreateToolSet(ctx *gin.Context) {
	var req CreateToolSetRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		util.RespondWithError(ctx, util.NewError("E4001", err))
		return
	}
	// Get organization ID from context
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}
	// Get current user ID from context
	userID, exists := ctx.Get("user_id")
	if !exists {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "User not authenticated"))
		return
	}
	factory, exists := toolset.GetToolSetFactory(req.Type)
	if !exists {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", fmt.Sprintf("unsupported toolset type: %s", req.Type)))
		return
	}
	if !toolset.AllowsManualCreate(req.Type) {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", fmt.Sprintf("toolset type %s cannot be created manually", req.Type)))
		return
	}
	if req.Config == nil {
		req.Config = model.ToolSetConfig{}
	}
	if err := prepareToolSetConfig(factory.GetConfigFields(), req.Config, nil); err != nil {
		util.RespondWithError(ctx, util.NewError("E4001", err))
		return
	}

	toolSet := model.NewToolSet(organizationID, req.Name, req.Description, req.Type, req.Config, userID.(string))

	err := c.service.StartAudit(ctx, "", func(auditLog *model.AuditLog) error {
		createdToolSet, err := c.service.CreateToolSet(ctx, toolSet)
		if err != nil {
			return util.NewError("E5001", err)
		}
		maskToolSetSecrets(createdToolSet)
		util.RespondWithSuccess(ctx, http.StatusCreated, createdToolSet)
		return nil
	},
		service.WithBeforeFilters(func(auditLog *model.AuditLog) {
			auditLog.Details.Request = util.RedactSecrets(req)
		}),
	)

	if err != nil {
		util.RespondWithError(ctx, err)
	}

}

// GetToolSet gets a toolset by ID
//
//	@Summary		Get toolset
//	@Description	Get a toolset by ID
//	@ID             getToolSet
//	@Tags			ToolSets
//	@Accept			json
//	@Produce		json
//	@Param			id	path		string	true	"Toolset ID"
//	@Success		200	{object}	util.Response[model.ToolSet]
//	@Failure		404	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/toolsets/{id} [get]
func (c *ToolSetController) GetToolSet(ctx *gin.Context) {
	// Get organization ID from context
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}

	id := ctx.Param("id")
	if id == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Toolset ID is required"))
		return
	}

	toolset, err := c.service.GetToolSet(ctx, organizationID, id)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}
	maskToolSetSecrets(toolset)

	util.RespondWithSuccess(ctx, http.StatusOK, toolset)
}

// UpdateToolSet updates a toolset
//
//	@Summary		Update toolset
//	@Description	Update a toolset
//	@ID             updateToolSet
//	@Tags			ToolSets
//	@Accept			json
//	@Produce		json
//	@Param			id		path		string					true	"Toolset ID"
//	@Param			request	body		UpdateToolSetRequest	true	"Toolset data"
//	@Success		200	{object}	util.Response[model.ToolSet]
//	@Failure		400	{object}	util.ErrorResponse
//	@Failure		404	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/toolsets/{id} [put]
func (c *ToolSetController) UpdateToolSet(ctx *gin.Context) {
	// Get organization ID from context
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}

	id := ctx.Param("id")
	if id == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Toolset ID is required"))
		return
	}

	var req UpdateToolSetRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		util.RespondWithError(ctx, util.NewError("E4001", err))
		return
	}

	existing, err := c.service.GetToolSet(ctx, organizationID, id)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}
	if existing.IsPreset && req.Type != existing.Type {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Cannot change toolset type for a preset toolset"))
		return
	}
	if !toolset.AllowsManualCreate(req.Type) && req.Type != existing.Type {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", fmt.Sprintf("toolset type %s cannot be created manually", req.Type)))
		return
	}

	// Get current user ID from context
	userID, exists := ctx.Get("user_id")
	if !exists {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "User not authenticated"))
		return
	}
	factory, exists := toolset.GetToolSetFactory(req.Type)
	if !exists {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", fmt.Sprintf("unsupported toolset type: %s", req.Type)))
		return
	}
	if req.Config == nil {
		req.Config = model.ToolSetConfig{}
	}
	if err := prepareToolSetConfig(factory.GetConfigFields(), req.Config, existing.Config); err != nil {
		util.RespondWithError(ctx, util.NewError("E4001", err))
		return
	}

	toolset := &model.ToolSet{
		Name:        req.Name,
		Description: req.Description,
		Type:        req.Type,
		Config:      req.Config,
		Status:      req.Status,
		UpdatedBy:   userID.(string),
	}

	err = c.service.StartAudit(ctx, "", func(auditLog *model.AuditLog) error {
		updatedToolSet, err := c.service.UpdateToolSet(ctx, organizationID, id, toolset)
		if err != nil {
			return util.NewError("E5001", err)
		}
		maskToolSetSecrets(updatedToolSet)
		util.RespondWithSuccess(ctx, http.StatusOK, updatedToolSet)
		return nil
	},
		service.WithBeforeFilters(func(auditLog *model.AuditLog) {
			auditLog.Details.Request = util.RedactSecrets(req)
		}),
	)

	if err != nil {
		util.RespondWithError(ctx, err)
	}
}

// DeleteToolSet deletes a toolset
//
//	@Summary		Delete toolset
//	@Description	Delete a toolset
//	@ID             deleteToolSet
//	@Tags			ToolSets
//	@Accept			json
//	@Produce		json
//	@Param			id	path		string	true	"Toolset ID"
//	@Success		200	{object}	util.Response[util.MessageData]
//	@Failure		404	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/toolsets/{id} [delete]
func (c *ToolSetController) DeleteToolSet(ctx *gin.Context) {
	id := ctx.Param("id")
	if id == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Toolset ID is required"))
		return
	}
	// Get organization ID from context
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}

	err := c.service.DeleteToolSet(ctx, organizationID, id)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	util.RespondWithMessage(ctx, "Toolset deleted successfully")
}

type UpdateToolSetStatusRequest struct {
	Status model.ToolSetStatus `json:"status" binding:"required"`
}

// UpdateToolSetStatus updates a toolset's status
//
//	@Summary		Update toolset status
//	@Description	Update a toolset's status
//	@ID             updateToolSetStatus
//	@Tags			ToolSets
//	@Accept			json
//	@Produce		json
//	@Param			id		path		string						true	"Toolset ID"
//	@Param			request	body		UpdateToolSetStatusRequest	true	"Update toolset status request"
//	@Success		200		{object}	util.Response[model.ToolSet]
//	@Failure		400		{object}	util.ErrorResponse
//	@Failure		404		{object}	util.ErrorResponse
//	@Failure		500		{object}	util.ErrorResponse
//	@Router			/api/system/toolsets/{id}/status [put]
func (c *ToolSetController) UpdateToolSetStatus(ctx *gin.Context) {
	// Get organization ID from context
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}

	id := ctx.Param("id")
	if id == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Toolset ID is required"))
		return
	}

	var req UpdateToolSetStatusRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		util.RespondWithError(ctx, util.NewError("E4001", err))
		return
	}

	toolset, err := c.service.GetToolSet(ctx, organizationID, id)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	err = c.service.StartAudit(ctx, "", func(auditLog *model.AuditLog) error {
		updatedToolSet, err := c.service.UpdateToolSetStatus(ctx, organizationID, id, req.Status)
		if err != nil {
			return util.NewError("E5001", err)
		}
		maskToolSetSecrets(updatedToolSet)
		util.RespondWithSuccess(ctx, http.StatusOK, updatedToolSet)
		return nil
	},
		service.WithBeforeFilters(func(auditLog *model.AuditLog) {
			maskToolSetSecrets(toolset)
			auditLog.Details.OldData = toolset
			auditLog.Details.Request = util.RedactSecrets(req)
		}),
	)

	if err != nil {
		util.RespondWithError(ctx, err)
	}
}

// TestToolSetConfigRequest tests a toolset connection from unsaved form values.
// ID, when set, is the saved toolset whose secret may be reused if the destination is unchanged.
type TestToolSetConfigRequest struct {
	ID     string              `json:"id,omitempty"`
	Type   toolset.ToolSetType `json:"type" binding:"required"`
	Config model.ToolSetConfig `json:"config" validate:"optional" swaggertype:"object"`
}

// TestToolSetConfig tests a toolset connection without saving it.
//
//	@Summary		Test toolset config
//	@Description	Test a toolset connection using the submitted configuration without persisting it
//	@ID             testToolSetConfig
//	@Tags			ToolSets
//	@Accept			json
//	@Produce		json
//	@Param			request	body		TestToolSetConfigRequest	true	"Toolset configuration"
//	@Success		200	{object}	util.Response[util.MessageData]
//	@Failure		400	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/toolsets/test [post]
func (c *ToolSetController) TestToolSetConfig(ctx *gin.Context) {
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}

	var req TestToolSetConfigRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		util.RespondWithError(ctx, util.NewError("E4001", err))
		return
	}

	factory, exists := toolset.GetToolSetFactory(req.Type)
	if !exists {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", fmt.Sprintf("unsupported toolset type: %s", req.Type)))
		return
	}
	if req.Config == nil {
		req.Config = model.ToolSetConfig{}
	}
	var existing model.ToolSetConfig
	if req.ID != "" {
		saved, err := c.service.GetToolSet(ctx, organizationID, req.ID)
		if err != nil {
			util.RespondWithError(ctx, util.NewError("E5001", err))
			return
		}
		existing = saved.Config
	}
	if err := prepareToolSetConfig(factory.GetConfigFields(), req.Config, existing); err != nil {
		util.RespondWithError(ctx, util.NewError("E4001", err))
		return
	}

	if err := c.service.TestToolSetConfig(ctx, req.Type, req.Config); err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	util.RespondWithMessage(ctx, "Toolset connection test successful")
}

// ToolPreview is one tool name returned for an unsaved toolset configuration.
type ToolPreview struct {
	Name        string `json:"name"`
	Description string `json:"description,omitempty"`
}

// PreviewToolSetTools lists tools using the submitted configuration without persisting it.
//
//	@Summary		Preview toolset tools
//	@Description	List tools from an unsaved toolset configuration
//	@ID             previewToolSetTools
//	@Tags			ToolSets
//	@Accept			json
//	@Produce		json
//	@Param			request	body		TestToolSetConfigRequest	true	"Toolset configuration"
//	@Success		200	{object}	util.Response[[]ToolPreview]
//	@Failure		400	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/toolsets/tools/preview [post]
func (c *ToolSetController) PreviewToolSetTools(ctx *gin.Context) {
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}

	var req TestToolSetConfigRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		util.RespondWithError(ctx, util.NewError("E4001", err))
		return
	}
	if req.Config == nil {
		req.Config = model.ToolSetConfig{}
	}

	factory, exists := toolset.GetToolSetFactory(req.Type)
	if !exists {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", fmt.Sprintf("unsupported toolset type: %s", req.Type)))
		return
	}
	var existing model.ToolSetConfig
	if req.ID != "" {
		saved, err := c.service.GetToolSet(ctx, organizationID, req.ID)
		if err != nil {
			util.RespondWithError(ctx, util.NewError("E5001", err))
			return
		}
		existing = saved.Config
	}
	if err := prepareToolSetConfig(factory.GetConfigFields(), req.Config, existing); err != nil {
		util.RespondWithError(ctx, util.NewError("E4001", err))
		return
	}

	tools, err := c.service.ListToolsFromConfig(ctx, req.Type, req.Config)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	previews := make([]ToolPreview, 0, len(tools))
	for _, item := range tools {
		if item.Function == nil || item.Function.Name == "" {
			continue
		}
		previews = append(previews, ToolPreview{
			Name:        item.Function.Name,
			Description: item.Function.Description,
		})
	}
	util.RespondWithSuccess(ctx, http.StatusOK, previews)
}

// TestToolSet tests a toolset connection
//
//	@Summary		Test toolset
//	@Description	Test a toolset connection
//	@ID             testToolSet
//	@Tags			ToolSets
//	@Accept			json
//	@Produce		json
//	@Param			id	path		string	true	"Toolset ID"
//	@Success		200	{object}	util.Response[util.MessageData]
//	@Failure		404	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/toolsets/{id}/test [post]
func (c *ToolSetController) TestToolSet(ctx *gin.Context) {
	// Get organization ID from context
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}

	id := ctx.Param("id")
	if id == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Toolset ID is required"))
		return
	}

	err := c.service.TestToolSet(ctx, organizationID, id)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	util.RespondWithMessage(ctx, "Toolset connection test successful")
}

// CallToolRequest represents the request to call a tool in a toolset
type CallToolRequest struct {
	Name       string `json:"name" binding:"required"`
	Parameters string `json:"parameters"`
}

// CallToolResponse represents the response from calling a tool
type CallToolResponse struct {
	Result string `json:"result"`
}

// CallTool calls a specific tool in a toolset
//
//	@Summary		Call toolset tool
//	@Description	Call a specific tool in a toolset by name with JSON parameters
//	@ID             callTool
//	@Tags			ToolSets
//	@Accept			json
//	@Produce		json
//	@Param			id		path		string			true	"Toolset ID"
//	@Param			request	body		CallToolRequest	true	"Tool call request"
//	@Success		200	{object}	util.Response[CallToolResponse]
//	@Failure		400	{object}	util.ErrorResponse
//	@Failure		404	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/toolsets/{id}/call [post]
func (c *ToolSetController) CallTool(ctx *gin.Context) {
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}

	id := ctx.Param("id")
	if id == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Toolset ID is required"))
		return
	}

	var req CallToolRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		util.RespondWithError(ctx, util.NewError("E4001", err))
		return
	}

	toolsetInstance, err := c.service.GetToolSetInstance(ctx, organizationID, id)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	result, err := toolsetInstance.Call(ctx, req.Name, req.Parameters)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	util.RespondWithSuccess(ctx, http.StatusOK, CallToolResponse{Result: result})
}

// Tool represents an OpenAI-compatible tool
type Tool struct {
	Type     string              `json:"type"`
	Function *FunctionDefinition `json:"function,omitempty"`
}

// FunctionDefinition represents the function definition in a tool
type FunctionDefinition struct {
	Name        string      `json:"name"`
	Description string      `json:"description,omitempty"`
	Parameters  interface{} `json:"parameters"`
	Strict      bool        `json:"strict,omitempty"`
}

// GetToolSetTools gets tools from a toolset
//
//	@Summary		Get toolset tools
//	@Description	Get tools from a toolset
//	@ID             getToolSetTools
//	@Tags			ToolSets
//	@Accept			json
//	@Produce		json
//	@Param			id	path		string	true	"Toolset ID"
//	@Success		200	{object}	util.Response[[]Tool]
//	@Failure		404	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/toolsets/{id}/tools [get]
func (c *ToolSetController) GetToolSetTools(ctx *gin.Context) {
	// Get organization ID from context
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}

	id := ctx.Param("id")
	if id == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Toolset ID is required"))
		return
	}

	tools, err := c.service.GetToolSetTools(ctx, organizationID, id)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	// Convert openai.Tool to our Tool type for JSON serialization
	convertedTools := make([]Tool, len(tools))
	for i, tool := range tools {
		convertedTools[i] = Tool{
			Type: string(tool.Type),
		}
		if tool.Function != nil {
			convertedTools[i].Function = &FunctionDefinition{
				Name:        tool.Function.Name,
				Description: tool.Function.Description,
				Parameters:  tool.Function.Parameters,
				Strict:      tool.Function.Strict,
			}
		}
	}

	util.RespondWithSuccess(ctx, http.StatusOK, convertedTools)
}

// GetToolSetTypeDefinitions gets the type definitions for toolsets
//
//	@Summary		Get toolset type definitions
//	@Description	Get the type definitions for toolsets
//	@ID             getToolSetTypeDefinitions
//	@Tags			ToolSets
//	@Produce		json
//	@Success		200	{object}	util.Response[[]service.ToolSetTypeDefinition]
//	@Failure		404	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/system/toolsets/types [get]
func (c *ToolSetController) GetToolSetTypeDefinitions(ctx *gin.Context) {
	response := c.service.GetToolSetTypeDefinitions(ctx)
	util.RespondWithSuccess(ctx, http.StatusOK, response)
}

func init() {
	middleware.RegisterPermission("Toolset Management", "Manage toolset creation, editing, deletion, and status updates", []model.Permission{
		{
			Code:             "system:toolsets:view",
			Name:             "View toolsets",
			Description:      "View toolset list and details",
			OrgPermission:    true,
			DefaultRoleNames: []string{"operator", "viewer"},
		},
		{
			Code:             "system:toolsets:create",
			Name:             "Create toolsets",
			Description:      "Create new toolsets",
			OrgPermission:    true,
			DefaultRoleNames: []string{"operator"},
		},
		{
			Code:             "system:toolsets:update",
			Name:             "Update toolsets",
			Description:      "Update toolset information",
			OrgPermission:    true,
			DefaultRoleNames: []string{"operator"},
		},
		{
			Code:          "system:toolsets:delete",
			Name:          "Delete toolsets",
			Description:   "Delete toolsets",
			OrgPermission: true,
		},
		{
			Code:             "system:toolsets:test",
			Name:             "Test toolsets",
			Description:      "Test toolset connection",
			OrgPermission:    true,
			DefaultRoleNames: []string{"operator"},
		},
	})
}
