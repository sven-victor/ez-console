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
	"encoding/json"
	"fmt"
	"sync"

	"github.com/invopop/jsonschema"
	"github.com/sashabaranov/go-openai"
	"github.com/sven-victor/ez-console/pkg/db"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/toolset"
	"github.com/sven-victor/ez-console/pkg/util"
)

type toolSetService struct {
	skillService SkillService
}

// ToolSetService handles toolset management.
type ToolSetService interface {
	CreateToolSet(ctx context.Context, req *model.ToolSet) (*model.ToolSet, error)
	GetToolSet(ctx context.Context, organizationID, id string) (*model.ToolSet, error)
	UpdateToolSet(ctx context.Context, organizationID, id string, req *model.ToolSet) (*model.ToolSet, error)
	UpdateToolSetStatus(ctx context.Context, organizationID, id string, status model.ToolSetStatus) (*model.ToolSet, error)
	DeleteToolSet(ctx context.Context, organizationID, id string) error
	ListToolSets(ctx context.Context, organizationID string, current, pageSize int, search string, toolSetType string, includeTools bool, isPreset *bool) ([]model.ToolSet, int64, error)
	GetEnabledToolSets(ctx context.Context, organizationID string) ([]model.ToolSet, error)
	TestToolSet(ctx context.Context, organizationID, id string) error
	TestToolSetConfig(ctx context.Context, toolSetType toolset.ToolSetType, config model.ToolSetConfig) error
	ListToolsFromConfig(ctx context.Context, toolSetType toolset.ToolSetType, config model.ToolSetConfig) ([]openai.Tool, error)
	GetToolSetInstance(ctx context.Context, organizationID, id string) (toolset.ToolSet, error)
	CreateToolSetInstance(ctx context.Context, organizationID string, toolSet *model.ToolSet) (toolset.ToolSet, error)
	GetAllEnabledToolSetInstances(ctx context.Context, organizationID string) (toolset.ToolSets, error)
	GetToolSetTypeDefinitions(ctx context.Context) []ToolSetTypeDefinition
	GetToolSetTools(ctx context.Context, organizationID, id string) ([]openai.Tool, error)
	GetToolSetToolDefinitions(ctx context.Context, organizationID, id string) ([]model.ToolDefinition, error)
	GetAuthorizedToolSets(ctx context.Context, organizationID string) (toolset.ToolSets, error)
	GetAuthorizedToolSetsForChat(ctx context.Context, organizationID string, skillBindings []model.SkillAIToolBinding, mode SkillChatBindingMode) (toolset.ToolSets, error)
	SyncToolsetCompanionSkillsForOrganization(ctx context.Context, organizationID string) error
}

var (
	toolSetServiceOnce sync.Once
	toolSetSvc         ToolSetService
)

// NewToolSetService creates a new toolset service.
func NewToolSetService() ToolSetService {
	toolSetServiceOnce.Do(func() {
		toolSetSvc = &toolSetService{
			skillService: NewSkillService(),
		}
	})
	return toolSetSvc
}

// CreateToolSet creates a new toolset
func (s *toolSetService) CreateToolSet(ctx context.Context, req *model.ToolSet) (*model.ToolSet, error) {
	if err := db.Session(ctx).Create(req).Error; err != nil {
		return nil, fmt.Errorf("failed to create toolset: %w", err)
	}

	if err := s.ensureToolsetCompanionSkill(ctx, req); err != nil {
		_ = s.DeleteToolSet(ctx, req.OrganizationID, req.ResourceID)
		return nil, fmt.Errorf("ensure toolset companion skill: %w", err)
	}
	return req, nil
}

// GetToolSet gets an toolset by ID
func (s *toolSetService) GetToolSet(ctx context.Context, organizationID, id string) (*model.ToolSet, error) {
	var toolset model.ToolSet
	if err := db.Session(ctx).Where("organization_id = ? AND resource_id = ?", organizationID, id).First(&toolset).Error; err != nil {
		return nil, fmt.Errorf("failed to get toolset: %w", err)
	}

	return &toolset, nil
}

// UpdateToolSet updates an toolset
func (s *toolSetService) UpdateToolSet(ctx context.Context, organizationID, id string, req *model.ToolSet) (*model.ToolSet, error) {
	var existingToolSet model.ToolSet
	conn := db.Session(ctx)
	if err := conn.Where("organization_id = ? AND resource_id = ?", organizationID, id).First(&existingToolSet).Error; err != nil {
		return nil, fmt.Errorf("failed to find toolset: %w", err)
	}

	if existingToolSet.IsPreset {
		return s.updatePresetToolSet(ctx, organizationID, &existingToolSet, req)
	}

	if err := conn.Model(&model.ToolSet{}).Where("resource_id = ?", id).Select("config", "name", "description", "type", "status").Updates(req).Error; err != nil {
		return nil, fmt.Errorf("failed to update toolset: %w", err)
	}
	updated, err := s.GetToolSet(ctx, organizationID, id)
	if err != nil {
		return nil, err
	}
	if err := s.ensureToolsetCompanionSkill(ctx, updated); err != nil {
		return nil, fmt.Errorf("refresh toolset companion skill: %w", err)
	}
	return updated, nil
}

// updatePresetToolSet only updates config (e.g. disabled_tools) and status; name/type/description stay managed by sync.
func (s *toolSetService) updatePresetToolSet(ctx context.Context, organizationID string, existing, req *model.ToolSet) (*model.ToolSet, error) {
	merged := make(model.ToolSetConfig)
	if existing.Config != nil {
		for k, v := range existing.Config {
			merged[k] = v
		}
	}
	if req.Config != nil {
		for k, v := range req.Config {
			merged[k] = v
		}
	}
	status := existing.Status
	if req.Status != "" {
		status = req.Status
	}
	updates := map[string]interface{}{
		"config":     merged,
		"status":     status,
		"updated_by": req.UpdatedBy,
	}
	if err := db.Session(ctx).Model(&model.ToolSet{}).Where("organization_id = ? AND resource_id = ?", organizationID, existing.ResourceID).Updates(updates).Error; err != nil {
		return nil, fmt.Errorf("failed to update preset toolset: %w", err)
	}
	existing.Config = merged
	existing.Status = status
	if req.UpdatedBy != "" {
		existing.UpdatedBy = req.UpdatedBy
	}
	return existing, nil
}

// UpdateToolSetStatus updates a toolset's status
func (s *toolSetService) UpdateToolSetStatus(ctx context.Context, organizationID, id string, status model.ToolSetStatus) (*model.ToolSet, error) {
	var toolset model.ToolSet
	if err := db.Session(ctx).Where("organization_id = ? AND resource_id = ?", organizationID, id).First(&toolset).Error; err != nil {
		return nil, fmt.Errorf("failed to find toolset: %w", err)
	}

	if err := db.Session(ctx).Model(&model.ToolSet{}).Where("organization_id = ? AND resource_id = ?", organizationID, id).Update("status", status).Error; err != nil {
		return nil, fmt.Errorf("failed to update toolset status: %w", err)
	}

	toolset.Status = status
	return &toolset, nil
}

// DeleteToolSet deletes an toolset
func (s *toolSetService) DeleteToolSet(ctx context.Context, organizationID, id string) error {
	if err := s.deleteToolsetCompanionSkillIfAny(ctx, organizationID, id); err != nil {
		return err
	}
	var toolset model.ToolSet
	if err := db.Session(ctx).Where("organization_id = ? AND resource_id = ?", organizationID, id).First(&toolset).Error; err != nil {
		return fmt.Errorf("failed to find toolset: %w", err)
	}
	if toolset.IsPreset {
		return fmt.Errorf("preset toolsets cannot be deleted")
	}

	if err := db.Session(ctx).Delete(&toolset).Error; err != nil {
		return fmt.Errorf("failed to delete toolset: %w", err)
	}

	return nil
}

// ListToolSets lists toolsets with pagination.
// isPreset filters by the built-in flag when non-nil: true = preset only, false = user toolsets only.
func (s *toolSetService) ListToolSets(ctx context.Context, organizationID string, current, pageSize int, search string, toolSetType string, includeTools bool, isPreset *bool) ([]model.ToolSet, int64, error) {
	var toolsets []model.ToolSet
	var total int64

	query := db.Session(ctx).Model(&model.ToolSet{}).Where("organization_id = ?", organizationID)

	// Apply search filter
	if search != "" {
		query = query.Where("name LIKE ? OR description LIKE ?", "%"+search+"%", "%"+search+"%")
	}

	if toolSetType != "" {
		query = query.Where("type = ?", toolSetType)
	}
	if isPreset != nil {
		query = query.Where("is_preset = ?", *isPreset)
	}

	// Get total count
	if err := query.Count(&total).Error; err != nil {
		return nil, 0, fmt.Errorf("failed to count toolsets: %w", err)
	}

	// Apply pagination
	offset := (current - 1) * pageSize
	if err := query.Offset(offset).Limit(pageSize).Order("created_at DESC").Find(&toolsets).Error; err != nil {
		return nil, 0, fmt.Errorf("failed to list toolsets: %w", err)
	}

	if includeTools {
		for i := range toolsets {
			if toolsets[i].Status != model.ToolSetStatusEnabled {
				continue
			}
			toolDefinitions, err := s.GetToolSetToolDefinitions(ctx, organizationID, toolsets[i].ResourceID)
			if err != nil {
				return nil, 0, fmt.Errorf("failed to list tools for toolset %s: %w", toolsets[i].ResourceID, err)
			}
			toolsets[i].Tools = toolDefinitions
		}
	}

	return toolsets, total, nil
}

// GetEnabledToolSets gets all enabled toolsets
func (s *toolSetService) GetEnabledToolSets(ctx context.Context, organizationID string) ([]model.ToolSet, error) {
	var toolsets []model.ToolSet
	if err := db.Session(ctx).Where("organization_id = ? AND status = ?", organizationID, model.ToolSetStatusEnabled).Find(&toolsets).Error; err != nil {
		return nil, fmt.Errorf("failed to get enabled toolsets: %w", err)
	}

	return toolsets, nil
}

// TestToolSet tests an toolset connection
func (s *toolSetService) TestToolSet(ctx context.Context, organizationID, id string) error {
	toolSet, err := s.GetToolSet(ctx, organizationID, id)
	if err != nil {
		return fmt.Errorf("failed to get toolset: %w", err)
	}
	return s.TestToolSetConfig(ctx, toolSet.Type, toolSet.Config)
}

// TestToolSetConfig tests a connection using the given toolset config without persisting it.
func (s *toolSetService) TestToolSetConfig(ctx context.Context, toolSetType toolset.ToolSetType, config model.ToolSetConfig) error {
	toolsetInstance, err := s.instantiateToolSet(toolSetType, config)
	if err != nil {
		return err
	}
	if err := toolsetInstance.Test(ctx); err != nil {
		return fmt.Errorf("toolset test failed: %w", err)
	}
	return nil
}

// ListToolsFromConfig lists tools using unsaved form config. It does not persist the toolset.
func (s *toolSetService) ListToolsFromConfig(ctx context.Context, toolSetType toolset.ToolSetType, config model.ToolSetConfig) ([]openai.Tool, error) {
	toolsetInstance, err := s.instantiateToolSet(toolSetType, config)
	if err != nil {
		return nil, err
	}
	tools, err := toolsetInstance.ListTools(ctx)
	if err != nil {
		return nil, fmt.Errorf("failed to list tools: %w", err)
	}
	return tools, nil
}

func toolSetDestinationKeys() []string {
	return []string{"endpoint"}
}

func (s *toolSetService) instantiateToolSet(toolSetType toolset.ToolSetType, config model.ToolSetConfig) (toolset.ToolSet, error) {
	factory, exists := toolset.GetToolSetFactory(toolSetType)
	if !exists {
		return nil, fmt.Errorf("unsupported toolset type: %s", toolSetType)
	}

	cfg := util.CloneConfigMap(config)
	if _, err := util.OpenConfigSecrets(factory.GetConfigFields(), cfg, toolSetDestinationKeys()); err != nil {
		return nil, err
	}

	toolsetInstance, err := s.createToolSetInstanceFromConfig(toolSetType, cfg)
	if err != nil {
		return nil, fmt.Errorf("failed to create toolset instance: %w", err)
	}
	if err := toolsetInstance.Validate(); err != nil {
		return nil, fmt.Errorf("toolset validation failed: %w", err)
	}
	return toolsetInstance, nil
}

// GetToolSetInstance creates a toolset instance from database model
func (s *toolSetService) GetToolSetInstance(ctx context.Context, organizationID, id string) (toolset.ToolSet, error) {
	toolSet, err := s.GetToolSet(ctx, organizationID, id)
	if err != nil {
		return nil, fmt.Errorf("failed to get toolset: %w", err)
	}
	if toolSet.Status != model.ToolSetStatusEnabled {
		return nil, fmt.Errorf("toolset is not enabled")
	}

	return s.CreateToolSetInstance(ctx, organizationID, toolSet)
}

// CreateToolSetInstance creates a toolset instance from database model
func (s *toolSetService) CreateToolSetInstance(ctx context.Context, organizationID string, toolSet *model.ToolSet) (toolset.ToolSet, error) {
	factory, exists := toolset.GetToolSetFactory(toolset.ToolSetType(toolSet.Type))
	if !exists {
		return nil, fmt.Errorf("unsupported toolset type: %s", toolSet.Type)
	}

	cfg := util.CloneConfigMap(toolSet.Config)
	migrated, err := util.OpenConfigSecrets(factory.GetConfigFields(), cfg, toolSetDestinationKeys())
	if err != nil {
		return nil, err
	}
	if len(migrated) > 0 && organizationID != "" && toolSet.ResourceID != "" {
		persist := util.CloneConfigMap(toolSet.Config)
		for name, sealed := range migrated {
			persist[name] = sealed
		}
		_ = db.Session(ctx).Model(&model.ToolSet{}).
			Where("organization_id = ? AND resource_id = ?", organizationID, toolSet.ResourceID).
			Update("config", persist).Error
		toolSet.Config = persist
	}

	return s.createToolSetInstanceFromConfig(toolset.ToolSetType(toolSet.Type), cfg)
}

func (s *toolSetService) createToolSetInstanceFromConfig(toolSetType toolset.ToolSetType, cfg model.ToolSetConfig) (toolset.ToolSet, error) {
	factory, exists := toolset.GetToolSetFactory(toolSetType)
	if !exists {
		return nil, fmt.Errorf("unsupported toolset type: %s", toolSetType)
	}
	configJSON, err := json.Marshal(cfg)
	if err != nil {
		return nil, fmt.Errorf("failed to marshal toolset config: %w", err)
	}
	inst, err := factory.CreateToolSet(string(configJSON))
	if err != nil {
		return nil, err
	}
	disabled := model.DisabledToolNamesFromConfig(cfg)
	if len(disabled) > 0 {
		inst = newToolSetDisabledToolsFilter(inst, disabled)
	}
	return inst, nil
}

// GetAllEnabledToolSetInstances gets all enabled toolset instances
func (s *toolSetService) GetAllEnabledToolSetInstances(ctx context.Context, organizationID string) (toolset.ToolSets, error) {
	toolsets, err := s.GetEnabledToolSets(ctx, organizationID)
	if err != nil {
		return nil, fmt.Errorf("failed to get enabled toolsets: %w", err)
	}

	instances := make(toolset.ToolSets)
	for _, toolset := range toolsets {
		instance, err := s.CreateToolSetInstance(ctx, organizationID, &toolset)
		if err != nil {
			// Log error but continue with other toolsets
			continue
		}
		instances[fmt.Sprintf("%s%d", toolset.Type, toolset.ID)] = instance
	}

	return instances, nil
}

type ToolSetTypeDefinition struct {
	ToolSetType       toolset.ToolSetType `json:"tool_set_type"`
	ConfigSchema      *jsonschema.Schema  `json:"config_schema,omitempty"`
	UISchema          map[string]any      `json:"ui_schema,omitempty"`
	Description       string              `json:"description"`
	Name              string              `json:"name"`
	AllowManualCreate bool                `json:"allow_manual_create"`
}

func (s *toolSetService) GetToolSetTypeDefinitions(ctx context.Context) []ToolSetTypeDefinition {
	toolSets := toolset.GetRegisteredToolSets()
	definitions := []ToolSetTypeDefinition{}
	for name, factory := range toolSets {
		def := ToolSetTypeDefinition{
			ToolSetType:       name,
			Description:       factory.GetDescription(),
			Name:              factory.GetName(),
			AllowManualCreate: toolset.AllowsManualCreate(name),
		}
		if v2, ok := factory.(toolset.ToolSetFactoryV2); ok {
			schema, uiSchema, err := v2.GetConfigSchema()
			if err == nil && schema != nil {
				def.ConfigSchema = schema
			} else {
				def.ConfigSchema = util.ConfigFieldsToJSONSchema(factory.GetConfigFields())
			}
			def.UISchema = uiSchema
		} else {
			def.ConfigSchema = util.ConfigFieldsToJSONSchema(factory.GetConfigFields())
		}
		definitions = append(definitions, def)
	}
	return definitions
}

// GetToolSetTools gets tools from a toolset
func (s *toolSetService) GetToolSetTools(ctx context.Context, organizationID, id string) ([]openai.Tool, error) {
	toolsetInstance, err := s.GetToolSetInstance(ctx, organizationID, id)
	if err != nil {
		return nil, fmt.Errorf("failed to get toolset instance: %w", err)
	}

	tools, err := toolsetInstance.ListTools(ctx)
	if err != nil {
		return nil, fmt.Errorf("failed to list tools: %w", err)
	}

	return tools, nil
}

// GetToolSetToolDefinitions returns tool definitions retrieved from the toolset instance.
func (s *toolSetService) GetToolSetToolDefinitions(ctx context.Context, organizationID, id string) ([]model.ToolDefinition, error) {
	tools, err := s.GetToolSetTools(ctx, organizationID, id)
	if err != nil {
		return nil, err
	}
	return convertOpenAITools(tools), nil
}

func convertOpenAITools(tools []openai.Tool) []model.ToolDefinition {
	definitions := make([]model.ToolDefinition, 0, len(tools))
	for _, tool := range tools {
		definition := model.ToolDefinition{
			Type: string(tool.Type),
		}

		if tool.Function != nil {
			definition.Name = tool.Function.Name
			definition.Description = tool.Function.Description
			definition.Parameters = tool.Function.Parameters
			definition.Strict = tool.Function.Strict
			if definition.Type == "" {
				definition.Type = "function"
			}
		}

		if definition.Name == "" {
			definition.Name = definition.Type
		}

		definitions = append(definitions, definition)
	}

	return definitions
}

// authorizedToolSetItem is one RBAC-authorized toolset instance with stable map key and toolset resource_id.
type authorizedToolSetItem struct {
	ResourceID  string
	ToolSetType string
	MapKey      string
	ToolSet     toolset.ToolSet
}

func toolSetsFromAuthorizedItems(items []authorizedToolSetItem) toolset.ToolSets {
	if len(items) == 0 {
		return nil
	}
	out := make(toolset.ToolSets, len(items))
	for _, it := range items {
		out[it.MapKey] = toolset.NewBindingAwareToolSet(it.ToolSet, it.ResourceID, it.ToolSetType)
	}
	return out
}

func (s *toolSetService) buildAuthorizedToolSetItems(ctx context.Context, organizationID string) ([]authorizedToolSetItem, error) {
	allowedTools := getAllowedAIToolPermissions(ctx, organizationID)
	if len(allowedTools) == 0 {
		return nil, nil
	}

	var orgToolSets []model.ToolSet
	var orgToolSetsLoaded bool

	var items []authorizedToolSetItem
	for toolSetID, toolNames := range allowedTools {
		if toolSetID == "*" {
			if !orgToolSetsLoaded {
				var err error
				if orgToolSets, _, err = s.ListToolSets(ctx, organizationID, 1, 1000, "", "", false, nil); err != nil {
					return nil, fmt.Errorf("failed to list toolsets: %w", err)
				}
				orgToolSetsLoaded = true
			}
			for _, toolSet := range orgToolSets {
				if toolSet.Status != model.ToolSetStatusEnabled {
					continue
				}
				instance, err := s.CreateToolSetInstance(ctx, organizationID, &toolSet)
				if err != nil {
					return nil, fmt.Errorf("failed to create toolset instance: %w", err)
				}
				key := fmt.Sprintf("%s%d", toolSet.Type, toolSet.ID)
				items = append(items, authorizedToolSetItem{
					ResourceID:  toolSet.ResourceID,
					ToolSetType: string(toolSet.Type),
					MapKey:      key,
					ToolSet:     newFilteredToolSet(instance, toolNames),
				})
			}
		} else {
			toolSet, err := s.GetToolSet(ctx, organizationID, toolSetID)
			if err != nil {
				return nil, fmt.Errorf("failed to get toolset: %w", err)
			}
			if toolSet.Status != model.ToolSetStatusEnabled {
				continue
			}
			instance, err := s.CreateToolSetInstance(ctx, organizationID, toolSet)
			if err != nil {
				return nil, fmt.Errorf("failed to get toolset instance %s: %w", toolSetID, err)
			}
			key := fmt.Sprintf("%s%d", toolSet.Type, toolSet.ID)
			items = append(items, authorizedToolSetItem{
				ResourceID:  toolSet.ResourceID,
				ToolSetType: string(toolSet.Type),
				MapKey:      key,
				ToolSet:     newFilteredToolSet(instance, toolNames),
			})
		}
	}
	return items, nil
}

func (s *toolSetService) GetAuthorizedToolSets(ctx context.Context, organizationID string) (toolset.ToolSets, error) {
	items, err := s.buildAuthorizedToolSetItems(ctx, organizationID)
	if err != nil {
		return nil, err
	}
	return toolSetsFromAuthorizedItems(items), nil
}

// SkillBindingMatches reports whether a tool in a toolset matches any skill binding pattern.
// toolSetType is the toolset implementation type (e.g. "utils"); bindings may use it in ToolSetID instead of resource_id.
func SkillBindingMatches(bindings []model.SkillAIToolBinding, toolSetResourceID, toolSetType, toolName string) bool {
	for _, b := range bindings {
		if b.MatchesTarget(toolSetResourceID, toolSetType, toolName) {
			return true
		}
	}
	return false
}

func (s *toolSetService) applySkillAIToolBindings(ctx context.Context, bindings []model.SkillAIToolBinding, items []authorizedToolSetItem) ([]authorizedToolSetItem, error) {
	if len(bindings) == 0 {
		return items, nil
	}
	var out []authorizedToolSetItem
	for _, it := range items {
		tools, err := it.ToolSet.ListTools(ctx)
		if err != nil {
			return nil, err
		}
		allowed := make(map[string]struct{})
		for _, tool := range tools {
			if tool.Function == nil {
				continue
			}
			name := tool.Function.Name
			if SkillBindingMatches(bindings, it.ResourceID, it.ToolSetType, name) {
				allowed[name] = struct{}{}
			}
		}
		if len(allowed) == 0 {
			continue
		}
		out = append(out, authorizedToolSetItem{
			ResourceID:  it.ResourceID,
			ToolSetType: it.ToolSetType,
			MapKey:      it.MapKey,
			ToolSet:     newFilteredToolSet(it.ToolSet, allowed),
		})
	}
	return out, nil
}

// SkillChatBindingMode selects how organization toolsets are exposed when skill–tool binding is enabled.
type SkillChatBindingMode uint8

const (
	// SkillChatBindingDisabled: binding feature off — full authorized toolsets.
	SkillChatBindingDisabled SkillChatBindingMode = iota
	// SkillChatBindingNoMetadata: binding on but this chat has no skill metadata — full authorized toolsets.
	SkillChatBindingNoMetadata
	// SkillChatBindingAwaitingActivation: binding on, skill metadata present, no get_skill_content yet — no org tools.
	SkillChatBindingAwaitingActivation
	// SkillChatBindingApply: apply skillBindings to filter tools (full toolsets if bindings list is empty).
	SkillChatBindingApply
)

// GetAuthorizedToolSetsForChat returns authorized toolsets for chat under the given binding mode.
func (s *toolSetService) GetAuthorizedToolSetsForChat(ctx context.Context, organizationID string, skillBindings []model.SkillAIToolBinding, mode SkillChatBindingMode) (toolset.ToolSets, error) {
	items, err := s.buildAuthorizedToolSetItems(ctx, organizationID)
	if err != nil {
		return nil, err
	}
	switch mode {
	case SkillChatBindingAwaitingActivation:
		return toolset.ToolSets{}, nil
	case SkillChatBindingApply:
		if len(skillBindings) == 0 {
			return toolSetsFromAuthorizedItems(items), nil
		}
		items2, err := s.applySkillAIToolBindings(ctx, skillBindings, items)
		if err != nil {
			return nil, err
		}
		return toolSetsFromAuthorizedItems(items2), nil
	default:
		return toolSetsFromAuthorizedItems(items), nil
	}
}

func getAllowedAIToolPermissions(ctx context.Context, organizationID string) map[string]map[string]struct{} {
	result := make(map[string]map[string]struct{})
	if organizationID == "" {
		return result
	}

	roles, ok := ctx.Value("roles").([]model.Role)
	if !ok {
		return result
	}

	enableMultiOrg, _ := middleware.GetSettingService().GetBoolSetting(ctx, model.SettingSystemEnableMultiOrg, false)

	for _, role := range roles {
		isGlobalRole := role.OrganizationID == nil || *role.OrganizationID == ""
		if isGlobalRole && role.Name == "admin" {
			return map[string]map[string]struct{}{
				"*": {
					"*": {},
				},
			}
		}
		if role.Name == "admin" && role.OrganizationID != nil && *role.OrganizationID == organizationID {
			return map[string]map[string]struct{}{
				"*": {
					"*": {},
				},
			}
		}
		// When multi-org is enabled, AI tool permissions on global roles are ignored.
		if enableMultiOrg && isGlobalRole {
			continue
		}
		if !isGlobalRole && *role.OrganizationID != organizationID {
			continue
		}
		for _, perm := range role.AIToolPermissions {
			if perm.OrganizationID != organizationID {
				continue
			}
			if _, exists := result[perm.ToolSetID]; !exists {
				result[perm.ToolSetID] = make(map[string]struct{})
			}
			result[perm.ToolSetID][perm.ToolName] = struct{}{}
		}
	}

	return result
}

type toolSetDisabledToolsFilter struct {
	inner    toolset.ToolSet
	disabled map[string]struct{}
}

func approvalToolNames(ts toolset.ToolSet) []string {
	type lister interface {
		ApprovalToolNames() []string
	}
	if ts == nil {
		return nil
	}
	if l, ok := ts.(lister); ok {
		return l.ApprovalToolNames()
	}
	return nil
}

func newToolSetDisabledToolsFilter(inner toolset.ToolSet, disabled map[string]struct{}) toolset.ToolSet {
	if len(disabled) == 0 {
		return inner
	}
	return &toolSetDisabledToolsFilter{inner: inner, disabled: disabled}
}

func (t *toolSetDisabledToolsFilter) GetName() string        { return t.inner.GetName() }
func (t *toolSetDisabledToolsFilter) GetDescription() string { return t.inner.GetDescription() }
func (t *toolSetDisabledToolsFilter) Validate() error        { return t.inner.Validate() }
func (t *toolSetDisabledToolsFilter) Test(ctx context.Context) error {
	return t.inner.Test(ctx)
}

func (t *toolSetDisabledToolsFilter) Call(ctx context.Context, name string, parameters string) (string, error) {
	if _, off := t.disabled[name]; off {
		return "", fmt.Errorf("tool %s is disabled", name)
	}
	return t.inner.Call(ctx, name, parameters)
}

func (t *toolSetDisabledToolsFilter) ApprovalToolNames() []string {
	return approvalToolNames(t.inner)
}

func (t *toolSetDisabledToolsFilter) DisplayTitles() map[string]string {
	titles := toolset.DisplayTitlesFrom(t.inner)
	if len(titles) == 0 || len(t.disabled) == 0 {
		return titles
	}
	out := make(map[string]string, len(titles))
	for name, tmpl := range titles {
		if _, off := t.disabled[name]; off {
			continue
		}
		out[name] = tmpl
	}
	return out
}

func (t *toolSetDisabledToolsFilter) ListTools(ctx context.Context) ([]openai.Tool, error) {
	tools, err := t.inner.ListTools(ctx)
	if err != nil {
		return nil, err
	}
	if len(t.disabled) == 0 {
		return tools, nil
	}
	var out []openai.Tool
	for _, tool := range tools {
		if tool.Function == nil {
			continue
		}
		if _, off := t.disabled[tool.Function.Name]; off {
			continue
		}
		out = append(out, tool)
	}
	return out, nil
}
