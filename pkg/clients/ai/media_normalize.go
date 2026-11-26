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
	"fmt"
	"image"
	_ "image/gif"
	"image/jpeg"
	_ "image/png"

	_ "golang.org/x/image/webp"
)

const (
	chatImageMaxEdge     = 8000
	chatImageMaxPixels   = 16_000_000
	chatImageLongEdge    = 1568
	chatMediaMaxBytes    = 512 * 1024
	chatJPEGQualityStart = 80
	chatJPEGQualityMin   = 40
	chatJPEGQualityStep  = 10

	chatImageJPEGName = "image.jpg"
	chatImageGIFName  = "image.gif"
)

// NormalizeChatImage returns provider-safe image bytes.
// PNG, JPEG, and WebP are scaled with nearest-neighbor sampling so the long edge is at most 1568px, then encoded as JPEG.
// The returned name is image.jpg for that JPEG, or image.gif when a GIF is already within the edge and size limits and is returned unchanged.
// BMP and any other type are rejected. Callers can return the error text as E4001.
func NormalizeChatImage(data []byte) (out []byte, mime, name string, err error) {
	if bytes.HasPrefix(data, []byte("BM")) {
		return nil, "", "", fmt.Errorf("BMP images are not supported")
	}

	cfg, format, err := image.DecodeConfig(bytes.NewReader(data))
	if err != nil {
		return nil, "", "", fmt.Errorf("unsupported image format")
	}
	switch format {
	case "png", "jpeg", "gif", "webp":
	default:
		return nil, "", "", fmt.Errorf("unsupported image format")
	}
	if cfg.Width <= 0 || cfg.Height <= 0 {
		return nil, "", "", fmt.Errorf("image dimensions are invalid")
	}
	if cfg.Width > chatImageMaxEdge || cfg.Height > chatImageMaxEdge {
		return nil, "", "", fmt.Errorf("image width or height exceeds %d pixels", chatImageMaxEdge)
	}
	if int64(cfg.Width)*int64(cfg.Height) > int64(chatImageMaxPixels) {
		return nil, "", "", fmt.Errorf("image exceeds %d pixels", chatImageMaxPixels)
	}

	if format == "gif" {
		if cfg.Width <= chatImageLongEdge && cfg.Height <= chatImageLongEdge && len(data) <= chatMediaMaxBytes {
			return bytes.Clone(data), "image/gif", chatImageGIFName, nil
		}
		return nil, "", "", fmt.Errorf("GIF image exceeds the 1568 pixel edge or 512KB size limit")
	}

	img, _, err := image.Decode(bytes.NewReader(data))
	if err != nil {
		return nil, "", "", fmt.Errorf("failed to decode image: %w", err)
	}
	scaled := scaleChatImageNearest(img, chatImageLongEdge)
	encoded, err := encodeChatJPEG(scaled)
	if err != nil {
		return nil, "", "", err
	}
	return encoded, "image/jpeg", chatImageJPEGName, nil
}

// scaleChatImageNearest scales src so its long edge is at most maxEdge.
// Sampling is nearest-neighbor. Images already within the limit are returned unchanged.
func scaleChatImageNearest(src image.Image, maxEdge int) image.Image {
	bounds := src.Bounds()
	srcW := bounds.Dx()
	srcH := bounds.Dy()
	long := srcW
	if srcH > long {
		long = srcH
	}
	if long <= maxEdge || srcW <= 0 || srcH <= 0 {
		return src
	}

	dstW := srcW * maxEdge / long
	dstH := srcH * maxEdge / long
	if dstW < 1 {
		dstW = 1
	}
	if dstH < 1 {
		dstH = 1
	}

	dst := image.NewRGBA(image.Rect(0, 0, dstW, dstH))
	for y := 0; y < dstH; y++ {
		sy := bounds.Min.Y + y*srcH/dstH
		for x := 0; x < dstW; x++ {
			sx := bounds.Min.X + x*srcW/dstW
			dst.Set(x, y, src.At(sx, sy))
		}
	}
	return dst
}

// encodeChatJPEG encodes img as JPEG, lowering quality from 80 to 40 until the result is within 512KB.
func encodeChatJPEG(img image.Image) ([]byte, error) {
	var buf bytes.Buffer
	for quality := chatJPEGQualityStart; quality >= chatJPEGQualityMin; quality -= chatJPEGQualityStep {
		buf.Reset()
		if err := jpeg.Encode(&buf, img, &jpeg.Options{Quality: quality}); err != nil {
			return nil, fmt.Errorf("failed to encode JPEG: %w", err)
		}
		if buf.Len() <= chatMediaMaxBytes {
			return bytes.Clone(buf.Bytes()), nil
		}
	}
	return nil, fmt.Errorf("normalized image exceeds 512KB")
}

// ValidateChatAudio accepts audio/wav, audio/mpeg, audio/mp4, and audio/webm up to 512KB.
// Audio is not transcoded. Callers can return the error text as E4001.
func ValidateChatAudio(data []byte, headerMIME string) (mime string, err error) {
	switch headerMIME {
	case "audio/wav", "audio/mpeg", "audio/mp4", "audio/webm":
	default:
		return "", fmt.Errorf("unsupported audio type %s", headerMIME)
	}
	if len(data) > chatMediaMaxBytes {
		return "", fmt.Errorf("audio exceeds 512KB")
	}
	return headerMIME, nil
}
