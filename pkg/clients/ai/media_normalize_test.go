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
	"image"
	"image/color"
	"image/gif"
	"image/png"
	"strings"
	"testing"
)

func TestNormalizeChatImageScalesPNG(t *testing.T) {
	src := image.NewRGBA(image.Rect(0, 0, 4000, 1000))
	var buf bytes.Buffer
	if err := png.Encode(&buf, src); err != nil {
		t.Fatal(err)
	}
	out, mime, _, err := NormalizeChatImage(buf.Bytes())
	if err != nil {
		t.Fatal(err)
	}
	if mime != "image/jpeg" {
		t.Fatalf("mime %s", mime)
	}
	cfg, _, err := image.DecodeConfig(bytes.NewReader(out))
	if err != nil {
		t.Fatal(err)
	}
	if cfg.Width != 1568 || cfg.Height != 392 {
		t.Fatalf("size %dx%d", cfg.Width, cfg.Height)
	}
	if len(out) > 512*1024 {
		t.Fatalf("bytes %d", len(out))
	}
}

func TestNormalizeChatImageRejectsBMP(t *testing.T) {
	_, _, _, err := NormalizeChatImage([]byte("BMxxxx"))
	if err == nil || !strings.Contains(err.Error(), "BMP") {
		t.Fatalf("err %v", err)
	}
}

func TestValidateChatAudioRejectsOversize(t *testing.T) {
	_, err := ValidateChatAudio(bytes.Repeat([]byte{0}, 512*1024+1), "audio/wav")
	if err == nil {
		t.Fatal("expected error")
	}
}

func TestNormalizeChatImageRejectsLargeGIF(t *testing.T) {
	src := image.NewPaletted(image.Rect(0, 0, 2000, 10), color.Palette{color.Black, color.White})
	var buf bytes.Buffer
	if err := gif.Encode(&buf, src, nil); err != nil {
		t.Fatal(err)
	}
	_, _, _, err := NormalizeChatImage(buf.Bytes())
	if err == nil {
		t.Fatal("expected GIF over the pixel cap to fail")
	}
}
