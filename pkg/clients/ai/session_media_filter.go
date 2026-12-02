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
	"context"

	"github.com/sven-victor/ez-agent/memory"
	"github.com/sven-victor/ez-agent/message"
)

// WithoutAudioSessionStore wraps store so Load replaces audio parts with a short
// text placeholder. Use when the active model cannot encode input_audio.
func WithoutAudioSessionStore(store memory.SessionStore) memory.SessionStore {
	if store == nil {
		return nil
	}
	return &audioFilteredSessionStore{inner: store}
}

type audioFilteredSessionStore struct {
	inner memory.SessionStore
}

func (s *audioFilteredSessionStore) Load(ctx context.Context, id string) (*memory.Session, error) {
	sess, err := s.inner.Load(ctx, id)
	if err != nil || sess == nil {
		return sess, err
	}
	for i := range sess.Messages {
		sess.Messages[i].Parts = replaceAudioPartsWithText(sess.Messages[i].Parts)
	}
	return sess, nil
}

func (s *audioFilteredSessionStore) Save(ctx context.Context, sess *memory.Session) error {
	return s.inner.Save(ctx, sess)
}

func (s *audioFilteredSessionStore) Append(ctx context.Context, id string, msgs ...message.Message) error {
	return s.inner.Append(ctx, id, msgs...)
}

func (s *audioFilteredSessionStore) ReplaceAll(ctx context.Context, id string, msgs []message.Message) error {
	return s.inner.ReplaceAll(ctx, id, msgs)
}

func replaceAudioPartsWithText(parts []message.Part) []message.Part {
	if len(parts) == 0 {
		return parts
	}
	out := make([]message.Part, 0, len(parts))
	for _, part := range parts {
		if _, ok := part.(message.Audio); ok {
			out = append(out, message.Text{Text: MediaUnavailableText("audio")})
			continue
		}
		out = append(out, part)
	}
	return out
}
