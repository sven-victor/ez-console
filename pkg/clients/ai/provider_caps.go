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

package ai

import (
	"context"
	"fmt"

	aimodel "github.com/sven-victor/ez-agent/model"
	"github.com/sven-victor/ez-console/pkg/model"
)

// CapsFromConfig creates the configured provider client and returns Caps().
// Unknown providers or client construction errors yield empty capabilities.
func CapsFromConfig(ctx context.Context, organizationID string, provider model.AIModelProvider, config model.AIModelConfig) aimodel.Capabilities {
	factory, ok := GetFactory(provider)
	if !ok {
		return aimodel.Capabilities{}
	}
	var cfg map[string]interface{}
	if config != nil {
		cfg = config
	}
	client, err := factory.CreateClient(ctx, organizationID, cfg)
	if err != nil {
		return aimodel.Capabilities{}
	}
	return client.Caps()
}

// MediaCapabilities maps provider Caps to the API capabilities payload.
func MediaCapabilities(caps aimodel.Capabilities) model.AIModelCapabilities {
	return model.AIModelCapabilities{
		ImageIn:    caps.ImageIn,
		AudioIn:    caps.AudioIn,
		DocumentIn: caps.DocumentIn,
	}
}

// MediaAllowed reports whether every image or audio part is allowed by caps.
// File parts are not rejected here: without DocumentIn they fall back to text inject.
func MediaAllowed(caps aimodel.Capabilities, parts []ChatPart) error {
	for _, part := range parts {
		switch part.Type {
		case "image":
			if !caps.ImageIn {
				return fmt.Errorf("provider does not support image input")
			}
		case "audio":
			if !caps.AudioIn {
				return fmt.Errorf("provider does not support audio input")
			}
		}
	}
	return nil
}
