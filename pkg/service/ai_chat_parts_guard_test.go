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
	"fmt"
	"testing"

	"github.com/sven-victor/ez-console/pkg/clients/ai"
	"github.com/sven-victor/ez-console/pkg/model"
)

func TestResolveChatFiles(t *testing.T) {
	files := map[string]model.File{
		"ok": {
			Owner: "user-1",
			Type:  model.FileTypeChat,
			Path:  "/data/ok.jpg",
		},
		"other": {
			Owner: "user-2",
			Type:  model.FileTypeChat,
			Path:  "/data/other.jpg",
		},
		"export": {
			Owner: "user-1",
			Type:  model.FileTypeExport,
			Path:  "/data/export.bin",
		},
	}
	lookup := func(fileID string) (model.File, error) {
		file, ok := files[fileID]
		if !ok {
			return model.File{}, fmt.Errorf("file not found")
		}
		return file, nil
	}

	got, err := ResolveChatFiles(context.Background(), "user-1", []ai.ChatPart{
		{Type: "text", Text: "see"},
		{Type: "image", FileID: "ok", MIME: "image/jpeg", Name: "ok.jpg"},
	}, lookup)
	if err != nil {
		t.Fatal(err)
	}
	if got[0].Path != "" || got[0].Text != "see" {
		t.Fatalf("text part %+v", got[0])
	}
	if got[1].Path != "/data/ok.jpg" || got[1].FileID != "ok" {
		t.Fatalf("path %+v", got[1])
	}

	if _, err := ResolveChatFiles(context.Background(), "user-1", []ai.ChatPart{
		{Type: "image", FileID: "other"},
	}, lookup); err == nil {
		t.Fatal("expected owner mismatch")
	}

	if _, err := ResolveChatFiles(context.Background(), "user-1", []ai.ChatPart{
		{Type: "audio", FileID: "export"},
	}, lookup); err == nil {
		t.Fatal("expected non-chat file type")
	}
}
