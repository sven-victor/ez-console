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

package service

import (
	"testing"
	"time"

	"github.com/stretchr/testify/require"
)

func TestTaskProgressReporterThrottlesWrites(t *testing.T) {
	now := time.Date(2026, 12, 23, 14, 0, 0, 0, time.UTC)
	var writes []int
	reporter := newTaskProgressReporter(5*time.Second, func() time.Time { return now }, func(progress int) {
		writes = append(writes, progress)
	})

	reporter.Report(10)
	require.Equal(t, []int{10}, writes)

	now = now.Add(2 * time.Second)
	reporter.Report(20)
	reporter.Report(30)
	require.Equal(t, []int{10}, writes)

	now = now.Add(3 * time.Second)
	reporter.Report(40)
	require.Equal(t, []int{10, 40}, writes)
}

func TestTaskProgressReporterWritesHundredImmediately(t *testing.T) {
	now := time.Date(2026, 12, 23, 14, 0, 0, 0, time.UTC)
	var writes []int
	reporter := newTaskProgressReporter(5*time.Second, func() time.Time { return now }, func(progress int) {
		writes = append(writes, progress)
	})

	reporter.Report(10)
	now = now.Add(time.Second)
	reporter.Report(100)
	require.Equal(t, []int{10, 100}, writes)
}

func TestTaskProgressReporterFlushWritesPendingProgress(t *testing.T) {
	now := time.Date(2026, 12, 23, 14, 0, 0, 0, time.UTC)
	var writes []int
	reporter := newTaskProgressReporter(5*time.Second, func() time.Time { return now }, func(progress int) {
		writes = append(writes, progress)
	})

	reporter.Report(10)
	now = now.Add(time.Second)
	reporter.Report(55)
	require.Equal(t, []int{10}, writes)

	reporter.Flush()
	require.Equal(t, []int{10, 55}, writes)
}
