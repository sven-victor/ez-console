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
	"io"
	"strings"

	"github.com/spf13/afero"
	"github.com/sven-victor/ez-console/pkg/clients/ai"
	"github.com/sven-victor/ez-console/pkg/config"
	"github.com/sven-victor/ez-console/pkg/db"
	"github.com/sven-victor/ez-console/pkg/model"
)

// ChatFileLookup loads a file record by its resource id.
type ChatFileLookup func(fileID string) (model.File, error)

// ChatFileReader reads the bytes stored under a storage-relative file key.
type ChatFileReader func(path string) ([]byte, error)

// ReadChatUpload reads one chat attachment through the upload filesystem that
// the file service writes to. path is the storage-relative key stored on
// model.File, not an OS path. Files larger than ai.MaxChatMediaBytes are rejected.
func ReadChatUpload(path string) ([]byte, error) {
	uploadDir, err := config.GetConfig().GetUploadDir()
	if err != nil {
		return nil, fmt.Errorf("failed to get upload dir: %w", err)
	}
	return readChatFile(uploadDir, path)
}

// readChatFile reads a bounded, non-empty chat file from fs.
func readChatFile(fs afero.Fs, path string) ([]byte, error) {
	f, err := fs.Open(path)
	if err != nil {
		return nil, fmt.Errorf("failed to open chat file: %w", err)
	}
	defer f.Close()
	data, err := io.ReadAll(io.LimitReader(f, int64(ai.MaxChatMediaBytes)+1))
	if err != nil {
		return nil, fmt.Errorf("failed to read chat file: %w", err)
	}
	if len(data) > ai.MaxChatMediaBytes {
		return nil, fmt.Errorf("chat file exceeds the %dKB media limit", ai.MaxChatMediaBytes/1024)
	}
	if len(data) == 0 {
		return nil, fmt.Errorf("chat file is empty")
	}
	return data, nil
}

// mimeFamilyMatches reports whether the file MIME belongs to the part type family.
func mimeFamilyMatches(partType, mime string) bool {
	mime = strings.ToLower(strings.TrimSpace(mime))
	switch partType {
	case "image":
		return strings.HasPrefix(mime, "image/")
	case "audio":
		return strings.HasPrefix(mime, "audio/")
	case "file":
		return ai.IsChatTextMIME(mime)
	default:
		return false
	}
}

// loadChatMedia checks ownership, type, and MIME family, then reads the bytes.
func loadChatMedia(ownerID, partType, fileID string, lookup ChatFileLookup, read ChatFileReader) (model.File, []byte, error) {
	if ownerID == "" {
		return model.File{}, nil, fmt.Errorf("chat file owner is unknown")
	}
	file, err := lookup(fileID)
	if err != nil {
		return model.File{}, nil, fmt.Errorf("failed to load chat file: %w", err)
	}
	if file.Owner != ownerID {
		return model.File{}, nil, fmt.Errorf("chat file is not owned by the current user")
	}
	if file.Type != model.FileTypeChat {
		return model.File{}, nil, fmt.Errorf("file is not a chat attachment")
	}
	if !mimeFamilyMatches(partType, file.MimiType) {
		return model.File{}, nil, fmt.Errorf("%s part must reference an %s file", partType, partType)
	}
	if file.Size > int64(ai.MaxChatMediaBytes) {
		return model.File{}, nil, fmt.Errorf("chat file %q exceeds the %dKB media limit", file.Name, ai.MaxChatMediaBytes/1024)
	}
	data, err := read(file.Path)
	if err != nil {
		return model.File{}, nil, err
	}
	return file, data, nil
}

// ResolveChatFiles validates the parts of one user message and loads media bytes.
//
// Text and skill parts are rebuilt from their own fields only. Image and audio
// parts need a file_id; MIME and name are overwritten from the stored file. A file
// is accepted only when ownerID owns it, its type is chat, and its MIME family
// matches the part type. At most ai.MaxChatImages images and ai.MaxChatAudio
// audio files are allowed. Bytes come from read (the upload filesystem), and
// part.Bytes is the only media payload; no OS path is exposed.
func ResolveChatFiles(ctx context.Context, ownerID string, parts []ai.ChatPart, lookup ChatFileLookup, read ChatFileReader) ([]ai.ChatPart, error) {
	if len(parts) == 0 {
		return parts, nil
	}
	images, audio, files := 0, 0, 0
	for _, part := range parts {
		switch part.Type {
		case "text":
		case "skill":
			if part.SkillType != "skill" && part.SkillType != "domain" {
				return nil, fmt.Errorf("skill part has invalid skill_type %q: must be skill or domain", part.SkillType)
			}
			if strings.TrimSpace(part.ID) == "" {
				return nil, fmt.Errorf("skill part requires an id")
			}
		case "image", "audio", "file":
			if strings.TrimSpace(part.FileID) == "" {
				return nil, fmt.Errorf("%s part requires a file_id", part.Type)
			}
			switch part.Type {
			case "image":
				images++
			case "audio":
				audio++
			case "file":
				files++
			}
		default:
			return nil, fmt.Errorf("unsupported chat part type %q", part.Type)
		}
	}
	if images > ai.MaxChatImages {
		return nil, fmt.Errorf("a message can include at most %d images", ai.MaxChatImages)
	}
	if audio > ai.MaxChatAudio {
		return nil, fmt.Errorf("a message can include at most %d audio file", ai.MaxChatAudio)
	}
	if files > ai.MaxChatFiles {
		return nil, fmt.Errorf("a message can include at most %d text files", ai.MaxChatFiles)
	}

	resolved := make([]ai.ChatPart, len(parts))
	for i, part := range parts {
		switch part.Type {
		case "text":
			resolved[i] = ai.ChatPart{Type: "text", Text: part.Text}
		case "skill":
			resolved[i] = ai.ChatPart{
				Type:      "skill",
				SkillType: part.SkillType,
				ID:        strings.TrimSpace(part.ID),
				Name:      strings.TrimSpace(part.Name),
			}
		default:
			file, data, err := loadChatMedia(ownerID, part.Type, part.FileID, lookup, read)
			if err != nil {
				return nil, err
			}
			if part.Type == "file" {
				if len(data) > ai.MaxChatFileBytes {
					return nil, fmt.Errorf("text files must be %dKB or smaller", ai.MaxChatFileBytes/1024)
				}
				if _, err := ai.ValidateChatTextFile(file.Name, data); err != nil {
					return nil, err
				}
			}
			resolved[i] = ai.ChatPart{
				Type:   part.Type,
				FileID: part.FileID,
				MIME:   file.MimiType,
				Name:   file.Name,
				Bytes:  data,
			}
		}
	}
	return resolved, nil
}

// HydrateChatMedia reloads media bytes for stored chat messages.
// Stored parts carry only file ids, so every image or audio part is resolved
// again with an owner and chat-type check. A part whose file is missing, owned
// by someone else, unreadable, or the wrong kind becomes a short text
// placeholder, so no empty blob reaches a provider.
func HydrateChatMedia(ownerID string, msgs []ai.ChatMessage, lookup ChatFileLookup, read ChatFileReader) []ai.ChatMessage {
	for i := range msgs {
		if len(msgs[i].Parts) == 0 {
			continue
		}
		parts := make([]ai.ChatPart, len(msgs[i].Parts))
		copy(parts, msgs[i].Parts)
		for j, part := range parts {
			if part.Type != "image" && part.Type != "audio" && part.Type != "file" {
				continue
			}
			file, data, err := loadChatMedia(ownerID, part.Type, part.FileID, lookup, read)
			if err != nil {
				parts[j] = ai.ChatPart{Type: "text", Text: ai.MediaUnavailableText(part.Type)}
				continue
			}
			if part.Type == "file" && (len(data) > ai.MaxChatFileBytes || !ai.IsChatTextMIME(file.MimiType)) {
				parts[j] = ai.ChatPart{Type: "text", Text: ai.MediaUnavailableText(part.Type)}
				continue
			}
			parts[j].MIME = file.MimiType
			parts[j].Name = file.Name
			parts[j].Bytes = data
		}
		msgs[i].Parts = parts
	}
	return msgs
}

// dbChatFileLookup looks up a file record by resource id.
func dbChatFileLookup(ctx context.Context) ChatFileLookup {
	return func(fileID string) (model.File, error) {
		var file model.File
		if err := db.Session(ctx).Where("resource_id = ?", fileID).First(&file).Error; err != nil {
			return model.File{}, fmt.Errorf("failed to get file: %w", err)
		}
		return file, nil
	}
}
