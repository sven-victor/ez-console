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
	"testing"

	"github.com/sven-victor/ez-agent/message"
	"github.com/sven-victor/ez-console/pkg/model"
)

func TestChatMessagesToAgentPreservesImageOrder(t *testing.T) {
	msgs := ChatMessagesToAgent([]ChatMessage{{
		Role: model.AIChatMessageRoleUser,
		Parts: []ChatPart{
			{Type: "text", Text: "看这张"},
			{Type: "image", MIME: "image/jpeg", Path: "/tmp/a.jpg", Name: "a.jpg"},
		},
	}})
	if len(msgs) != 1 || len(msgs[0].Parts) != 2 {
		t.Fatalf("%#v", msgs)
	}
	img := msgs[0].Parts[1].(message.Image)
	if img.Blob.Path != "/tmp/a.jpg" || len(img.Blob.Bytes) != 0 {
		t.Fatalf("%#v", img.Blob)
	}
}
