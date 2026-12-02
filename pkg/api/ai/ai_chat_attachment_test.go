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

package aiapi

import (
	"bytes"
	"context"
	"encoding/json"
	"image"
	"image/color"
	"image/png"
	"io"
	"mime/multipart"
	"net/http"
	"net/http/httptest"
	"net/textproto"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/service"
)

type fakeChatAttachmentSaver struct {
	service.FileService
	ownerID     string
	filename    string
	contentType string
	body        []byte
	calls       int
}

func (f *fakeChatAttachmentSaver) SaveChatAttachment(ctx context.Context, ownerID, filename, contentType string, r io.Reader) (*model.File, error) {
	body, err := io.ReadAll(r)
	if err != nil {
		return nil, err
	}
	f.calls++
	f.ownerID = ownerID
	f.filename = filename
	f.contentType = contentType
	f.body = body
	return &model.File{
		Name:     filename,
		MimiType: contentType,
		Owner:    ownerID,
		Size:     int64(len(body)),
		Access:   model.AccessTypeOwner,
		Type:     model.FileTypeChat,
	}, nil
}

func TestUploadChatAttachment(t *testing.T) {
	gin.SetMode(gin.TestMode)

	t.Run("png is stored as jpeg", func(t *testing.T) {
		saver := &fakeChatAttachmentSaver{}
		rec := postChatAttachment(t, saver, "square.png", "image/png", tinyPNG(t))

		require.Equal(t, http.StatusOK, rec.Code)
		var resp struct {
			Code string     `json:"code"`
			Data model.File `json:"data"`
		}
		require.NoError(t, json.Unmarshal(rec.Body.Bytes(), &resp))
		require.Equal(t, "0", resp.Code)
		require.Equal(t, "square.jpg", resp.Data.Name)
		require.Equal(t, model.AccessTypeOwner, resp.Data.Access)
		require.Equal(t, model.FileTypeChat, resp.Data.Type)
		require.Equal(t, 1, saver.calls)
		require.Equal(t, "user-1", saver.ownerID)
		require.Equal(t, "square.jpg", saver.filename)
		require.Equal(t, "image/jpeg", saver.contentType)
		require.NotEmpty(t, saver.body)
		require.True(t, bytes.HasPrefix(saver.body, []byte{0xff, 0xd8, 0xff}))
	})

	t.Run("bmp is rejected", func(t *testing.T) {
		saver := &fakeChatAttachmentSaver{}
		rec := postChatAttachment(t, saver, "picture.bmp", "image/bmp", []byte("BMxxxx"))

		require.Equal(t, http.StatusBadRequest, rec.Code)
		code, msg := errorCodeAndMessage(t, rec)
		require.Equal(t, "E4001", code)
		require.Equal(t, "BMP images are not supported", msg)
		require.Zero(t, saver.calls)
	})

	t.Run("non-audio body labeled audio/wav is rejected", func(t *testing.T) {
		saver := &fakeChatAttachmentSaver{}
		rec := postChatAttachment(t, saver, "clip.wav", "audio/wav", []byte{0x00, 0x01, 0x02})

		require.Equal(t, http.StatusBadRequest, rec.Code)
		code, _ := errorCodeAndMessage(t, rec)
		require.Equal(t, "E4001", code)
		require.Zero(t, saver.calls)
	})

	t.Run("audio over 512KB is rejected", func(t *testing.T) {
		saver := &fakeChatAttachmentSaver{}
		rec := postChatAttachment(t, saver, "clip.wav", "audio/wav", oversizedWAV())

		require.Equal(t, http.StatusBadRequest, rec.Code)
		code, msg := errorCodeAndMessage(t, rec)
		require.Equal(t, "E4001", code)
		require.Equal(t, "audio exceeds 512KB", msg)
		require.Zero(t, saver.calls)
	})

	t.Run("markdown text file is stored", func(t *testing.T) {
		saver := &fakeChatAttachmentSaver{}
		rec := postChatAttachment(t, saver, "notes.md", "text/markdown", []byte("# hello\n"))

		require.Equal(t, http.StatusOK, rec.Code)
		require.Equal(t, 1, saver.calls)
		require.Equal(t, "notes.md", saver.filename)
		require.Equal(t, "text/markdown", saver.contentType)
		require.Equal(t, []byte("# hello\n"), saver.body)
	})

	t.Run("oversized text file is rejected", func(t *testing.T) {
		saver := &fakeChatAttachmentSaver{}
		body := make([]byte, 256*1024+1)
		for i := range body {
			body[i] = 'a'
		}
		rec := postChatAttachment(t, saver, "notes.md", "text/markdown", body)

		require.Equal(t, http.StatusBadRequest, rec.Code)
		code, _ := errorCodeAndMessage(t, rec)
		require.Equal(t, "E4001", code)
		require.Zero(t, saver.calls)
	})

	t.Run("route requires chat create", func(t *testing.T) {
		router := gin.New()
		(&AIChatController{service: &service.Service{FileService: &fakeChatAttachmentSaver{}}}).RegisterRoutes(router.Group("/api/ai"))
		req := httptest.NewRequest(http.MethodPost, "/api/ai/chat/attachments", nil)
		rec := httptest.NewRecorder()
		router.ServeHTTP(rec, req)

		require.Equal(t, http.StatusUnauthorized, rec.Code)
		code, msg := errorCodeAndMessage(t, rec)
		require.Equal(t, "E4012", code)
		require.Equal(t, "Unauthorized", msg)
	})
}

func postChatAttachment(t *testing.T, saver *fakeChatAttachmentSaver, filename, partType string, body []byte) *httptest.ResponseRecorder {
	t.Helper()
	var buf bytes.Buffer
	writer := multipart.NewWriter(&buf)
	header := make(textproto.MIMEHeader)
	header.Set("Content-Disposition", `form-data; name="file"; filename="`+filename+`"`)
	if partType != "" {
		header.Set("Content-Type", partType)
	}
	part, err := writer.CreatePart(header)
	require.NoError(t, err)
	_, err = part.Write(body)
	require.NoError(t, err)
	require.NoError(t, writer.Close())

	req := httptest.NewRequest(http.MethodPost, "/api/ai/chat/attachments", &buf)
	req.Header.Set("Content-Type", writer.FormDataContentType())
	rec := httptest.NewRecorder()

	ctrl := &AIChatController{service: &service.Service{FileService: saver}}
	router := gin.New()
	router.POST("/api/ai/chat/attachments", func(c *gin.Context) {
		c.Set("user_id", "user-1")
		ctrl.UploadChatAttachment(c)
	})
	router.ServeHTTP(rec, req)
	return rec
}

func tinyPNG(t *testing.T) []byte {
	t.Helper()
	img := image.NewNRGBA(image.Rect(0, 0, 2, 2))
	img.Set(0, 0, color.RGBA{R: 255, A: 255})
	var buf bytes.Buffer
	require.NoError(t, png.Encode(&buf, img))
	return buf.Bytes()
}

func oversizedWAV() []byte {
	body := make([]byte, 512*1024+1)
	copy(body, []byte("RIFF"))
	copy(body[8:], []byte("WAVE"))
	return body
}

func errorCodeAndMessage(t *testing.T, rec *httptest.ResponseRecorder) (string, string) {
	t.Helper()
	var resp struct {
		Code string `json:"code"`
		Err  string `json:"err"`
	}
	require.NoError(t, json.Unmarshal(rec.Body.Bytes(), &resp))
	return resp.Code, resp.Err
}
