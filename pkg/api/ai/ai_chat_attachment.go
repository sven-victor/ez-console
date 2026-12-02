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
	"io"
	"net/http"
	"path"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/sven-victor/ez-console/pkg/clients/ai"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/service"
	"github.com/sven-victor/ez-console/pkg/util"
)

const chatAttachmentMaxBody = 8 << 20

// chatAttachmentSaver stores one normalized chat attachment for an owner.
type chatAttachmentSaver interface {
	SaveChatAttachment(ctx context.Context, ownerID, filename, contentType string, r io.Reader) (*model.File, error)
}

var _ chatAttachmentSaver = (*service.Service)(nil)

// UploadChatAttachment uploads one chat image, audio, or text/code attachment.
//
//	@Summary		Upload chat attachment
//	@Description	Normalize and store one chat image, audio, or text/code file for the current user. The request body is limited to 8MB.
//	@ID				uploadChatAttachment
//	@Tags			AI/Chat
//	@Accept			multipart/form-data
//	@Produce		json
//	@Param			file	formData	file	true	"Image, audio, or text/code file"
//	@Success		200		{object}	util.Response[model.File]
//	@Failure		400		{object}	util.ErrorResponse
//	@Failure		401		{object}	util.ErrorResponse
//	@Router			/api/ai/chat/attachments [post]
func (c *AIChatController) UploadChatAttachment(ctx *gin.Context) {
	if ctx.Request.Body != nil {
		ctx.Request.Body = http.MaxBytesReader(ctx.Writer, ctx.Request.Body, chatAttachmentMaxBody)
	}

	userID, exists := ctx.Get("user_id")
	ownerID, ok := userID.(string)
	if !exists || !ok || ownerID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "User not authenticated"))
		return
	}
	if c.service == nil {
		util.RespondWithError(ctx, util.NewErrorMessage("E5001", "chat attachment storage is unavailable"))
		return
	}
	var saver chatAttachmentSaver = c.service

	fileHeader, err := ctx.FormFile("file")
	if err != nil {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", err.Error()))
		return
	}
	file, err := fileHeader.Open()
	if err != nil {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", err.Error()))
		return
	}
	defer file.Close()

	data, err := io.ReadAll(file)
	if err != nil {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", err.Error()))
		return
	}

	filename := fileHeader.Filename
	contentType := ""
	payload := data
	if mimeType, isAudio := sniffedChatAudioMIME(data); isAudio {
		validated, err := ai.ValidateChatAudio(data, mimeType)
		if err != nil {
			util.RespondWithError(ctx, util.NewErrorMessage("E4001", err.Error()))
			return
		}
		contentType = validated
	} else if textMIME, err := ai.ValidateChatTextFile(filename, data); err == nil {
		contentType = textMIME
	} else if _, textExtOK := ai.ChatTextFileMIME(filename); textExtOK {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", err.Error()))
		return
	} else {
		normalized, mimeType, _, err := ai.NormalizeChatImage(data)
		if err != nil {
			util.RespondWithError(ctx, util.NewErrorMessage("E4001", err.Error()))
			return
		}
		payload = normalized
		contentType = mimeType
		if mimeType == "image/jpeg" {
			filename = chatJPEGFilename(filename)
		}
	}

	saved, err := saver.SaveChatAttachment(ctx, ownerID, filename, contentType, bytes.NewReader(payload))
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}
	util.RespondWithSuccess(ctx, http.StatusOK, saved)
}

// sniffedChatAudioMIME reports whether data has a chat audio signature.
// Only WAV, MP3, MP4, and WebM signatures are accepted. A declared Content-Type is ignored.
func sniffedChatAudioMIME(data []byte) (string, bool) {
	switch http.DetectContentType(data) {
	case "audio/wave", "audio/wav":
		return "audio/wav", true
	case "audio/mpeg":
		return "audio/mpeg", true
	case "audio/mp4", "video/mp4":
		return "audio/mp4", true
	case "audio/webm", "video/webm":
		return "audio/webm", true
	default:
		return "", false
	}
}

func chatJPEGFilename(filename string) string {
	base := strings.TrimSuffix(filename, path.Ext(filename))
	base = strings.TrimSpace(base)
	if base == "" || base == "." {
		return "image.jpg"
	}
	return base + ".jpg"
}
