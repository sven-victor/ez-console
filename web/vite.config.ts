/**
 * Copyright 2025 Sven Victor
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { defineConfig, UserConfig, ConfigEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import dts from 'vite-plugin-dts'
import path from 'path'
import pkg from './package.json'
import fs from 'fs'

function toSnakeCase(str: string) {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase();
}

// translation, common, inbox, and task share one chunk.
const I18N_SHELL_NS = new Set(['shell', 'translation', 'common', 'inbox', 'task', 'search']);

function i18nChunkName(id: string): string | undefined {
  if (!id.includes('/src/i18n/') || /\/i18n\/(?:index|backend)\.ts$/.test(id) || id.endsWith('.test.ts')) {
    return undefined;
  }
  const relative = id.split('/src/i18n/')[1].replace(/\.[^.]+$/, '');
  const [lng, ns] = relative.split(/[\\/]/);
  if (!ns || I18N_SHELL_NS.has(ns)) return `i18n-${lng}-shell`;
  return `i18n-${lng}-${ns}`;
}

const baseConfig: UserConfig = {
  base: '/console/',
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5174,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/.well-known': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: process.env.NODE_ENV !== 'production',
    rollupOptions: {
      treeshake: true,
      output: {
        entryFileNames: 'assets/[name].[hash].js',
        chunkFileNames: 'assets/[name].[hash].js',
        assetFileNames: 'assets/[name].[hash].[ext]',
        manualChunks(id) {
          if (id.includes('/node_modules/chart.js/') || id.includes('/node_modules/react-chartjs-2/')) return 'chartjs';
          if (id.includes('/node_modules/highlight.js/')) return 'highlight';
          if (id.includes('/src/components/AIChat.tsx')) return 'ai-chat';
          if (id.includes('/src/components/AIChatLayout.tsx')) return 'ai-chat-layout';
          if (id.includes('/src/components/JsonSchemaConfigForm/') && !id.includes('/src/components/JsonSchemaConfigForm/index.tsx')) return 'json-schema-config-form';
          if (id.includes('/src/components/MarkdownViewer.tsx')) return 'markdown-viewer';
          if (id.includes('/node_modules/react-syntax-highlighter/')) return 'highlighter';
          if (id.includes('/node_modules/mermaid/')) return 'mermaid';
          if (id.includes('/node_modules/refractor/')) return 'refractor';
          // One chunk for the whole CodeMirror graph. `codemirror` and
          // @uiw/codemirror-extensions-basic-setup import @codemirror/*, while
          // @codemirror/view imports style-mod. Leaving either side in vendor
          // makes those chunks import each other and crashes on load
          // ("Cannot access '…' before initialization").
          if (
            id.includes('/node_modules/@uiw/react-codemirror/') ||
            id.includes('/node_modules/@uiw/codemirror-extensions-basic-setup/') ||
            id.includes('/node_modules/codemirror/') ||
            id.includes('/node_modules/@codemirror/')
            // id.includes('/node_modules/@lezer/') ||
            // id.includes('/node_modules/style-mod/') ||
            // id.includes('/node_modules/crelt/') ||
            // id.includes('/node_modules/w3c-keyname/') ||
            // id.includes('/node_modules/@marijn/find-cluster-break/')
          ) return 'codemirror';
          if (id.includes('/node_modules/@ant-design/x/') || id.includes('/node_modules/@ant-design/x-markdown/') || id.includes('/node_modules/@ant-design/x-sdk/')) return 'ant-design-x';
          if (id.includes('/node_modules/lodash/') || id.includes('/node_modules/lodash-es/')) return `lodash`;
          if (id.includes('node_modules')) return 'vendor';
          if (id.includes('/src/main.tsx') || id.includes('/src/App.tsx') || id.includes('/src/components/Layout.tsx') || id.includes('/src/routes/')) return 'index';
          if (id.includes('/src/contexts/') || id.includes('/src/hooks/')) return "contexts";
          if (id.includes('/src/pages/system/settings/SystemSettings')) return 'system-settings';
          if (id.includes('/src/pages/system/settings')) return 'settings';
          if (id.includes('/src/pages/system/audit')) return 'audit';
          if (id.includes('/src/pages/authorization/user')) return 'users';
          if (id.includes('/src/pages/authorization/role')) return 'roles';
          if (id.includes('/src/pages/authorization/service-account')) return 'service-accounts';
          if (id.includes('/src/pages/profile')) return 'profile';
          const localeChunk = i18nChunkName(id);
          if (localeChunk) return localeChunk;
          if (id.includes('/src/i18n/') || id.includes('/src/utils/') || id.includes('/src/constants/') || id.includes('/src/api/')) return 'base';
          if (id.includes('/src/components/')) return 'components';
          if (id.startsWith('\x00')) {
            return "vite";
          };
          return toSnakeCase(path.basename(id, path.extname(id)))
        }
      },
    }
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
      },
    },
  },
}

// https://vitejs.dev/config/
export default defineConfig((env: ConfigEnv) => {
  if (env.mode === 'lib') {
    return {
      ...baseConfig,
      base: '/',
      plugins: [
        visualizer({
          filename: '../dist/stats.html',
          gzipSize: true
        }),
        ...(baseConfig.plugins || []),
        dts({
          insertTypesEntry: true,
          entryRoot: 'src',
          outDir: 'types',
          copyDtsFiles: true,
          rollupTypes: true,
          afterBuild(emittedFiles) {
            for (const key of Array.from(emittedFiles.keys())) {
              let content = emittedFiles.get(key) || '';
              if (content.includes('export declare namespace API_RENAME')) {
                content = content.replace('export declare namespace API_RENAME', 'export declare namespace API');
              }
              fs.writeFileSync(key, content);
            }
          },
        })
      ],
      build: {
        ...baseConfig.build,
        outDir: 'lib',
        lib: {
          entry: './src/index.ts',
          name: 'EZ-Console',
          formats: ['es', 'cjs'],
          fileName: (format) => `ez-console.${format}.js`,
        },
        sourcemap: false,
        rollupOptions: {
          ...(baseConfig.build?.rollupOptions || {}),
          treeshake: true,
          output: {
            ...(baseConfig.build?.rollupOptions?.output || {}),
            entryFileNames: 'ez-console.[format].js',
            chunkFileNames: '[format]/[name].js',
            assetFileNames: (chunkInfo) => {
              if (chunkInfo.names?.find((name) => name === 'style.css' || name === 'ez-console.css')) {
                return "style.css"
              }
              return 'assets/[name].[ext]'
            },
          },
          external: [
            ...Object.keys(pkg.peerDependencies),
          ],
        },
        cssCodeSplit: false
      }
    }
  }
  return baseConfig
})
