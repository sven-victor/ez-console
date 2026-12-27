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

package service

import (
	"context"
	"errors"
	"sync"
	"testing"

	"github.com/stretchr/testify/require"
	aimodel "github.com/sven-victor/ez-agent/model"
	"github.com/sven-victor/ez-console/pkg/clients/ai"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/toolset"
	"github.com/sven-victor/ez-console/pkg/util"
)

const auditChatProvider model.AIModelProvider = "audit-chat-stub"

var (
	registerAuditChatFactoryOnce sync.Once
	auditChatFactoryHolder       capturingAuditChatFactory
)

type capturingAuditChatFactory struct {
	mu  sync.Mutex
	ctx context.Context
}

func (f *capturingAuditChatFactory) CreateClient(ctx context.Context, _ string, _ map[string]interface{}) (aimodel.Provider, error) {
	f.mu.Lock()
	f.ctx = ctx
	f.mu.Unlock()
	return nil, errors.New("stop after capturing context")
}

func (f *capturingAuditChatFactory) GetConfigFields() []util.ConfigField { return nil }
func (f *capturingAuditChatFactory) GetName() string                     { return string(auditChatProvider) }
func (f *capturingAuditChatFactory) GetDescription() string              { return "audit chat stub" }

func (f *capturingAuditChatFactory) reset() {
	f.mu.Lock()
	f.ctx = nil
	f.mu.Unlock()
}

func (f *capturingAuditChatFactory) captured() context.Context {
	f.mu.Lock()
	defer f.mu.Unlock()
	return f.ctx
}

type stubChatAIModelService struct {
	AIModelService
	model *model.AIModel
}

func (s stubChatAIModelService) GetAIModel(context.Context, string, string) (*model.AIModel, error) {
	return s.model, nil
}

func (s stubChatAIModelService) GetDefaultAIModel(context.Context, string) (*model.AIModel, error) {
	return s.model, nil
}

type stubChatBaseService struct {
	BaseService
}

func (stubChatBaseService) GetBoolSetting(context.Context, model.SettingKey, bool) (bool, error) {
	return false, nil
}

func (stubChatBaseService) GetAuthorizedToolSets(context.Context, string) (toolset.ToolSets, error) {
	return toolset.ToolSets{}, nil
}

type stubChatTraceService struct {
	AITraceService
}

func (stubChatTraceService) IsTraceEnabled(context.Context) bool { return false }

func newAuditChatService(t *testing.T) (*aiChatService, *capturingAuditChatFactory) {
	t.Helper()
	registerAuditChatFactoryOnce.Do(func() {
		require.NoError(t, ai.RegisterFactory(auditChatProvider, &auditChatFactoryHolder))
	})
	auditChatFactoryHolder.reset()
	return &aiChatService{
		aiModelService: stubChatAIModelService{model: &model.AIModel{
			Base:     model.Base{ResourceID: "model-1"},
			Provider: auditChatProvider,
		}},
		aiTraceService: stubChatTraceService{},
		baseService:    stubChatBaseService{},
	}, &auditChatFactoryHolder
}

func TestCreateChatCompletionAttachesToolAuditMeta(t *testing.T) {
	svc, factory := newAuditChatService(t)
	ctx := context.WithValue(context.Background(), "user", chatAuditUser())

	_, err := svc.CreateChatCompletion(ctx, "org-1", "model-1", nil, nil, ai.WithChatSession("chat-sess", nil))
	require.Error(t, err)

	captured := factory.captured()
	require.NotNil(t, captured)
	meta, ok := toolset.ToolAuditMetaFrom(captured)
	require.True(t, ok)
	require.Equal(t, "alice", meta.Username)
	require.Equal(t, "org-1", meta.OrganizationID)
	require.Equal(t, "chat-sess", meta.SessionID)
	require.Equal(t, toolset.ToolAuditSourceAIChat, meta.Source)
}

func TestCreateChatCompletionStreamAttachesToolAuditMeta(t *testing.T) {
	svc, factory := newAuditChatService(t)
	ctx := context.WithValue(context.Background(), "service_account_id", "sa-3")

	_, err := svc.CreateChatCompletionStream(ctx, "org-2", "model-1", nil, nil, ai.WithChatSession("stream-sess", nil))
	require.Error(t, err)

	captured := factory.captured()
	require.NotNil(t, captured)
	meta, ok := toolset.ToolAuditMetaFrom(captured)
	require.True(t, ok)
	require.Equal(t, toolset.ToolAuditActorServiceAccount, meta.ActorType)
	require.Equal(t, "sa-3", meta.UserID)
	require.Equal(t, "org-2", meta.OrganizationID)
	require.Equal(t, "stream-sess", meta.SessionID)
}

func TestCreateChatCompletionWithoutToolSetsDoesNotAttachToolAuditMeta(t *testing.T) {
	svc, factory := newAuditChatService(t)
	ctx := context.WithValue(context.Background(), "user", chatAuditUser())

	_, err := svc.CreateChatCompletionWithoutToolSets(ctx, "org-1", "model-1", nil)
	require.Error(t, err)

	captured := factory.captured()
	require.NotNil(t, captured)
	_, ok := toolset.ToolAuditMetaFrom(captured)
	require.False(t, ok)
}
