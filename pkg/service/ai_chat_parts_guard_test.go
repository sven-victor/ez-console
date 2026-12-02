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
	"bytes"
	"context"
	"fmt"
	"strings"
	"testing"

	"github.com/spf13/afero"
	"github.com/sven-victor/ez-agent/message"
	"github.com/sven-victor/ez-console/pkg/clients/ai"
	"github.com/sven-victor/ez-console/pkg/model"
)

var (
	jpegBytes = []byte{0xff, 0xd8, 0xff, 0xe0, 0x01, 0x02, 0xff, 0xd9}
	wavBytes  = []byte("RIFF\x00\x00\x00\x00WAVEfmt ")
)

// chatMediaFixture returns file records plus a memory upload filesystem that
// holds them under storage-relative keys, like the real upload directory.
func chatMediaFixture(t *testing.T) (ChatFileLookup, ChatFileReader) {
	t.Helper()
	fs := afero.NewMemMapFs()
	write := func(path string, data []byte) {
		if err := fs.MkdirAll("2026-12", 0o755); err != nil {
			t.Fatal(err)
		}
		if err := afero.WriteFile(fs, path, data, 0o644); err != nil {
			t.Fatal(err)
		}
	}
	write("2026-12/ok.jpg", jpegBytes)
	write("2026-12/other.jpg", jpegBytes)
	write("2026-12/export.bin", jpegBytes)
	write("2026-12/note.wav", wavBytes)
	write("2026-12/big.jpg", make([]byte, ai.MaxChatMediaBytes+1))
	files := map[string]model.File{
		"ok":     {Owner: "user-1", Type: model.FileTypeChat, Path: "2026-12/ok.jpg", Name: "stored.jpg", MimiType: "image/jpeg", Size: int64(len(jpegBytes))},
		"other":  {Owner: "user-2", Type: model.FileTypeChat, Path: "2026-12/other.jpg", Name: "other.jpg", MimiType: "image/jpeg", Size: int64(len(jpegBytes))},
		"export": {Owner: "user-1", Type: model.FileTypeExport, Path: "2026-12/export.bin", Name: "export.bin", MimiType: "image/jpeg", Size: int64(len(jpegBytes))},
		"note":   {Owner: "user-1", Type: model.FileTypeChat, Path: "2026-12/note.wav", Name: "note.wav", MimiType: "audio/wav", Size: int64(len(wavBytes))},
		"gone":   {Owner: "user-1", Type: model.FileTypeChat, Path: "2026-12/gone.jpg", Name: "gone.jpg", MimiType: "image/jpeg", Size: 4},
		"big":    {Owner: "user-1", Type: model.FileTypeChat, Path: "2026-12/big.jpg", Name: "big.jpg", MimiType: "image/jpeg", Size: 10},
	}
	lookup := func(fileID string) (model.File, error) {
		file, ok := files[fileID]
		if !ok {
			return model.File{}, fmt.Errorf("file not found")
		}
		return file, nil
	}
	read := func(path string) ([]byte, error) { return readChatFile(fs, path) }
	return lookup, read
}

func TestResolveChatFilesLoadsBytesAndOverwritesMetadata(t *testing.T) {
	lookup, read := chatMediaFixture(t)
	got, err := ResolveChatFiles(context.Background(), "user-1", []ai.ChatPart{
		{Type: "text", Text: "see", FileID: "ignored", MIME: "x/y"},
		{Type: "image", FileID: "ok", MIME: "image/png", Name: "forged.png"},
		{Type: "audio", FileID: "note"},
		{Type: "skill", SkillType: "domain", ID: "ops", Name: "Ops"},
	}, lookup, read)
	if err != nil {
		t.Fatal(err)
	}
	if got[0].Text != "see" || got[0].FileID != "" || got[0].MIME != "" || len(got[0].Bytes) != 0 {
		t.Fatalf("text part %+v", got[0])
	}
	if got[1].FileID != "ok" || got[1].MIME != "image/jpeg" || got[1].Name != "stored.jpg" || !bytes.Equal(got[1].Bytes, jpegBytes) {
		t.Fatalf("image part %+v", got[1])
	}
	if got[2].MIME != "audio/wav" || !bytes.Equal(got[2].Bytes, wavBytes) {
		t.Fatalf("audio part %+v", got[2])
	}
	if got[3].Type != "skill" || got[3].Name != "Ops" || len(got[3].Bytes) != 0 {
		t.Fatalf("skill part %+v", got[3])
	}

	// The resolved parts reach the agent as blobs with bytes and no path.
	agent := ai.ChatMessagesToAgent([]ai.ChatMessage{{Role: model.AIChatMessageRoleUser, Parts: got}})
	img := agent[0].Parts[1].(message.Image)
	if img.Blob.Path != "" || !bytes.Equal(img.Blob.Bytes, jpegBytes) {
		t.Fatalf("image blob %+v", img.Blob)
	}
}

func TestResolveChatFilesRejectsBadParts(t *testing.T) {
	lookup, read := chatMediaFixture(t)
	five := make([]ai.ChatPart, 5)
	for i := range five {
		five[i] = ai.ChatPart{Type: "image", FileID: "ok"}
	}
	cases := []struct {
		name  string
		parts []ai.ChatPart
		want  string
	}{
		{"owner mismatch", []ai.ChatPart{{Type: "image", FileID: "other"}}, "not owned"},
		{"non-chat file", []ai.ChatPart{{Type: "image", FileID: "export"}}, "not a chat attachment"},
		{"unknown type", []ai.ChatPart{{Type: "video", FileID: "ok"}}, "unsupported chat part type"},
		{"image without file", []ai.ChatPart{{Type: "image"}}, "requires a file_id"},
		{"audio without file", []ai.ChatPart{{Type: "audio", FileID: " "}}, "requires a file_id"},
		{"image part with audio file", []ai.ChatPart{{Type: "image", FileID: "note"}}, "must reference an image file"},
		{"audio part with image file", []ai.ChatPart{{Type: "audio", FileID: "ok"}}, "must reference an audio file"},
		{"too many images", five, "at most 4 images"},
		{"too many audio", []ai.ChatPart{{Type: "audio", FileID: "note"}, {Type: "audio", FileID: "note"}}, "at most 1 audio"},
		{"bad skill type", []ai.ChatPart{{Type: "skill", SkillType: "tool", ID: "x", Name: "X"}}, "invalid skill_type"},
		{"empty skill type", []ai.ChatPart{{Type: "skill", ID: "x"}}, "invalid skill_type"},
		{"skill without id", []ai.ChatPart{{Type: "skill", SkillType: "skill"}}, "requires an id"},
		{"missing record", []ai.ChatPart{{Type: "image", FileID: "nope"}}, "failed to load chat file"},
		{"missing bytes", []ai.ChatPart{{Type: "image", FileID: "gone"}}, "failed to open chat file"},
		{"oversize bytes", []ai.ChatPart{{Type: "image", FileID: "big"}}, "media limit"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			_, err := ResolveChatFiles(context.Background(), "user-1", tc.parts, lookup, read)
			if err == nil || !strings.Contains(err.Error(), tc.want) {
				t.Fatalf("err = %v, want %q", err, tc.want)
			}
		})
	}
}

func TestResolveChatFilesAllowsFourImagesAndOneAudio(t *testing.T) {
	lookup, read := chatMediaFixture(t)
	parts := []ai.ChatPart{{Type: "audio", FileID: "note"}}
	for i := 0; i < ai.MaxChatImages; i++ {
		parts = append(parts, ai.ChatPart{Type: "image", FileID: "ok"})
	}
	got, err := ResolveChatFiles(context.Background(), "user-1", parts, lookup, read)
	if err != nil || len(got) != 5 {
		t.Fatalf("got=%d err=%v", len(got), err)
	}
}

func TestHydrateChatMediaRebuildsBytesAndSkipsForeignFiles(t *testing.T) {
	lookup, read := chatMediaFixture(t)
	stored := []ai.ChatMessage{{
		Role:    model.AIChatMessageRoleUser,
		Content: "look",
		Parts: ai.PartsFromMetadata(ai.MetadataWithParts(nil, []ai.ChatPart{
			{Type: "text", Text: "look"},
			{Type: "image", FileID: "ok", MIME: "image/jpeg", Name: "a.jpg"},
			{Type: "image", FileID: "other", MIME: "image/jpeg", Name: "b.jpg"},
			{Type: "image", FileID: "gone", MIME: "image/jpeg", Name: "c.jpg"},
			{Type: "audio", FileID: "note", MIME: "audio/wav", Name: "n.wav"},
		})),
	}}
	for _, p := range stored[0].Parts {
		if len(p.Bytes) != 0 {
			t.Fatalf("stored part carries bytes: %+v", p)
		}
	}
	out := HydrateChatMedia("user-1", stored, lookup, read)
	parts := out[0].Parts
	if parts[1].Type != "image" || !bytes.Equal(parts[1].Bytes, jpegBytes) {
		t.Fatalf("own image not rebuilt: %+v", parts[1])
	}
	if parts[2].Type != "text" || parts[2].Text != "[image unavailable]" || len(parts[2].Bytes) != 0 {
		t.Fatalf("foreign image kept: %+v", parts[2])
	}
	if parts[3].Type != "text" || parts[3].Text != "[image unavailable]" {
		t.Fatalf("missing image kept: %+v", parts[3])
	}
	if parts[4].Type != "audio" || !bytes.Equal(parts[4].Bytes, wavBytes) {
		t.Fatalf("audio not rebuilt: %+v", parts[4])
	}

	agent := ai.ChatMessagesToAgent(out)
	for i, p := range agent[0].Parts {
		switch v := p.(type) {
		case message.Image:
			if err := v.Blob.Validate(); err != nil || v.Blob.Path != "" {
				t.Fatalf("part %d invalid blob: %v %+v", i, err, v.Blob)
			}
		case message.Audio:
			if err := v.Blob.Validate(); err != nil {
				t.Fatalf("part %d invalid blob: %v", i, err)
			}
		}
	}
}

func TestDBSessionStoreRowsReloadMedia(t *testing.T) {
	lookup, read := chatMediaFixture(t)
	rows := []model.AIChatMessage{{
		Role:    model.AIChatMessageRoleUser,
		Content: "see",
		Metadata: ai.MetadataWithParts(nil, []ai.ChatPart{
			{Type: "text", Text: "see"},
			{Type: "image", FileID: "ok", MIME: "image/jpeg", Name: "a.jpg"},
			{Type: "image", FileID: "other", MIME: "image/jpeg", Name: "b.jpg"},
		}),
	}}
	rows[0].ResourceID = "row-1"
	store := &dbSessionStore{OrganizationID: "org", UserID: "user-1", lookupFile: lookup, readFile: read}
	msgs := store.rowsToAgentMessages(context.Background(), rows)
	if len(msgs) != 1 || msgs[0].ID != "row-1" || len(msgs[0].Parts) != 3 {
		t.Fatalf("%#v", msgs)
	}
	img, ok := msgs[0].Parts[1].(message.Image)
	if !ok || img.Blob.Path != "" || !bytes.Equal(img.Blob.Bytes, jpegBytes) {
		t.Fatalf("reload did not rebuild bytes: %#v", msgs[0].Parts[1])
	}
	if text, ok := msgs[0].Parts[2].(message.Text); !ok || text.Text != "[image unavailable]" {
		t.Fatalf("foreign file not skipped: %#v", msgs[0].Parts[2])
	}

	// A store with no known user cannot verify ownership, so nothing is rebuilt.
	anonymous := &dbSessionStore{OrganizationID: "org", lookupFile: lookup, readFile: read}
	msgs = anonymous.rowsToAgentMessages(context.Background(), rows)
	if text, ok := msgs[0].Parts[1].(message.Text); !ok || text.Text != "[image unavailable]" {
		t.Fatalf("anonymous reload exposed media: %#v", msgs[0].Parts[1])
	}
}
