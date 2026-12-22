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

package middleware

import (
	"bytes"
	"net/http"
	"net/http/httptest"
	"sync"
	"testing"

	"github.com/gin-gonic/gin"
	"github.com/go-kit/log/level"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-utils/log"
)

type syncBuffer struct {
	mu  sync.Mutex
	buf bytes.Buffer
}

func (b *syncBuffer) Write(p []byte) (int, error) {
	b.mu.Lock()
	defer b.mu.Unlock()
	return b.buf.Write(p)
}

func (b *syncBuffer) String() string {
	b.mu.Lock()
	defer b.mu.Unlock()
	return b.buf.String()
}

func captureDefaultLogger(t *testing.T) *syncBuffer {
	t.Helper()
	buf := &syncBuffer{}
	prev := log.GetDefaultLogger()
	log.SetDefaultLogger(log.New(log.WithWriter(buf), log.WithConfig(log.MustNewConfig("info", "logfmt"))))
	t.Cleanup(func() {
		log.SetDefaultLogger(prev)
	})
	return buf
}

func setupLogEngine(t *testing.T) *gin.Engine {
	t.Helper()
	gin.SetMode(gin.TestMode)
	r := gin.New()
	r.Use(Log("test"))
	return r
}

func TestLogWritesRequestAndResponseAccessLogs(t *testing.T) {
	buf := captureDefaultLogger(t)
	r := setupLogEngine(t)
	r.GET("/loud", func(c *gin.Context) {
		c.String(http.StatusOK, "ok")
	})

	w := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodGet, "/loud", nil)
	r.ServeHTTP(w, req)

	require.Equal(t, http.StatusOK, w.Code)
	require.NotEmpty(t, w.Header().Get("Trace-Id"))
	out := buf.String()
	require.Contains(t, out, `msg="HTTP request received."`)
	require.Contains(t, out, `msg="HTTP response send."`)
	require.Contains(t, out, "httpURI=/loud")
}

func TestWithoutLogSkipsRequestAndResponseAccessLogs(t *testing.T) {
	buf := captureDefaultLogger(t)
	r := setupLogEngine(t)
	quiet := WithoutLog(r.Group("/quiet"))
	quiet.GET("", func(c *gin.Context) {
		c.String(http.StatusOK, "ok")
	})
	r.GET("/loud", func(c *gin.Context) {
		c.String(http.StatusOK, "ok")
	})

	quietResp := httptest.NewRecorder()
	r.ServeHTTP(quietResp, httptest.NewRequest(http.MethodGet, "/quiet", nil))
	require.Equal(t, http.StatusOK, quietResp.Code)
	require.NotEmpty(t, quietResp.Header().Get("Trace-Id"))
	require.NotContains(t, buf.String(), `msg="HTTP request received."`)
	require.NotContains(t, buf.String(), `msg="HTTP response send."`)

	loudResp := httptest.NewRecorder()
	r.ServeHTTP(loudResp, httptest.NewRequest(http.MethodGet, "/loud", nil))
	require.Equal(t, http.StatusOK, loudResp.Code)
	out := buf.String()
	require.Contains(t, out, `msg="HTTP request received."`)
	require.Contains(t, out, `msg="HTTP response send."`)
	require.Contains(t, out, "httpURI=/loud")
	require.NotContains(t, out, "httpURI=/quiet")
}

func TestWithoutLogKeepsHandlerAndPanicLogs(t *testing.T) {
	buf := captureDefaultLogger(t)
	r := setupLogEngine(t)
	quiet := WithoutLog(r.Group("/quiet"))
	quiet.GET("/biz", func(c *gin.Context) {
		logger := log.GetContextLogger(c)
		level.Info(logger).Log("msg", "handler business log")
		c.String(http.StatusOK, "ok")
	})
	quiet.GET("/panic", func(c *gin.Context) {
		panic("boom")
	})

	bizResp := httptest.NewRecorder()
	r.ServeHTTP(bizResp, httptest.NewRequest(http.MethodGet, "/quiet/biz", nil))
	require.Equal(t, http.StatusOK, bizResp.Code)
	require.Contains(t, buf.String(), `msg="handler business log"`)
	require.NotContains(t, buf.String(), `msg="HTTP request received."`)
	require.NotContains(t, buf.String(), `msg="HTTP response send."`)

	panicResp := httptest.NewRecorder()
	r.ServeHTTP(panicResp, httptest.NewRequest(http.MethodGet, "/quiet/panic", nil))
	require.Equal(t, http.StatusInternalServerError, panicResp.Code)
	out := buf.String()
	require.Contains(t, out, "recover from panic situation")
	require.Contains(t, out, "boom")
	require.NotContains(t, out, `msg="HTTP request received."`)
	require.NotContains(t, out, `msg="HTTP response send."`)
}

func TestWithoutLogCanStackWithWithoutAuthentication(t *testing.T) {
	buf := captureDefaultLogger(t)
	gin.SetMode(gin.TestMode)
	r := gin.New()
	r.Use(Log("test"))
	api := r.Group("/api")
	api.Use(func(c *gin.Context) {
		if withoutAuthentication(c) {
			c.Next()
			return
		}
		c.AbortWithStatus(http.StatusUnauthorized)
	})
	public := WithoutLog(WithoutAuthentication(api.Group("/public")))
	public.GET("", func(c *gin.Context) {
		c.String(http.StatusOK, "ok")
	})

	w := httptest.NewRecorder()
	r.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/api/public", nil))
	require.Equal(t, http.StatusOK, w.Code)
	require.NotContains(t, buf.String(), `msg="HTTP request received."`)
	require.NotContains(t, buf.String(), `msg="HTTP response send."`)
}

func TestWithoutLogMiddlewareOnRouteDoesNotSkipAccessLogs(t *testing.T) {
	buf := captureDefaultLogger(t)
	r := setupLogEngine(t)
	r.GET("/late", WithoutLogMiddleware(), func(c *gin.Context) {
		c.String(http.StatusOK, "ok")
	})

	w := httptest.NewRecorder()
	r.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/late", nil))
	require.Equal(t, http.StatusOK, w.Code)
	out := buf.String()
	require.Contains(t, out, `msg="HTTP request received."`)
	require.Contains(t, out, `msg="HTTP response send."`)
}
