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
	"strings"
	"testing"
)

func TestValidateChatTextFile(t *testing.T) {
	mime, err := ValidateChatTextFile("notes.md", []byte("# hi\n"))
	if err != nil || mime != "text/markdown" {
		t.Fatalf("mime=%q err=%v", mime, err)
	}
	if _, err := ValidateChatTextFile("notes.md", make([]byte, MaxChatFileBytes+1)); err == nil {
		t.Fatal("expected size error")
	}
	if _, err := ValidateChatTextFile("notes.bin", []byte("x")); err == nil {
		t.Fatal("expected type error")
	}
	if _, err := ValidateChatTextFile("notes.md", []byte{0xff, 0xfe, 0x00}); err == nil {
		t.Fatal("expected utf-8 error")
	}
}

func TestFilePartAsText(t *testing.T) {
	got := FilePartAsText("a.py", []byte("x = 1"))
	if !strings.Contains(got, `name="a.py"`) || !strings.Contains(got, "x = 1\n") || !strings.HasSuffix(got, "</file>") {
		t.Fatalf("%q", got)
	}
}
