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

package ai

import (
	"fmt"
	"path"
	"strings"
	"unicode/utf8"
)

var chatTextExtMIME = map[string]string{
	".txt":       "text/plain",
	".log":       "text/plain",
	".md":        "text/markdown",
	".markdown":  "text/markdown",
	".csv":       "text/csv",
	".html":      "text/html",
	".htm":       "text/html",
	".css":       "text/css",
	".js":        "text/javascript",
	".mjs":       "text/javascript",
	".cjs":       "text/javascript",
	".ts":        "text/plain",
	".tsx":       "text/plain",
	".jsx":       "text/javascript",
	".json":      "application/json",
	".yaml":      "text/yaml",
	".yml":       "text/yaml",
	".ini":       "text/plain",
	".toml":      "application/toml",
	".xml":       "application/xml",
	".py":        "text/x-python",
	".go":        "text/x-go",
	".java":      "text/x-java-source",
	".sh":        "text/x-sh",
	".bash":      "text/x-sh",
}

// ChatTextFileMIME returns the stored MIME for an allowed chat text/code filename.
func ChatTextFileMIME(filename string) (string, bool) {
	ext := strings.ToLower(path.Ext(strings.TrimSpace(filename)))
	mime, ok := chatTextExtMIME[ext]
	return mime, ok
}

// IsChatTextMIME reports whether mime is an allowed chat text/code type.
func IsChatTextMIME(mime string) bool {
	mime = strings.ToLower(strings.TrimSpace(strings.Split(mime, ";")[0]))
	for _, allowed := range chatTextExtMIME {
		if mime == allowed {
			return true
		}
	}
	switch mime {
	case "text/x-yaml", "application/x-yaml", "application/javascript", "text/xml":
		return true
	default:
		return strings.HasPrefix(mime, "text/")
	}
}

// ValidateChatTextFile checks size and UTF-8 for a chat text attachment.
func ValidateChatTextFile(filename string, data []byte) (string, error) {
	if len(data) == 0 {
		return "", fmt.Errorf("text file is empty")
	}
	if len(data) > MaxChatFileBytes {
		return "", fmt.Errorf("text files must be %dKB or smaller", MaxChatFileBytes/1024)
	}
	mime, ok := ChatTextFileMIME(filename)
	if !ok {
		return "", fmt.Errorf("unsupported text file type")
	}
	if !utf8.Valid(data) {
		return "", fmt.Errorf("text file must be valid UTF-8")
	}
	return mime, nil
}

// FilePartAsText wraps file bytes for models without DocumentIn.
func FilePartAsText(name string, data []byte) string {
	label := strings.TrimSpace(name)
	if label == "" {
		label = "file"
	}
	body := string(data)
	var b strings.Builder
	fmt.Fprintf(&b, "<file name=%q>\n%s", label, body)
	if !strings.HasSuffix(body, "\n") {
		b.WriteByte('\n')
	}
	b.WriteString("</file>")
	return b.String()
}
