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
	"bytes"
	"strings"
	"testing"

	"github.com/sven-victor/ez-agent/message"
	aimodel "github.com/sven-victor/ez-agent/model"
	"github.com/sven-victor/ez-console/pkg/model"
)

func TestChatMessagesToAgentPreservesImageOrder(t *testing.T) {
	data := []byte{0xff, 0xd8, 0xff, 0xd9}
	msgs := ChatMessagesToAgent([]ChatMessage{{
		Role: model.AIChatMessageRoleUser,
		Parts: []ChatPart{
			{Type: "text", Text: "看这张"},
			{Type: "image", MIME: "image/jpeg", Bytes: data, Name: "a.jpg"},
		},
	}})
	if len(msgs) != 1 || len(msgs[0].Parts) != 2 {
		t.Fatalf("%#v", msgs)
	}
	img := msgs[0].Parts[1].(message.Image)
	if img.Blob.Path != "" || !bytes.Equal(img.Blob.Bytes, data) || img.Blob.MIME != "image/jpeg" {
		t.Fatalf("%#v", img.Blob)
	}
	if err := img.Blob.Validate(); err != nil {
		t.Fatal(err)
	}
}

func TestChatMessagesToAgentAudioBytes(t *testing.T) {
	data := []byte("RIFF....WAVE")
	msgs := ChatMessagesToAgent([]ChatMessage{{
		Role:  model.AIChatMessageRoleUser,
		Parts: []ChatPart{{Type: "audio", MIME: "audio/wav", Bytes: data, Name: "a.wav"}},
	}})
	audio := msgs[0].Parts[0].(message.Audio)
	if audio.Blob.Path != "" || !bytes.Equal(audio.Blob.Bytes, data) {
		t.Fatalf("%#v", audio.Blob)
	}
}

func TestChatMessagesToAgentMediaWithoutBytesBecomesPlaceholder(t *testing.T) {
	msgs := ChatMessagesToAgent([]ChatMessage{{
		Role: model.AIChatMessageRoleUser,
		Parts: []ChatPart{
			{Type: "image", MIME: "image/jpeg", FileID: "f1", Name: "a.jpg"},
			{Type: "audio", MIME: "audio/wav", FileID: "f2", Name: "a.wav"},
			{Type: "image", MIME: "image/jpeg", Bytes: make([]byte, MaxChatMediaBytes+1)},
		},
	}})
	got := msgs[0].Parts
	if len(got) != 3 {
		t.Fatalf("%#v", got)
	}
	want := []string{"[image unavailable]", "[audio unavailable]", "[image unavailable]"}
	for i, w := range want {
		text, ok := got[i].(message.Text)
		if !ok || text.Text != w {
			t.Fatalf("part %d = %#v", i, got[i])
		}
	}
}

func TestChatMessagesToAgentSkillNamesReachModelAndContent(t *testing.T) {
	msgs := ChatMessagesToAgent([]ChatMessage{{
		Role: model.AIChatMessageRoleUser,
		Parts: []ChatPart{
			{Type: "skill", SkillType: "skill", ID: "s1", Name: "Runbook"},
			{Type: "text", Text: " check "},
			{Type: "image", MIME: "image/png", Bytes: []byte{1, 2, 3}, Name: "a.png"},
			{Type: "skill", SkillType: "domain", ID: "ops", Name: "Ops"},
		},
	}})
	parts := msgs[0].Parts
	if len(parts) != 4 {
		t.Fatalf("%#v", parts)
	}
	if text, ok := parts[0].(message.Text); !ok || text.Text != "Runbook" {
		t.Fatalf("skill part = %#v", parts[0])
	}
	if _, ok := parts[2].(message.Image); !ok {
		t.Fatalf("image part = %#v", parts[2])
	}
	if text, ok := parts[3].(message.Text); !ok || text.Text != "Ops" {
		t.Fatalf("domain part = %#v", parts[3])
	}
	back := AgentMessagesToChat(msgs)
	if len(back) != 1 || back[0].Content != "Runbook check Ops" {
		t.Fatalf("content = %#v", back)
	}
}

func TestChatMessagesToAgentFileDocumentOrTextFallback(t *testing.T) {
	body := []byte("print('hi')\n")
	part := ChatPart{Type: "file", MIME: "text/x-python", Name: "hi.py", Bytes: body}

	// Text/code files inject as text even when DocumentIn is set.
	withDocCap := ChatMessagesToAgentWithCaps([]ChatMessage{{
		Role:  model.AIChatMessageRoleUser,
		Parts: []ChatPart{part},
	}}, aimodel.Capabilities{DocumentIn: true})
	text, ok := withDocCap[0].Parts[0].(message.Text)
	if !ok || !strings.Contains(text.Text, `name="hi.py"`) || !strings.Contains(text.Text, "print('hi')") {
		t.Fatalf("text inject = %#v", withDocCap[0].Parts[0])
	}

	logPart := ChatPart{Type: "file", MIME: "text/plain", Name: "hs_err.log", Bytes: []byte("FATAL\n")}
	logMsgs := ChatMessagesToAgentWithCaps([]ChatMessage{{
		Role:  model.AIChatMessageRoleUser,
		Parts: []ChatPart{logPart},
	}}, aimodel.Capabilities{DocumentIn: true, ImageIn: true})
	logText, ok := logMsgs[0].Parts[0].(message.Text)
	if !ok || !strings.Contains(logText.Text, "FATAL") {
		t.Fatalf("log inject = %#v", logMsgs[0].Parts[0])
	}

	pdfBytes := []byte("%PDF-1.4")
	pdfPart := ChatPart{Type: "file", MIME: "application/pdf", Name: "a.pdf", Bytes: pdfBytes}
	asDoc := ChatMessagesToAgentWithCaps([]ChatMessage{{
		Role:  model.AIChatMessageRoleUser,
		Parts: []ChatPart{pdfPart},
	}}, aimodel.Capabilities{DocumentIn: true})
	doc, ok := asDoc[0].Parts[0].(message.Document)
	if !ok || string(doc.Blob.Bytes) != string(pdfBytes) {
		t.Fatalf("pdf document = %#v", asDoc[0].Parts[0])
	}
}
