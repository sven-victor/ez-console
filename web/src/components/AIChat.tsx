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

import api from '@/service/api';
import {
  CloseOutlined,
  DeleteOutlined,
  HistoryOutlined,
  PlusOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import {
  Bubble,
  BubbleListProps,
  Conversations,
  XProvider,
  CodeHighlighter,
  Mermaid,
} from '@ant-design/x';
import { AbstractChatProvider, TransformMessage, useXChat, XRequest, XRequestOptions } from '@ant-design/x-sdk';
import { useXConversations, type MessageInfo } from '@ant-design/x-sdk';
import { type ComponentProps, XMarkdown, XMarkdownProps } from '@ant-design/x-markdown';
import { LuAppWindow, LuPanelRight, LuPictureInPicture2 } from "react-icons/lu";

import { useRequest } from 'ahooks';
import { App, Button, Dropdown, Flex, Radio, Space, Spin, Tooltip } from 'antd';
import { createStyles, useThemeMode } from 'antd-style';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import { normalizeCallAIOptions, useAI, type CallAIArgument, type RegisteredClientTool } from '@/contexts/AIContext';
import { useSite } from '@/contexts/SiteContext';
import classNames from 'classnames';
import { MessageStatus } from '@ant-design/x-sdk/es/x-chat';
import type { BubbleItemType, Info } from '@ant-design/x/es/bubble/interface';
import { HITLCard } from '@/components/HITLCard';
import { ChatMessageActions, type DisplayToolCall } from '@/components/ChatMessageActions';
import { ChatComposer, type ComposerSendPayload, type ComposerValue } from '@/components/chat-composer/ChatComposer';
import { deriveContent } from '@/components/chat-composer/document';
import { ChatPartBody } from '@/components/chat-composer/ChatPartBody';
import { EzFileImage } from '@/components/chat-composer/EzFileImage';
import { partsFromMetadata, userBubbleHasParts } from '@/components/chat-composer/chatParts';
import { clearSentDraft, newId, parseSkillNodeId, setDomainChips, type ChatPart } from '@/components/chat-composer/edit';
import { ezFileDomPurifyConfig } from '@/components/chat-composer/ezFileSanitize';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

const useStyle = createStyles(({ token, css }) => {
  return {
    layoutSelector: css`
      flex: none;
    `,
    layoutSelectorDraggable: css`
      cursor: grab;
      touch-action: none;
    `,
    siderLayout: css`
      width: 100%;
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      background: ${token.colorBgContainer};
      font-family: AlibabaPuHuiTi, ${token.fontFamily}, sans-serif;
    `,
    classicLayout: css`
      width: 100%;
      max-width: 100%;
      min-width: 0;
      height: 70vh;
      display: flex;
      overflow: hidden;
      background: ${token.colorBgContainer};
      font-family: AlibabaPuHuiTi, ${token.fontFamily}, sans-serif;
    `,
    sider: css`
      background: ${token.colorBgLayout}80;
      width: 280px;
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: 0 12px;
      box-sizing: border-box;
    `,
    logo: css`
      display: flex;
      align-items: center;
      justify-content: start;
      padding: 0 24px;
      box-sizing: border-box;
      gap: 8px;
      margin: 24px 0;

      span {
        font-weight: bold;
        color: ${token.colorText};
        font-size: 16px;
      }
    `,
    addBtn: css`
      background: #1677ff0f;
      border: 1px solid #1677ff34;
      height: 40px;
    `,
    conversationsSpin: css`
      height: 100%;
      overflow-y: auto;
    `,
    conversations: css`
      flex: 1;
      overflow-y: auto;
      margin-top: 12px;
      padding: 0;

      .ant-conversations-list {
        padding-inline-start: 0;
      }
    `,
    siderFooter: css`
      border-top: 1px solid ${token.colorBorderSecondary};
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    `,
    chat: css`
      height: 100%;
      flex: 1 1 auto;
      width: auto;
      min-width: 0;
      overflow: hidden;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      padding-block: ${token.paddingSM}px ${token.paddingLG}px;
      gap: 16px;
    `,
    chatPrompt: css`
      .ant-prompts-label {
        color: #000000e0 !important;
      }
      .ant-prompts-desc {
        color: #000000a6 !important;
        width: 100%;
      }
      .ant-prompts-icon {
        color: #000000a6 !important;
      }
    `,
    chatList: css`
      flex: 1;
      min-width: 0;
      overflow: auto;
      .ant-spin-nested-loading{
        height: 100%;
        .ant-spin-container{
          height: 100%;
        }
      }
      .ant-bubble-list{
        .ant-bubble {
          max-width: 100%;
        }
        .ant-bubble-body,
        .ant-bubble-content {
          max-width: 100%;
          min-width: 0;
        }
        .ant-bubble-content {
          overflow-x: auto;
        }
        .ant-bubble-content .x-markdown,
        .ant-bubble-content .ant-codeHighlighter,
        .ant-bubble-content .ant-mermaid,
        .ant-bubble-content pre {
          max-width: 100%;
          min-width: 0;
        }
        .ant-bubble-content .ant-codeHighlighter-code,
        .ant-bubble-content pre,
        .ant-bubble-content .ant-codeHighlighter pre {
          overflow-x: auto;
        }
        .ant-bubble.ant-bubble-start{
          padding-inline-end: 10%;
        }
        /* Live SSE bubbles shrink to text. Stretch the body when HITL cards are in the footer. */
        .ant-bubble.ant-bubble-start:has(.hitl-card-stack) .ant-bubble-body {
          width: 100%;
          max-width: 100%;
        }
        .ant-bubble.ant-bubble-start .ant-bubble-footer:has(.hitl-card-stack),
        .ant-bubble.ant-bubble-start:has(.chat-message-actions.has-tools) .ant-bubble-body,
        .ant-bubble.ant-bubble-start .ant-bubble-footer:has(.chat-message-actions.has-tools) {
          width: 100%;
          max-width: 100%;
        }
        .ant-bubble-end .ant-bubble-footer {
          display: flex;
          justify-content: flex-end;
        }
        .ant-bubble .ant-bubble-footer {
          margin-block-start: 0;
        }
        .ant-bubble{
          padding-block: 8px;
        }
      }
      .ant-bubble-content > .x-markdown > pre{
        margin-top: 16px;
        margin-bottom: 11px;
        code{
          padding: 0px;
        }
      }
      .ant-bubble-end{
        .ant-bubble-content{
          background-color: rgb(22 119 255 / 15%);
        }
      }
      .ant-bubble-list-autoscroll{
        flex-direction: column-reverse;
      }
      .ant-bubble-content-updating {
        background-image: linear-gradient(90deg, #ff6b23 0%, #af3cb8 31%, #53b6ff 89%);
        background-size: 200% 2px;
        background-repeat: no-repeat;
        background-position: 0% 100%;
        animation: loading-line 2s linear infinite;
      }

      @keyframes loading-line {
        from {
          background-position: 0% 100%;
        }
        to {
          background-position: 100% 100%;
        }
      }
    `,
    loadingMessage: css`
      background-image: linear-gradient(90deg, #ff6b23 0%, #af3cb8 31%, #53b6ff 89%);
      background-size: 100% 2px;
      background-repeat: no-repeat;
      background-position: bottom;
    `,
    placeholder: css`
      padding-top: 32px;
    `,

    skillsSelect: css`
      width: 100%;
      max-width: min(95%, 700px);
      margin: 0 20px;
    `,
    sender: css`
      width: 100%;
      max-width: min(90%, 700px);
      margin: 0 auto;
    `,
    speechButton: css`
      font-size: 18px;
      color: ${token.colorText} !important;
    `,
    senderPrompt: css`
      width: 100%;
      max-width: 700px;
      margin: 0 auto;
      color: ${token.colorText};
    `,
  };
});

interface ClientToolPendingCall {
  id: string;
  name: string;
  arguments: string;
  /** Set on calls rebuilt from GET. Resume may run them; opening the session must not. */
  hitlFromHistory?: boolean;
}

interface ChatStreamMessage extends Pick<API.ChatStreamEvent, 'content' | 'role'> {
  parts?: ChatPart[];
  error?: string;
  pendingClientToolCalls?: ClientToolPendingCall[];
  hitlCards?: API.HITLCard[];
  /** Server tool calls shown under the bubble when the system setting is on. */
  toolCalls?: DisplayToolCall[];
  messageId?: string;
  status?: MessageStatus;
}

interface ClientToolSchema {
  name: string;
  description: string;
  parameters: unknown;
}

interface ClientToolResultPayload {
  tool_call_id: string;
  content: string;
}

interface ChatStreamInput {
  content: string;
  sessionId: string;
  domains?: string[];
  skill_ids?: string[];
  ephemeral_system_prompts?: string[];
  client_tools?: ClientToolSchema[];
  client_tool_results?: ClientToolResultPayload[];
  hitl_decisions?: API.HITLDecision[];
  parts?: ChatPart[];
}

interface HITLSubmitState {
  messageId: string | number;
  toolCallId: string;
  optionId: string;
}

function normalizeHITLCard(value: unknown): API.HITLCard | undefined {
  if (value == null || typeof value !== 'object') {
    return undefined;
  }
  const raw = value as Record<string, unknown>;
  if (typeof raw.tool_call_id !== 'string' || raw.tool_call_id === '') {
    return undefined;
  }
  if (raw.kind !== 'approval' && raw.kind !== 'choice') {
    return undefined;
  }
  if (raw.status !== 'pending' && raw.status !== 'decided' && raw.status !== 'abandoned') {
    return undefined;
  }
  if (typeof raw.title !== 'string' || typeof raw.tool_name !== 'string' || !Array.isArray(raw.options)) {
    return undefined;
  }
  const options: API.HITLOption[] = [];
  for (const item of raw.options) {
    if (item == null || typeof item !== 'object') {
      continue;
    }
    const option = item as Record<string, unknown>;
    if (typeof option.id !== 'string' || typeof option.label !== 'string') {
      continue;
    }
    options.push({
      id: option.id,
      label: option.label,
      description: typeof option.description === 'string' ? option.description : '',
      primary: option.primary === true,
    });
  }
  let args = '';
  if (typeof raw.arguments === 'string') {
    args = raw.arguments;
  } else if (raw.arguments != null) {
    try {
      args = JSON.stringify(raw.arguments);
    } catch {
      args = '';
    }
  }
  return {
    tool_call_id: raw.tool_call_id,
    kind: raw.kind,
    title: raw.title,
    tool_name: raw.tool_name,
    arguments: args,
    description: '',
    options,
    status: raw.status,
    selected_option_id: typeof raw.selected_option_id === 'string' ? raw.selected_option_id : '',
  };
}

/** Session metadata is typed as `true` because swag emits a map; read hitl_cards from the runtime object. */
function hitlCardsFromMetadata(metadata: API.AIChatMessage['metadata']): API.HITLCard[] | undefined {
  const value = metadata as unknown;
  if (value == null || typeof value !== 'object') {
    return undefined;
  }
  const raw = (value as { hitl_cards?: unknown }).hitl_cards;
  if (!Array.isArray(raw)) {
    return undefined;
  }
  const cards: API.HITLCard[] = [];
  for (const item of raw) {
    const card = normalizeHITLCard(item);
    if (card) {
      cards.push(card);
    }
  }
  return cards.length > 0 ? cards : undefined;
}

function hasPendingHITLCards(cards: API.HITLCard[] | undefined): boolean {
  return !!cards?.some((card) => card.status === 'pending');
}

/** Decided and abandoned cards stay in metadata but are not shown in the transcript. */
function pendingHITLCards(cards: API.HITLCard[] | undefined): API.HITLCard[] {
  return (cards ?? []).filter((card) => card.status === 'pending');
}

/**
 * Auto browser tools that were interrupted beside pending cards.
 * Approval and ui_choose calls stay on the cards; decided cards do not replay tools.
 * Rebuilt from session history, so callers must not invoke handlers until the user resumes.
 */
function pendingAutoClientToolCalls(
  toolCalls: API.AIToolCall[] | null | undefined,
  cards: API.HITLCard[],
): ClientToolPendingCall[] | undefined {
  if (!hasPendingHITLCards(cards)) {
    return undefined;
  }
  const cardIDs = new Set(cards.map((card) => card.tool_call_id));
  const calls: ClientToolPendingCall[] = [];
  for (const call of toolCalls ?? []) {
    const name = call?.function?.name;
    if (!call?.id || !name || !name.startsWith('ui_') || name === 'ui_choose' || cardIDs.has(call.id)) {
      continue;
    }
    calls.push({
      id: call.id,
      name,
      arguments: typeof call.function.arguments === 'string' ? call.function.arguments : '',
      hitlFromHistory: true,
    });
  }
  return calls.length > 0 ? calls : undefined;
}

function isClientToolName(name: string | undefined): boolean {
  return !!name && (name === 'ui_choose' || name.startsWith('ui_'));
}

/** Approved server tools are executed before the follow-up stream, so they join the tool list only then. */
function isExecutedApprovalCard(card: API.HITLCard | undefined): boolean {
  return !!card && card.kind === 'approval' && card.status === 'decided' && card.selected_option_id === 'approve';
}

function executedApprovalToolCalls(cards: API.HITLCard[] | undefined, decisionIDs: string[]): DisplayToolCall[] {
  const ids = new Set(decisionIDs);
  const out: DisplayToolCall[] = [];
  for (const card of cards ?? []) {
    if (!ids.has(card.tool_call_id) || !isExecutedApprovalCard(card) || !card.tool_name) {
      continue;
    }
    out.push({
      id: card.tool_call_id,
      name: card.tool_name,
      arguments: card.arguments || '',
      status: 'completed',
    });
  }
  return out;
}

function displayToolCallsFromHistory(
  toolCalls: API.AIToolCall[] | null | undefined,
  cards: API.HITLCard[] | undefined,
): DisplayToolCall[] {
  const cardsByID = new Map((cards ?? []).map((card) => [card.tool_call_id, card]));
  const out: DisplayToolCall[] = [];
  for (const call of toolCalls ?? []) {
    const name = call?.function?.name;
    if (!call?.id || !name || isClientToolName(name)) {
      continue;
    }
    const card = cardsByID.get(call.id);
    // Pending, rejected, and choice cards stay on the HITL card. Executed approvals are listed.
    if (card && !isExecutedApprovalCard(card)) {
      continue;
    }
    out.push({
      id: call.id,
      name,
      arguments: typeof call.function?.arguments === 'string' ? call.function.arguments : '',
      status: 'completed',
      title: call.title || undefined,
    });
  }
  return out;
}

function displayToolCallsFromStream(toolCalls: API.ToolCall[] | null | undefined): DisplayToolCall[] {
  const out: DisplayToolCall[] = [];
  for (const call of toolCalls ?? []) {
    const name = call?.function?.name;
    if (!call?.id || !name || isClientToolName(name)) {
      continue;
    }
    const status = call.status === 'pending' || call.status === 'running' || call.status === 'failed' || call.status === 'completed'
      ? call.status
      : 'running';
    out.push({
      id: call.id,
      name,
      arguments: typeof call.function?.arguments === 'string' ? call.function.arguments : '',
      status,
      title: call.title || undefined,
    });
  }
  return out;
}

function mergeDisplayToolCalls(current: DisplayToolCall[] | undefined, incoming: DisplayToolCall[]): DisplayToolCall[] {
  const next = [...(current ?? [])];
  for (const call of incoming) {
    const idx = next.findIndex((item) => item.id === call.id);
    if (idx >= 0) {
      next[idx] = {
        ...next[idx],
        ...call,
        arguments: call.arguments || next[idx].arguments,
        title: call.title || next[idx].title,
      };
    } else {
      next.push(call);
    }
  }
  return next;
}

function withoutHITLToolCalls(current: DisplayToolCall[] | undefined, cards: API.HITLCard[] | undefined): DisplayToolCall[] | undefined {
  if (!current?.length || !cards?.length) {
    return current;
  }
  const cardIDs = new Set(cards.map((card) => card.tool_call_id));
  const next = current.filter((call) => !cardIDs.has(call.id));
  return next.length > 0 ? next : undefined;
}

interface HitlResumeFlight {
  generation: number;
  /** True only after isRequesting becomes true, not merely because onRequest was called. */
  streamRequested: boolean;
  /** True once the resume POST has been handed to the chat request. */
  posted: boolean;
  revert: () => void;
}

interface HitlResumeTarget {
  conversationId: string;
  messageId: string | number;
  decisionIDs: string[];
  /** True once the follow-up assistant reaches updating (SSE has started). */
  streamStarted: boolean;
  /** True while a failed resume is refetching server card status. */
  reconciling: boolean;
  submit: HITLSubmitState;
}

/** Plain-text send that abandoned pending cards. Restored if that send never streams. */
interface PlainTextAbandon {
  conversationId: string;
  afterMessageId: string | number | undefined;
  /** True once an SSE chunk has been seen for this conversation's follow-up. */
  streamStarted: boolean;
  restore: () => void;
}

/** Multimodal composer send pending until the stream starts or fails with E4001. */
interface ComposerSendPending {
  conversationId: string;
  draft: ComposerValue;
  afterLocalMessageId: string | number | undefined;
  streamStarted: boolean;
  waitSession?: boolean;
  earlyError?: string;
}

function cloneComposerValue(value: ComposerValue): ComposerValue {
  return {
    nodes: value.nodes.map((node) => ({ ...node })),
    attachments: value.attachments.map((attachment) => ({ ...attachment })),
  };
}

/** Revokes object URLs held by a sent draft once it will not be restored. */
function revokeDraftPreviews(draft: ComposerValue | undefined) {
  if (!draft) return;
  for (const attachment of draft.attachments) {
    if (attachment.previewUrl) URL.revokeObjectURL(attachment.previewUrl);
  }
}

/** Mirrors system_show_tool_calls. Server tool calls are ignored while this is false. */
let showServerToolCalls = false;

/** Set from AIProvider when an SSE chunk arrives, including while another chat is open. */
const hitlFollowUpChunkHandlers = {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onChunk: (_conversationKey: string) => { },
};

/** Put an unsaved resume back on pending buttons. Does not touch abandoned cards. */
function revertUnsavedHITLCards(
  apply: (
    id: string | number,
    update: (origin: MessageInfo<ChatStreamMessage>) => Partial<MessageInfo<ChatStreamMessage>>,
  ) => void,
  messageId: string | number,
  decisionIDs: string[],
) {
  apply(messageId, (origin) => ({
    message: {
      ...origin.message,
      hitlCards: origin.message.hitlCards?.map((card) => (
        decisionIDs.includes(card.tool_call_id) && card.status !== 'abandoned'
          ? { ...card, status: 'pending' as const, selected_option_id: '' }
          : card
      )),
    },
  }));
}

interface ChatStreamOutput {
  data: string;
}

class ChatError extends Error {
  buffer: string[];
  code?: string;
  constructor(message: string, buffer: string[], code?: string) {
    super(message);
    this.buffer = buffer;
    this.code = code;
  }
}

function isAbortError(error: unknown): boolean {
  if (error == null || typeof error !== 'object') {
    return false;
  }
  const e = error as { name?: string; message?: string };
  if (e.name === 'AbortError') {
    return true;
  }
  const msg = typeof e.message === 'string' ? e.message : '';
  return /aborted/i.test(msg) || /BodyStreamBuffer/i.test(msg);
}


class AIProvider<
  ChatMessage extends ChatStreamMessage = ChatStreamMessage,
  Input extends ChatStreamInput = ChatStreamInput,
  Output extends ChatStreamOutput = ChatStreamOutput,
> extends AbstractChatProvider<ChatMessage, Input, Output> {
  conversationKey = '';

  transformParams(requestParams: Partial<Input>, options: XRequestOptions<Input, Output>): Input {
    if (typeof requestParams !== 'object') {
      throw new Error('requestParams must be an object');
    }
    return {
      ...(options?.params || {}),
      ...(requestParams || {}),
    } as Input;
  }
  transformLocalMessage({ content, parts }: Partial<Input>): ChatMessage {
    return {
      content: content ?? '',
      role: 'user',
      ...(parts && parts.length > 0 ? { parts } : {}),
    } as ChatMessage;
  }
  transformMessage(info: TransformMessage<ChatMessage, Output>): ChatMessage {
    const { originMessage, chunk, status } = info || {};
    if (!chunk) {
      return {
        ...originMessage,
        content: originMessage?.content || '',
        role: 'assistant',
        status,
      } as ChatMessage;
    }
    if (status === 'updating') {
      hitlFollowUpChunkHandlers.onChunk(this.conversationKey);
    }
    let chunkJson: API.ChatStreamEvent;
    try {
      chunkJson = JSON.parse(chunk.data) as API.ChatStreamEvent;
    } catch {
      // Incomplete SSE frame (e.g. connection closed mid-chunk) — keep current message.
      return {
        ...originMessage,
        content: originMessage?.content || '',
        role: 'assistant',
        status,
      } as ChatMessage;
    }
    const content = chunkJson.message_id === originMessage?.messageId ?
      `${originMessage?.content || ''}${chunkJson.content || ''}` :
      chunkJson.content || '';
    switch (chunkJson.event_type) {
      case 'tool_call':
        return {
          ...originMessage,
          content: content,
          role: 'assistant',
          messageId: chunkJson.message_id,
          toolCalls: showServerToolCalls
            ? mergeDisplayToolCalls(originMessage?.toolCalls, displayToolCallsFromStream(chunkJson.tool_calls))
            : originMessage?.toolCalls,
          status,
        } as ChatMessage;
      case 'content':
        return {
          ...originMessage,
          content: content,
          role: 'assistant',
          messageId: chunkJson.message_id,
          status,
        } as ChatMessage;
      case 'error':
        return {
          ...originMessage,
          content: content,
          role: 'assistant',
          error: chunkJson.content,
          messageId: chunkJson.message_id,
          status,
        } as ChatMessage;
      case 'client_tool_pending':
        return {
          ...originMessage,
          content: content || '',
          role: 'assistant',
          pendingClientToolCalls: chunkJson.client_tool_calls,
          messageId: chunkJson.message_id,
          status,
        } as ChatMessage;
      case 'hitl_pending':
        return {
          ...originMessage,
          content: content || '',
          role: 'assistant',
          pendingClientToolCalls: chunkJson.client_tool_calls,
          hitlCards: chunkJson.hitl_cards,
          toolCalls: withoutHITLToolCalls(originMessage?.toolCalls, chunkJson.hitl_cards),
          messageId: chunkJson.message_id,
          status,
        } as ChatMessage;
      default:
        return {
          ...originMessage,
          content: content || originMessage?.content || '',
          role: 'assistant',
          messageId: chunkJson.message_id || originMessage?.messageId,
          status,
        } as ChatMessage;
    }

  }
}

const providerCaches = new Map<string, AIProvider>();

const providerFactory = (conversationKey: string) => {
  let provider = providerCaches.get(conversationKey);
  if (!provider) {
    provider = new AIProvider({
      request: XRequest<ChatStreamInput, ChatStreamOutput>(
        `/api/ai/chat/sessions/${conversationKey}`,
        {
          manual: true,
          middlewares:
          {
            onRequest: async (baseURL, options) => {
              const orgID = localStorage.getItem('orgID');
              const { sessionId } = (options.params ?? {}) as Partial<ChatStreamInput>;
              const headers = {
                ...options.headers,
                'Accept-Language': localStorage.getItem('i18nextLng') || 'en-US',
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                ...(orgID ? { 'X-Scope-OrgID': orgID } : {}),
              };

              return [sessionId ? `/api/ai/chat/sessions/${sessionId}` : baseURL, { ...options, headers }];
            },
            onResponse: async (response) => {
              if (response.ok) {
                return response;
              }
              let message = `Fetch failed with status ${response.status}`;
              let code: string | undefined;
              try {
                const data = await response.clone().json() as { code?: string; err?: string };
                if (typeof data.err === 'string' && data.err) {
                  message = data.err;
                }
                if (typeof data.code === 'string') {
                  code = data.code;
                }
              } catch {
                // Non-JSON error bodies keep the status fallback message.
              }
              if (code === 'E4001') {
                throw new ChatError(message, [], code);
              }
              throw new Error(message);
            },
          }
          ,
        },
      ),
    });
    providerCaches.set(conversationKey, provider);
  }
  provider.conversationKey = conversationKey;
  return provider;
};

const Code: React.FC<ComponentProps> = (props) => {
  const { className, children } = props;
  const lang = className?.match(/language-(\w+)/)?.[1] || '';
  const { isDarkMode } = useThemeMode();
  const style = isDarkMode ? oneDark : oneLight;
  if (typeof children !== 'string') return null;
  if (lang === 'mermaid') {
    return <Mermaid>{children}</Mermaid>;
  }
  return <CodeHighlighter highlightProps={{
    style: {
      ...style,
      'pre[class*="language-"]': {
        ...style['pre[class*="language-"]'],
        margin: 0,
        borderRadius: 0,
      },
    }
  }} lang={lang}>{children}</CodeHighlighter>;
};


const ChatContext = React.createContext<{
  onReload?: ReturnType<typeof useXChat>['onReload'];
  setMessage?: ReturnType<typeof useXChat<ChatStreamMessage, ChatStreamMessage, ChatStreamInput, ChatStreamOutput>>['setMessage'];
}>({});

interface SelectedSkillOption {
  type: 'domain' | 'skill';
  value: string;
}

function normalizeStringList(values: string[] | undefined): string[] {
  if (!values || values.length === 0) {
    return [];
  }
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of values) {
    const value = raw.trim();
    if (!value || seen.has(value)) {
      continue;
    }
    seen.add(value);
    result.push(value);
  }
  return result;
}

interface ContentInfo extends Info {
  role: 'user' | 'assistant';
}

export interface AIChatProps {
  bubble?: {
    /** Optional fourth `message` arg supplies `parts` for multimodal user bubbles when forwarded from Bubble.List. */
    contentRender?: (content: string, info: ContentInfo, onSendMessage: (val: string) => void, message?: ChatStreamMessage) => React.ReactNode;
    footerRender?: ((message: MessageInfo<ChatStreamMessage>, info: Info, onSendMessage: (val: string) => void) => React.ReactNode);
    components?: {
      [tagName: string]: React.ComponentType<ComponentProps & { onSendMessage: (val: string) => void }> | keyof JSX.IntrinsicElements;
    };
  };
  /** Custom AI float button icon; overrides the default blinking robot when provided. */
  floatButtonIcon?: React.ReactNode;
  /**
   * Host-level system prompts merged into every chat request as
   * ephemeral_system_prompts (not persisted). Registered app-wide via
   * `registerGlobalAI`; sent after the layout's route prompt and before
   * page-level prompts from registerPageAI.
   */
  ephemeralSystemPrompts?: string[];
  /**
   * Host-level client tools available on every page (names must start with
   * "ui_"). Registered app-wide via `registerGlobalAI`; a page tool with the
   * same name overrides a host tool.
   */
  clientTools?: RegisteredClientTool[];
  /**
   * Skill domains selected when the chat opens. When omitted, the client
   * sends domains as an empty list.
   */
  defaultSkillDomains?: string[];
}

interface ChatListProps {
  bubble: AIChatProps['bubble'];
  messages?: MessageInfo<ChatStreamMessage>[];
  loading?: boolean;
  layout?: 'classic' | 'sidebar' | 'float-sidebar';
  onSendMessage: (val: string) => void;
  hitlSubmitting?: HITLSubmitState | null;
  onHITLSelect?: (messageId: string | number, toolCallId: string, optionId: string) => void;
  showToolCalls?: boolean;
}

const ChatList: React.FC<ChatListProps> = ({
  bubble = {},
  messages,
  loading,
  onSendMessage,
  hitlSubmitting,
  onHITLSelect,
  showToolCalls = false,
}) => {
  const { styles } = useStyle();
  // Immediate per-card highlight. Bubble.List often skips a footer refresh
  // until the last card submits and hitlSubmitting changes.
  const [hitlLocalSelections, setHitlLocalSelections] = useState<Record<string, string>>({});

  const components: XMarkdownProps['components'] = useMemo(() => {
    const base: XMarkdownProps['components'] = { code: Code, img: EzFileImage };
    if (!bubble.components) return base;

    const result: XMarkdownProps['components'] = { ...base };

    for (const key in bubble.components) {
      const Comp = bubble.components[key];

      if (typeof Comp === "string") {
        result[key] = Comp;
        continue;
      }

      result[key] = (props: ComponentProps) => {
        return (
          <Comp
            {...props}
            onSendMessage={onSendMessage}
          />
        );
      };
    }

    return result;
  }, [onSendMessage, bubble.components]);

  const {
    contentRender = (content: string, info: ContentInfo, _onSendMessage: (val: string) => void, message?: ChatStreamMessage) => {
      if (info.role === 'user' && userBubbleHasParts(message?.parts)) {
        return <ChatPartBody parts={message!.parts!} components={components} />;
      }
      if (!content) {
        return null;
      }
      return (
        <XMarkdown
          paragraphTag="div"
          content={content}
          components={components}
          dompurifyConfig={ezFileDomPurifyConfig}
          {...(info.role === 'user' ? { config: { breaks: true } } : {})}
        />
      );
    },
    footerRender = ({ message }: MessageInfo<ChatStreamMessage>) => {
      if (message.error) {
        return (
          <div>
            <XMarkdown content={message.error} components={components} dompurifyConfig={ezFileDomPurifyConfig} />
          </div>
        );
      }
      return undefined;
    },
  } = bubble;

  const bubbleMessages: BubbleListProps['items'] = useMemo(() => {
    return (messages || []).map((i) => {
      const pendingCards = pendingHITLCards(i.message.hitlCards);
      return ({
        ...i.message,
        key: i.id,
        // Stretch the bubble so live SSE cards match history width. Hide an empty content shell.
        ...(pendingCards.length ? {
          variant: 'borderless' as const,
          styles: {
            ...(!i.message.content ? { content: { display: 'none' } } : {}),
            body: { width: '100%', maxWidth: '100%' },
            footer: { width: '100%' },
          },
        } : {}),
        contentRender: (content: string, info: Info) =>
          contentRender(content, { ...info, role: i.message.role as 'user' | 'assistant' }, onSendMessage, i.message),
        footer: (_: string, info: Info) => {
          const extra = footerRender?.(i, info, onSendMessage);
          const tools = showToolCalls && i.message.role === 'assistant' ? (i.message.toolCalls ?? []) : [];
          const text = i.message.content || '';
          const live = i.status === 'loading' || i.status === 'updating';
          const actions = text || tools.length > 0 ? (
            <ChatMessageActions
              key={live ? 'live' : 'settled'}
              text={text}
              tools={tools}
              live={live}
              align={i.message.role === 'user' ? 'end' : 'start'}
            />
          ) : null;
          if (!pendingCards.length) {
            if (!actions && !extra) {
              return undefined;
            }
            return (
              <Flex vertical gap={8} style={{ width: tools.length > 0 ? '100%' : undefined }}>
                {actions}
                {extra}
              </Flex>
            );
          }
          const batchSubmitting = hitlSubmitting?.messageId === i.id;
          return (
            <Flex className="hitl-card-stack" vertical gap={8} style={{ width: '100%' }}>
              {actions}
              {extra || null}
              {pendingCards.map((card) => {
                const localKey = `${i.id}:${card.tool_call_id}`;
                const selectedOptionId = hitlLocalSelections[localKey] || card.selected_option_id;
                return (
                  <HITLCard
                    key={card.tool_call_id}
                    card={selectedOptionId && selectedOptionId !== card.selected_option_id
                      ? { ...card, selected_option_id: selectedOptionId }
                      : card}
                    submitting={batchSubmitting}
                    onSelect={
                      !batchSubmitting
                        ? (optionId) => {
                          setHitlLocalSelections((current) => ({ ...current, [localKey]: optionId }));
                          onHITLSelect?.(i.id, card.tool_call_id, optionId);
                        }
                        : undefined
                    }
                  />
                );
              })}
            </Flex>
          );
        },
      } as BubbleItemType & Pick<ChatStreamMessage, 'hitlCards' | 'toolCalls' | 'parts'>);
    }).filter((i) =>
      i.content
      || userBubbleHasParts(i.parts)
      || pendingHITLCards(i.hitlCards).length
      || (showToolCalls && (i.toolCalls?.length ?? 0) > 0));
  }, [messages, contentRender, footerRender, onSendMessage, hitlSubmitting, onHITLSelect, hitlLocalSelections, showToolCalls]);

  return (
    <div className={styles.chatList}>
      <Spin spinning={loading}>
        <Bubble.List
          items={bubbleMessages}
          style={{
            height: '100%',
            paddingInline: '16px'
          }}
          // @ts-expect-error Bubble.List roles typing is incomplete for this usage
          roles={{
            assistant: {
              placement: 'start',
              loadingRender: () => <Spin size="small" />,
            },
            user: {
              placement: 'end',
            },
          }}
          role={{
            assistant: {
              placement: 'start',
              loadingRender: () => <Spin size="small" />,
            },
            user: {
              placement: 'end',
            },
          }}
        />
      </Spin>
    </div>
  );
}

export const AIChat: React.FC<AIChatProps> = ({
  bubble = {},
  ephemeralSystemPrompts: hostEphemeralSystemPrompts,
  clientTools: hostClientTools,
  defaultSkillDomains,
}) => {
  const {
    layout,
    setVisible,
    setLayout,
    onCallAI,
    activeConversationKey: defaultActiveConversationKey,
    setActiveConversationKey: setDefaultActiveConversationKey,
    conversations: rawConversations,
    fetchConversationsLoading,
    getEphemeralSystemPrompts,
    getClientTools,
    registerGlobalAI,
  } = useAI();
  const { t } = useTranslation('ai');
  const { t: tCommon } = useTranslation('common');
  const { styles } = useStyle();
  const { siteConfig } = useSite();
  const showToolCalls = siteConfig?.show_tool_calls ?? false;
  showServerToolCalls = showToolCalls;


  const convertConversation = (conversation: API.AIChatSession) => {
    return {
      key: conversation.id,
      label: conversation.title,
      group: dayjs(conversation.start_time).isSame(dayjs(), 'day') ? t('chat.today') : dayjs(conversation.start_time).format('YYYY-MM-DD'),
    }
  }

  const {
    conversations,
    activeConversationKey,
    setActiveConversationKey,
    addConversation,
    setConversations,
    getConversation,
    setConversation,
    removeConversation,
    getMessages,
  } = useXConversations({
    defaultActiveConversationKey: defaultActiveConversationKey,
    defaultConversations: rawConversations?.map((conversation) => convertConversation(conversation)) || [],
  });

  useEffect(() => {
    setDefaultActiveConversationKey(activeConversationKey)
  }, [activeConversationKey])

  const { message: messageApi } = App.useApp();

  const defaultSkillDomainsKey = defaultSkillDomains?.join('\0') ?? '';
  const normalizedDefaultDomains = useMemo(
    () => normalizeStringList(defaultSkillDomainsKey ? defaultSkillDomainsKey.split('\0') : []),
    [defaultSkillDomainsKey],
  );
  // Host-level prompts and tools (from App `aiChatProps`) join the global AI
  // registration so they reach every request together with page context.
  const hostPromptsKey = hostEphemeralSystemPrompts?.join('\0') ?? '';
  const normalizedHostPrompts = useMemo(
    () => normalizeStringList(hostPromptsKey ? hostPromptsKey.split('\0') : []),
    [hostPromptsKey],
  );
  useEffect(() => {
    if (normalizedHostPrompts.length === 0 && !hostClientTools?.length) {
      return;
    }
    return registerGlobalAI({
      ephemeralSystemPrompts: normalizedHostPrompts,
      tools: hostClientTools,
    });
  }, [normalizedHostPrompts, hostClientTools, registerGlobalAI]);
  const [composer, setComposer] = useState<ComposerValue>(() => ({
    nodes: setDomainChips([{ type: 'text', id: newId(), text: '' }], normalizedDefaultDomains),
    attachments: [],
  }));

  useEffect(() => {
    setComposer((current) => {
      const nodes = setDomainChips(current.nodes, normalizedDefaultDomains);
      if (nodes === current.nodes) return current;
      return { ...current, nodes };
    });
  }, [normalizedDefaultDomains]);

  const selectedSkills = useMemo<SelectedSkillOption[]>(() => {
    const items: SelectedSkillOption[] = [];
    for (const node of composer.nodes) {
      if (node.type !== 'skill') continue;
      const parsed = parseSkillNodeId(node.id);
      if (parsed) items.push({ type: parsed.type, value: parsed.value });
    }
    return items;
  }, [composer.nodes]);

  const { data: domainsData } = useRequest(() => api.system.listSkillDomains());
  const { data: skillsListData } = useRequest(() =>
    api.system.listSkills({ current: 1, page_size: 500 })
  );

  const composerSkills = useMemo(
    () => (skillsListData?.data ?? []).map((skill) => ({ id: skill.id, name: skill.name })),
    [skillsListData],
  );
  const composerDomains = useMemo(() => {
    const names = new Set<string>();
    for (const name of (domainsData as unknown as string[] | undefined) ?? []) {
      if (name) names.add(name);
    }
    for (const name of normalizedDefaultDomains) names.add(name);
    for (const item of selectedSkills) {
      if (item.type === 'domain' && item.value) names.add(item.value);
    }
    return [...names];
  }, [domainsData, normalizedDefaultDomains, selectedSkills]);

  // Newly created sessions are prepended locally but are not in rawConversations until
  // the next list fetch. Keep model ids from create responses so capabilities stay correct.
  const [modelIdBySession, setModelIdBySession] = useState<Record<string, string>>({});
  useEffect(() => {
    if (!rawConversations?.length) return;
    setModelIdBySession((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const session of rawConversations) {
        if (!session.id || !session.model_id || next[session.id] === session.model_id) continue;
        next[session.id] = session.model_id;
        changed = true;
      }
      return changed ? next : prev;
    });
  }, [rawConversations]);
  const activeModelId = useMemo(() => {
    if (!activeConversationKey) return '';
    return modelIdBySession[activeConversationKey]
      ?? rawConversations?.find((session) => session.id === activeConversationKey)?.model_id
      ?? '';
  }, [activeConversationKey, modelIdBySession, rawConversations]);
  const { data: activeModel } = useRequest(
    () => api.ai.getAiModel({ id: activeModelId }),
    { ready: activeModelId !== '', refreshDeps: [activeModelId] },
  );
  const capabilities = activeModel && activeModel.id === activeModelId
    ? {
      image_in: activeModel.capabilities?.image_in === true,
      audio_in: activeModel.capabilities?.audio_in === true,
      document_in: activeModel.capabilities?.document_in === true,
    }
    : { image_in: false, audio_in: false, document_in: false };

  // Message buffer to be sent. domains is set when this turn overrides the selection.
  const [messageBuffer, setMessageBuffer] = useState<{
    message: string;
    sessionId: string;
    domains?: string[];
    skill_ids?: string[];
    parts?: ChatPart[];
  }>();
  const composerPendingRef = useRef<ComposerSendPending | null>(null);

  const { onRequest, messages, isRequesting, abort, onReload, setMessages, setMessage } = useXChat<ChatStreamMessage, ChatStreamMessage, ChatStreamInput, ChatStreamOutput>({
    provider: providerFactory(activeConversationKey), // every conversation has its own provider
    conversationKey: activeConversationKey,
    defaultMessages: [],
    requestPlaceholder: () => {
      return {
        content: tCommon('loading'),
        role: 'assistant',
      };
    },
    requestFallback: (_, { error }) => {
      if (isAbortError(error)) {
        return {
          content: '',
          role: 'assistant' as API.AIChatMessageRole,
        };
      }
      if (error instanceof ChatError) {
        const pending = composerPendingRef.current;
        if (pending && error.code === 'E4001') {
          pending.earlyError = error.message;
        }
        return {
          content: error.buffer.join(''),
          role: 'assistant' as API.AIChatMessageRole,

          // TODO: show error in message list
          error: error.message,
        }
      }
      return {
        content: `${error}`,
        role: 'assistant' as API.AIChatMessageRole,
      }
    },
  });
  const buildChatRequestFields = useCallback((): Pick<ChatStreamInput, 'domains' | 'skill_ids' | 'ephemeral_system_prompts' | 'client_tools'> => {
    const fields: Pick<ChatStreamInput, 'domains' | 'skill_ids' | 'ephemeral_system_prompts' | 'client_tools'> = {
      domains: selectedSkills.filter((s) => s.type === 'domain').map((s) => s.value),
      skill_ids: selectedSkills.filter((s) => s.type === 'skill').map((s) => s.value),
    };
    // Read page context synchronously from the AI context: a handler in this
    // turn (e.g. ui_navigate) may have changed the page, and the new page's
    // prompts and tools must reach the model on the follow-up request rather
    // than the pre-navigation snapshot captured in this closure.
    const prompts = normalizeStringList(getEphemeralSystemPrompts());
    if (prompts.length > 0) {
      fields.ephemeral_system_prompts = prompts;
    }
    const currentTools = getClientTools();
    if (currentTools.length > 0) {
      fields.client_tools = currentTools.map(t => ({
        name: t.name,
        description: t.description,
        parameters: t.parameters,
      }));
    }
    return fields;
  }, [selectedSkills, getEphemeralSystemPrompts, getClientTools]);

  // Keyed by conversation so opening another chat cannot drop or replay this session's ui_* calls.
  const pendingHandoffByConversationRef = useRef(new Map<string, ClientToolPendingCall[]>());
  const autoToolStashByConversationRef = useRef(new Map<string, { calls: ClientToolPendingCall[]; promise: Promise<ClientToolResultPayload[]> }>());
  const conversationKeyRef = useRef(activeConversationKey);
  conversationKeyRef.current = activeConversationKey;
  const hitlResumeLockRef = useRef(false);
  const hitlResumeSawRequestRef = useRef(false);
  const hitlResumeGenerationRef = useRef(0);
  const hitlResumeFlightRef = useRef<HitlResumeFlight | null>(null);
  const hitlResumeTargetRef = useRef<HitlResumeTarget | null>(null);
  const reconcileHITLResumeRef = useRef<(target: HitlResumeTarget) => void>(() => { });
  const plainTextAbandonRef = useRef<PlainTextAbandon | null>(null);
  const [hitlSubmitting, setHitlSubmitting] = useState<HITLSubmitState | null>(null);
  hitlFollowUpChunkHandlers.onChunk = (conversationKey: string) => {
    const target = hitlResumeTargetRef.current;
    if (target && target.conversationId === conversationKey) {
      target.streamStarted = true;
    }
    const abandoned = plainTextAbandonRef.current;
    if (abandoned && abandoned.conversationId === conversationKey) {
      abandoned.streamStarted = true;
    }
    const composerPending = composerPendingRef.current;
    if (composerPending && composerPending.conversationId === conversationKey) {
      composerPending.streamStarted = true;
    }
  };

  const executeAutoClientTools = useCallback(async (pendingCalls: ClientToolPendingCall[]) => {
    const results: ClientToolResultPayload[] = [];
    // Resolve handlers from the tool set that was active when the model made
    // the calls; later calls in the same batch still see this snapshot.
    const toolsAtHandoff = getClientTools();
    for (const call of pendingCalls) {
      // Choice cards are resumed with hitl_decisions. Never invoke ui_choose here.
      if (call.name === 'ui_choose') {
        continue;
      }
      const tool = toolsAtHandoff.find(t => t.name === call.name);
      if (!tool) {
        results.push({
          tool_call_id: call.id,
          content: JSON.stringify({
            error: `Client tool "${call.name}" is not available on the current page`,
            available_tools: toolsAtHandoff.map(t => t.name),
          }),
        });
        continue;
      }
      try {
        const result = await Promise.resolve(tool.handler(call.arguments));
        // The backend rejects empty tool results; normalize to a minimal JSON object.
        results.push({ tool_call_id: call.id, content: result?.trim() ? result : JSON.stringify({ ok: true }) });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        results.push({
          tool_call_id: call.id,
          content: JSON.stringify({ error: message }),
        });
      }
    }
    return results;
  }, [getClientTools]);

  const ensureAutoToolStash = useCallback((conversationId: string, calls: ClientToolPendingCall[]) => {
    const existing = autoToolStashByConversationRef.current.get(conversationId);
    if (existing && existing.calls === calls) {
      return existing.promise;
    }
    const promise = executeAutoClientTools(calls);
    autoToolStashByConversationRef.current.set(conversationId, { calls, promise });
    return promise;
  }, [executeAutoClientTools]);

  const releaseAutoToolStash = useCallback((conversationId: string | undefined) => {
    if (!conversationId) {
      return;
    }
    // Keep the handoff identity so the same calls object is not executed again.
    autoToolStashByConversationRef.current.delete(conversationId);
  }, []);

  const handleClientToolHandoff = useCallback(async (pendingCalls: ClientToolPendingCall[]) => {
    const runnable = pendingCalls.filter((call) => call.name !== 'ui_choose');
    if (runnable.length === 0) {
      return;
    }
    const results = await executeAutoClientTools(pendingCalls);
    onRequest({
      content: '',
      client_tool_results: results,
      ...buildChatRequestFields(),
    });
  }, [executeAutoClientTools, onRequest, buildChatRequestFields]);

  const cancelUnsentHitlResume = useCallback(() => {
    const flight = hitlResumeFlightRef.current;
    // Once the POST has left the client, the server may already have saved
    // decided cards. Do not put the buttons back from a conversation switch.
    if (!flight || flight.streamRequested || flight.posted) {
      return;
    }
    hitlResumeGenerationRef.current += 1;
    hitlResumeFlightRef.current = null;
    hitlResumeLockRef.current = false;
    hitlResumeSawRequestRef.current = false;
    hitlResumeTargetRef.current = null;
    setHitlSubmitting(null);
    flight.revert();
  }, []);

  const resumeHITL = useCallback(async (
    messageId: string | number,
    calls: ClientToolPendingCall[] | undefined,
    decisions: API.HITLDecision[],
    submit: HITLSubmitState,
  ) => {
    if (hitlResumeLockRef.current) {
      return;
    }
    const generation = ++hitlResumeGenerationRef.current;
    const conversationId = conversationKeyRef.current;
    if (!conversationId) {
      setHitlSubmitting(null);
      return;
    }
    const decisionIDs = decisions.map((decision) => decision.tool_call_id);
    const revert = () => revertUnsavedHITLCards(setMessage, messageId, decisionIDs);
    const flight: HitlResumeFlight = { generation, streamRequested: false, posted: false, revert };
    hitlResumeFlightRef.current = flight;
    hitlResumeLockRef.current = true;
    try {
      let results: ClientToolResultPayload[] = [];
      if (calls?.length) {
        results = await ensureAutoToolStash(conversationId, calls);
      }
      const dropped = hitlResumeGenerationRef.current !== generation
        || conversationKeyRef.current !== conversationId;
      if (dropped) {
        // Stop or a conversation switch happened before the request. Do not post.
        if (hitlResumeFlightRef.current === flight) {
          hitlResumeFlightRef.current = null;
          hitlResumeLockRef.current = false;
          hitlResumeSawRequestRef.current = false;
          hitlResumeTargetRef.current = null;
          setHitlSubmitting(null);
          revert();
        }
        return;
      }
      // Stay pending with selected_option_id until the follow-up assistant reaches updating.
      hitlResumeTargetRef.current = {
        conversationId,
        messageId,
        decisionIDs,
        streamStarted: false,
        reconciling: false,
        submit,
      };
      flight.posted = true;
      onRequest({
        content: '',
        ...(results.length > 0 ? { client_tool_results: results } : {}),
        hitl_decisions: decisions,
        ...buildChatRequestFields(),
      });
    } catch {
      const target = hitlResumeTargetRef.current;
      if (flight.posted && target && hitlResumeFlightRef.current === flight) {
        if (!target.reconciling) {
          target.reconciling = true;
          reconcileHITLResumeRef.current(target);
        }
        return;
      }
      hitlResumeTargetRef.current = null;
      if (hitlResumeFlightRef.current === flight) {
        hitlResumeFlightRef.current = null;
      }
      hitlResumeLockRef.current = false;
      hitlResumeSawRequestRef.current = false;
      setHitlSubmitting(null);
      revert();
    }
  }, [ensureAutoToolStash, onRequest, buildChatRequestFields, setMessage]);

  const abandonPendingHITLCards = useCallback(() => {
    const conversationId = conversationKeyRef.current;
    const apply = setMessages;
    let snapshots: { id: string | number; cards: API.HITLCard[] }[] = [];
    let afterMessageId: string | number | undefined;
    apply((current) => {
      snapshots = [];
      afterMessageId = current[current.length - 1]?.id;
      let changed = false;
      const next = current.map((item) => {
        const cards = item.message.hitlCards;
        if (!cards?.some((card) => card.status === 'pending')) {
          return item;
        }
        changed = true;
        snapshots.push({ id: item.id, cards });
        return {
          ...item,
          message: {
            ...item.message,
            hitlCards: cards.map((card) => (
              card.status === 'pending' ? { ...card, status: 'abandoned' as const } : card
            )),
          },
        };
      });
      return changed ? next : current;
    });
    if (conversationId && snapshots.length > 0) {
      const captured = snapshots;
      plainTextAbandonRef.current = {
        conversationId,
        afterMessageId,
        streamStarted: false,
        restore: () => {
          apply((current) => current.map((item) => {
            const snap = captured.find((entry) => entry.id === item.id);
            if (!snap) {
              return item;
            }
            return {
              ...item,
              message: { ...item.message, hitlCards: snap.cards },
            };
          }));
        },
      };
    }
    setHitlSubmitting(null);
  }, [setMessages]);

  const handleHITLSelect = useCallback((messageId: string | number, toolCallId: string, optionId: string) => {
    if (hitlSubmitting || hitlResumeLockRef.current) {
      return;
    }
    // Merge onto the store's latest cards. A second click can arrive before React re-renders the first.
    let resume: { calls: ClientToolPendingCall[] | undefined; decisions: API.HITLDecision[] } | undefined;
    const applied = setMessage(messageId, (origin) => {
      const cards = origin.message.hitlCards;
      const target = cards?.find((card) => card.tool_call_id === toolCallId);
      if (!cards || !target || target.status !== 'pending') {
        return {};
      }
      const nextCards = cards.map((card) => (
        card.tool_call_id === toolCallId ? { ...card, selected_option_id: optionId } : card
      ));
      const pending = nextCards.filter((card) => card.status === 'pending');
      if (pending.length > 0 && pending.every((card) => card.selected_option_id)) {
        resume = {
          calls: origin.message.pendingClientToolCalls,
          decisions: pending.map((card) => ({
            tool_call_id: card.tool_call_id,
            option_id: card.selected_option_id,
          })),
        };
      }
      return {
        message: { ...origin.message, hitlCards: nextCards },
      };
    });
    if (!applied || !resume) {
      return;
    }
    const submit = { messageId, toolCallId, optionId };
    setHitlSubmitting(submit);
    void resumeHITL(messageId, resume.calls, resume.decisions, submit);
  }, [hitlSubmitting, setMessage, resumeHITL]);

  useEffect(() => {
    const flight = hitlResumeFlightRef.current;
    if (flight && !flight.streamRequested) {
      cancelUnsentHitlResume();
    }
    const target = hitlResumeTargetRef.current;
    if (target && activeConversationKey === target.conversationId && !target.streamStarted) {
      hitlResumeLockRef.current = true;
      setHitlSubmitting(target.submit);
      return;
    }
    if (!target || target.conversationId !== activeConversationKey) {
      hitlResumeLockRef.current = false;
    }
    setHitlSubmitting(null);
  }, [activeConversationKey, cancelUnsentHitlResume]);

  // streamRequested tracks the hook's in-flight flag. The spinner stays until SSE updating.
  useEffect(() => {
    const flight = hitlResumeFlightRef.current;
    if (isRequesting) {
      if (flight) {
        flight.streamRequested = true;
      }
      if (flight || hitlResumeLockRef.current) {
        hitlResumeSawRequestRef.current = true;
      }
      return;
    }
    if (!hitlResumeSawRequestRef.current) {
      return;
    }
    hitlResumeSawRequestRef.current = false;
    hitlResumeLockRef.current = false;
  }, [isRequesting]);

  const markResumeDecided = useCallback((target: HitlResumeTarget) => {
    target.streamStarted = true;
    setMessage(target.messageId, (origin) => {
      const hitlCards = origin.message.hitlCards?.map((card) => (
        target.decisionIDs.includes(card.tool_call_id) && card.status === 'pending'
          ? { ...card, status: 'decided' as const }
          : card
      ));
      const executed = showServerToolCalls ? executedApprovalToolCalls(hitlCards, target.decisionIDs) : [];
      return {
        message: {
          ...origin.message,
          hitlCards,
          ...(executed.length ? { toolCalls: mergeDisplayToolCalls(origin.message.toolCalls, executed) } : {}),
        },
      };
    });
    releaseAutoToolStash(target.conversationId);
    hitlResumeTargetRef.current = null;
    hitlResumeFlightRef.current = null;
    hitlResumeLockRef.current = false;
    hitlResumeSawRequestRef.current = false;
    setHitlSubmitting(null);
  }, [releaseAutoToolStash, setMessage]);

  const finishHITLResume = useCallback(() => {
    hitlResumeTargetRef.current = null;
    hitlResumeFlightRef.current = null;
    hitlResumeLockRef.current = false;
    hitlResumeSawRequestRef.current = false;
    setHitlSubmitting(null);
  }, []);

  // A failed resume POST may have saved decided cards before streaming.
  // Refetch the session and only restore buttons when the server is still pending.
  const reconcileHITLResume = useCallback(async (target: HitlResumeTarget) => {
    let serverCards: Map<string, API.HITLCard> | null = null;
    try {
      const data = await api.ai.getChatSession({ sessionId: target.conversationId });
      serverCards = new Map();
      for (const item of data.messages ?? []) {
        for (const card of hitlCardsFromMetadata(item.metadata) ?? []) {
          serverCards.set(card.tool_call_id, card);
        }
      }
    } catch {
      serverCards = null;
    }
    if (conversationKeyRef.current !== target.conversationId || hitlResumeTargetRef.current !== target) {
      target.reconciling = false;
      return;
    }
    setMessage(target.messageId, (origin) => {
      const hitlCards = origin.message.hitlCards?.map((card) => {
        if (!target.decisionIDs.includes(card.tool_call_id) || card.status === 'abandoned') {
          return card;
        }
        const server = serverCards?.get(card.tool_call_id);
        if (server?.status === 'pending') {
          return { ...server, status: 'pending' as const, selected_option_id: '' };
        }
        if (server) {
          return server;
        }
        // Missing card or a failed refetch: do not offer approve again.
        return { ...card, status: 'decided' as const };
      });
      const executed = showServerToolCalls ? executedApprovalToolCalls(hitlCards, target.decisionIDs) : [];
      return {
        message: {
          ...origin.message,
          hitlCards,
          ...(executed.length ? { toolCalls: mergeDisplayToolCalls(origin.message.toolCalls, executed) } : {}),
        },
      };
    });
    finishHITLResume();
  }, [finishHITLResume, setMessage]);
  reconcileHITLResumeRef.current = (target) => {
    void reconcileHITLResume(target);
  };

  // Cards stay pending until the follow-up assistant reaches updating.
  // After SSE starts, Stop or a later completion error keeps the decided cards.
  // A POST that ends with no stream refetches server cards instead of reopening buttons.
  useEffect(() => {
    const target = hitlResumeTargetRef.current;
    if (!target || !messages?.length || activeConversationKey !== target.conversationId) {
      return;
    }
    const cardIndex = messages.findIndex((item) => item.id === target.messageId);
    if (cardIndex < 0) {
      return;
    }
    const assistant = [...messages.slice(cardIndex + 1)].reverse().find((item) => item.message.role === 'assistant');
    if (!assistant) {
      return;
    }
    if (assistant.status === 'updating' || target.streamStarted || assistant.status === 'success') {
      markResumeDecided(target);
      return;
    }
    if (assistant.status === 'loading' || assistant.status === 'local') {
      return;
    }
    if (target.reconciling) {
      return;
    }
    target.reconciling = true;
    void reconcileHITLResume(target);
  }, [messages, activeConversationKey, markResumeDecided, reconcileHITLResume]);

  // A plain-text send abandons pending cards. If that send fails before SSE, put the buttons back.
  useEffect(() => {
    const pending = plainTextAbandonRef.current;
    if (!pending || !messages?.length || activeConversationKey !== pending.conversationId) {
      return;
    }
    if (pending.afterMessageId !== undefined && !messages.some((item) => item.id === pending.afterMessageId)) {
      return;
    }
    const start = pending.afterMessageId === undefined
      ? -1
      : messages.findIndex((item) => item.id === pending.afterMessageId);
    const assistant = [...messages.slice(start + 1)].reverse().find((item) => item.message.role === 'assistant');
    if (!assistant) {
      return;
    }
    if ((assistant.status === 'loading' || assistant.status === 'local') && !pending.streamStarted) {
      return;
    }
    if (assistant.status === 'updating' || assistant.status === 'success' || pending.streamStarted) {
      plainTextAbandonRef.current = null;
      releaseAutoToolStash(pending.conversationId);
      return;
    }
    plainTextAbandonRef.current = null;
    pending.restore();
  }, [messages, activeConversationKey, releaseAutoToolStash]);

  // Restore the composer when a parts send fails with E4001 before any assistant token.
  useEffect(() => {
    const pending = composerPendingRef.current;
    if (!pending || pending.waitSession || !messages?.length) {
      return;
    }
    if (pending.conversationId && activeConversationKey !== pending.conversationId) {
      return;
    }
    const startIndex = pending.afterLocalMessageId === undefined
      ? -1
      : messages.findIndex((item) => item.id === pending.afterLocalMessageId);
    const slice = messages.slice(startIndex + 1);
    const userLocal = [...slice].reverse().find((item) => item.message.role === 'user' && item.status === 'local');
    const assistant = [...slice].reverse().find((item) => item.message.role === 'assistant');
    if (!assistant) {
      return;
    }
    if ((assistant.status === 'loading' || assistant.status === 'local') && !pending.streamStarted) {
      return;
    }
    if (assistant.status === 'updating' || assistant.status === 'success' || pending.streamStarted) {
      // The stream started, so the draft is not restored. Previews can go now.
      revokeDraftPreviews(pending.draft);
      composerPendingRef.current = null;
      return;
    }
    if (assistant.status !== 'error' && !pending.earlyError) {
      return;
    }
    const errText = pending.earlyError
      || (typeof assistant.message.error === 'string' ? assistant.message.error : '')
      || assistant.message.content;
    if (errText) {
      messageApi.error(errText);
    }
    setComposer(pending.draft);
    setMessages((current) => {
      const drop = new Set<string | number>();
      if (userLocal) {
        drop.add(userLocal.id);
      }
      drop.add(assistant.id);
      return current.filter((item) => !drop.has(item.id));
    });
    composerPendingRef.current = null;
  }, [messages, activeConversationKey, messageApi, setMessages]);

  // Auto-run browser tools immediately when nothing is waiting on a card.
  // When cards are still pending, stash those results and wait for every selection.
  // Only the active conversation's entries are read or written.
  useEffect(() => {
    if (isRequesting || !messages?.length || !activeConversationKey) {
      return;
    }
    const lastMsg = messages[messages.length - 1];
    const calls = lastMsg?.message?.pendingClientToolCalls;
    if (!calls?.length) {
      return;
    }
    const handoff = pendingHandoffByConversationRef.current;
    if (handoff.get(activeConversationKey) === calls) {
      return;
    }
    handoff.set(activeConversationKey, calls);
    if (hasPendingHITLCards(lastMsg.message.hitlCards)) {
      // GET restore keeps call ids for resume. Live hitl_pending still stashes.
      if (!calls.every((call) => call.hitlFromHistory)) {
        void ensureAutoToolStash(activeConversationKey, calls);
      }
      return;
    }
    void handleClientToolHandoff(calls);
  }, [isRequesting, messages, activeConversationKey, ensureAutoToolStash, handleClientToolHandoff]);

  const { run: fetchConversation, loading: fetchConversationLoading } = useRequest(async (sessionId: string) => {
    return await api.ai.getChatSession({ sessionId });
  }, {
    manual: true,
    onError: () => {
      messageApi.error(t('chat.fetchConversationFailed', { defaultValue: 'Failed to fetch conversation' }));
    },
    onSuccess: (data) => {
      if (messages && messages.length > 0 && (messages[messages.length - 1].status === 'loading' || messages.length > data.messages.length)) {
        return
      }

      const chatMessages: MessageInfo<ChatStreamMessage>[] = [];
      let buffer: MessageInfo<ChatStreamMessage> = { id: '', message: { content: '', role: 'assistant' }, status: 'success' };
      const flushAssistant = () => {
        const pendingCards = pendingHITLCards(buffer.message.hitlCards);
        const toolCalls = buffer.message.toolCalls ?? [];
        if (buffer.message.content.length === 0 && !pendingCards.length && toolCalls.length === 0) {
          return;
        }
        chatMessages.push({
          id: buffer.id,
          message: {
            content: buffer.message.content,
            role: buffer.message.role,
            ...(toolCalls.length ? { toolCalls } : {}),
            ...(pendingCards.length ? { hitlCards: pendingCards } : {}),
            ...(pendingCards.length && buffer.message.pendingClientToolCalls?.length
              ? { pendingClientToolCalls: buffer.message.pendingClientToolCalls }
              : {}),
          },
          status: buffer.status,
        });
      };
      for (const item of data.messages) {
        switch (item.role) {
          case 'assistant':
            buffer.status = (item.status === 'completed' && buffer.status === 'success') ? 'success' : 'error';
            buffer.message.role = 'assistant';
            if (buffer.id !== item.id && item.content) {
              buffer.message.content = item.content;
            }
            buffer.id = item.id;
            {
              const cards = hitlCardsFromMetadata(item.metadata);
              const calls = showServerToolCalls ? displayToolCallsFromHistory(item.tool_calls, cards) : [];
              if (calls.length) {
                buffer.message.toolCalls = mergeDisplayToolCalls(buffer.message.toolCalls, calls);
              }
              if (cards?.length) {
                buffer.message.hitlCards = [...(buffer.message.hitlCards ?? []), ...cards];
                const autoCalls = pendingAutoClientToolCalls(item.tool_calls, cards);
                if (autoCalls?.length) {
                  buffer.message.pendingClientToolCalls = [
                    ...(buffer.message.pendingClientToolCalls ?? []),
                    ...autoCalls,
                  ];
                }
              }
            }
            break;
          case 'user':
            if (buffer.message.content.length > 0 || pendingHITLCards(buffer.message.hitlCards).length || (buffer.message.toolCalls?.length ?? 0) > 0) {
              flushAssistant();
              buffer = { id: '', message: { content: '', role: 'assistant' }, status: 'success' };
            }
            {
              const parts = partsFromMetadata(item.metadata);
              chatMessages.push({
                id: item.id,
                message: {
                  content: item.content,
                  role: item.role,
                  ...(parts ? { parts } : {}),
                },
                status: (item.status === 'completed') ? 'success' : 'error',
              });
            }
            break;
        }
      }
      flushAssistant();
      setMessages(chatMessages);
    }
  });
  const { run: createNewConversation, loading: createNewConversationLoading } = useRequest(async (
    message?: string,
    messages?: API.SimpleChatMessage[],
    anonymous: boolean = false,
    domains?: string[],
    skill_ids?: string[],
    parts?: ChatPart[],
  ) => {
    const session = await api.ai.createChatSession({
      title: t('chat.defaultConversationTitle'),
      model_id: '',
      messages: messages || [],
      anonymous,
    });
    return { session, message, domains, skill_ids, parts };
  }, {
    manual: true,
    onError: () => {
      messageApi.error(t('chat.createConversationFailed', { defaultValue: 'Failed to create conversation' }));
      const pending = composerPendingRef.current;
      if (pending?.waitSession) {
        setComposer(pending.draft);
        composerPendingRef.current = null;
      }
    },
    onSuccess: ({ session, message, domains, skill_ids, parts }) => {
      if (session.id && session.model_id) {
        setModelIdBySession((prev) => (
          prev[session.id] === session.model_id
            ? prev
            : { ...prev, [session.id]: session.model_id }
        ));
      }
      addConversation(convertConversation(session), 'prepend');
      setActiveConversationKey(session.id);
      const pending = composerPendingRef.current;
      if (pending?.waitSession) {
        pending.conversationId = session.id;
        pending.waitSession = false;
      }
      if (message !== undefined || (parts && parts.length > 0)) {
        setMessageBuffer({
          message: message ?? '',
          sessionId: session.id,
          domains,
          skill_ids,
          parts,
        });
      }
    },
  });

  const submitChatTurn = useCallback((
    content: string,
    options?: { parts?: ChatPart[]; skillIds?: string[]; domains?: string[] },
  ) => {
    if (hitlSubmitting) {
      return;
    }
    const parts = options?.parts;
    const hasMedia = parts?.some((part) => part.type === 'image' || part.type === 'audio' || part.type === 'file');
    if (!content && !hasMedia && (!parts || parts.length === 0)) {
      return;
    }
    const built = buildChatRequestFields();
    const request: Partial<ChatStreamInput> = {
      content,
      ephemeral_system_prompts: built.ephemeral_system_prompts,
      client_tools: built.client_tools,
      domains: options?.domains ?? built.domains,
      skill_ids: options?.skillIds ?? built.skill_ids,
      ...(parts && parts.length > 0 ? { parts } : {}),
    };
    if (!activeConversationKey) {
      createNewConversation(content, undefined, false, request.domains, request.skill_ids, parts);
      return;
    }
    abandonPendingHITLCards();
    onRequest(request);
  }, [hitlSubmitting, buildChatRequestFields, activeConversationKey, abandonPendingHITLCards, onRequest, createNewConversation]);

  const onSubmit = (val: string) => {
    if (!val || hitlSubmitting) return;
    submitChatTurn(val);
  };
  useEffect(() => {
    setConversations(rawConversations?.map((conversation) => convertConversation(conversation)) || []);
  }, [rawConversations])

  const { run: deleteConversation } = useRequest(async (sessionId: string) => {
    return await api.ai.deleteChatSession({ sessionId });
  }, {
    manual: true,
    onError(_, [sessionId]) {
      messageApi.error(t('chat.deleteConversationFailed', { defaultValue: 'Failed to delete conversation' }));
      const conversation = getConversation(sessionId);
      if (!conversation) return;
      setConversation(sessionId, { ...conversation, loading: false });
    },
    onSuccess(_, [sessionId]) {
      removeConversation(sessionId);
    }
  });

  const { run: regenerateTitle } = useRequest(async (sessionId: string) => {
    return api.ai.generateChatSessionTitle({ sessionId }, { title: '' });
  }, {
    manual: true,
    onSuccess: ({ title }, [sessionId]) => {
      const conversation = getConversation(sessionId);
      if (!conversation) return;
      setConversation(sessionId, { ...conversation, title: title, loading: false });
    },
    onError: (err, [sessionId]) => {
      messageApi.error(t('chat.titleGenerationFailed', { defaultValue: 'Failed to generate title: {{error}}', error: err.message || err }));
      const conversation = getConversation(sessionId);
      if (!conversation) return;
      setConversation(sessionId, { ...conversation, loading: false });
    }
  });

  useEffect(() => {
    if (activeConversationKey && messageBuffer?.sessionId === activeConversationKey) {
      const { message: msg, domains, skill_ids, parts } = messageBuffer;
      setTimeout(() => {
        abandonPendingHITLCards();
        const built = buildChatRequestFields();
        onRequest({
          content: msg,
          ephemeral_system_prompts: built.ephemeral_system_prompts,
          client_tools: built.client_tools,
          ...(domains !== undefined ? { domains } : { domains: built.domains }),
          ...(skill_ids !== undefined ? { skill_ids } : { skill_ids: built.skill_ids }),
          ...(parts && parts.length > 0 ? { parts } : {}),
        });
      }, 1000)
      setMessageBuffer(undefined);
    }
  }, [activeConversationKey, messageBuffer, buildChatRequestFields, abandonPendingHITLCards, onRequest])

  useEffect(() => {
    if (activeConversationKey) {
      const storagedMessages = getMessages(activeConversationKey);
      if (storagedMessages && storagedMessages.length > 0) {
        return
      }
      fetchConversation(activeConversationKey);
    }
  }, [activeConversationKey])


  const handleCallAIRef = useRef<(message: string, options?: CallAIArgument) => void>(() => { });
  handleCallAIRef.current = (message: string, rawOptions?: CallAIArgument) => {
    const options = normalizeCallAIOptions(rawOptions);
    const domains = options.domains !== undefined ? normalizeStringList(options.domains) : undefined;
    if (domains !== undefined) {
      setComposer((current) => {
        const nodes = setDomainChips(current.nodes, domains);
        if (nodes === current.nodes) return current;
        return { ...current, nodes };
      });
    }
    if (options.newSession === false && activeConversationKey) {
      if (hitlSubmitting) {
        return;
      }
      abandonPendingHITLCards();
      onRequest({
        content: message,
        ...buildChatRequestFields(),
        ...(domains !== undefined ? { domains } : {}),
      });
      return;
    }
    createNewConversation(message, options.messages, options.anonymous ?? true, domains);
  };

  useEffect(() => {
    if (!onCallAI) {
      return;
    }
    onCallAI((message, options) => {
      handleCallAIRef.current(message, options);
    });
  }, [onCallAI])

  // ==================== Nodes ====================
  const chatSider = (
    <div className={styles.sider}>
      <Button
        onClick={() => { createNewConversation() }}
        type="link"
        className={styles.addBtn}
        icon={<PlusOutlined />}
        loading={createNewConversationLoading}
      >
        {t('chat.newConversation', { defaultValue: 'New Conversation' })}
      </Button>
      <Spin spinning={fetchConversationsLoading} wrapperClassName={styles.conversationsSpin}>
        <Conversations
          items={conversations}
          activeKey={activeConversationKey}
          onActiveChange={async (val) => {
            if (!val) return;
            setActiveConversationKey(val);
          }}

          className={styles.conversations}
          groupable
          styles={{ item: { padding: '0 8px' } }}
          menu={(conversation) => ({
            items: [
              {
                label: t('chat.regenerateTitle'),
                key: 'regenerateTitle',
                icon: <ReloadOutlined />,
                onClick: () => {
                  setConversation(conversation.key, { ...conversation, loading: true });
                  regenerateTitle(conversation.key)
                },
              },
              {
                label: tCommon('delete'),
                key: 'delete',
                icon: <DeleteOutlined />,
                danger: true,
                onClick: () => {
                  setConversation(conversation.key, { ...conversation, loading: true });
                  deleteConversation(conversation.key)
                },
              },
            ],
          })}
        />
      </Spin>
    </div>
  );

  const composerRef = useRef(composer);
  composerRef.current = composer;
  const clearComposerDraft = useCallback(() => {
    // Preview URLs stay alive: the pending draft may be restored after E4001.
    // They are revoked once the stream starts (see the composer restore effect).
    setComposer((current) => ({ nodes: clearSentDraft(current.nodes), attachments: [] }));
  }, []);

  const handleComposerSend = (payload: ComposerSendPayload) => {
    const content = deriveContent(composerRef.current.nodes, () => '', (id) => {
      const parsed = parseSkillNodeId(id);
      if (!parsed) return '';
      for (const part of payload.parts) {
        if (part.type === 'skill' && part.skill_type === parsed.type && part.id === parsed.value) {
          return part.name;
        }
      }
      if (parsed.type === 'domain') return parsed.value;
      return skillsListData?.data?.find((skill) => skill.id === parsed.value)?.name ?? parsed.value;
    }).trim();
    const hasMedia = payload.parts.some((part) => part.type === 'image' || part.type === 'audio' || part.type === 'file');
    if (!content && !hasMedia) {
      return;
    }
    if (hitlSubmitting) {
      return;
    }
    revokeDraftPreviews(composerPendingRef.current?.draft);
    composerPendingRef.current = {
      conversationId: activeConversationKey || '',
      draft: cloneComposerValue(composerRef.current),
      afterLocalMessageId: messages?.[messages.length - 1]?.id,
      streamStarted: false,
      waitSession: !activeConversationKey,
    };
    clearComposerDraft();
    submitChatTurn(content, {
      parts: payload.parts,
      skillIds: payload.skillIds,
      domains: payload.domains,
    });
  };

  const chatSender = (
    <>
      <Space direction="vertical" style={{ width: '100%', maxWidth: 700, margin: '0 auto' }}>
        <ChatComposer
          className={classNames(styles.sender, 'chat-sender')}
          capabilities={capabilities}
          skills={composerSkills}
          domains={composerDomains}
          value={composer}
          onChange={setComposer}
          onSend={handleComposerSend}
          loading={isRequesting || hitlSubmitting !== null}
          onCancel={() => {
            const flight = hitlResumeFlightRef.current;
            if (flight && !flight.streamRequested) {
              cancelUnsentHitlResume();
              return;
            }
            abort();
          }}
        />
      </Space>
    </>
  );

  // ==================== Render =================
  return (
    <XProvider>
      <ChatContext.Provider value={{ onReload, setMessage }}>
        <div
          className={classNames(
            styles.layoutSelector,
            'ai-chat-layout-selector',
            layout === 'float-sidebar' && styles.layoutSelectorDraggable,
          )}
          style={{ height: '50px', width: '100%', position: 'relative' }}
        >
          <Radio.Group
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
            options={[{
              label: (
                <Tooltip title={t('chat.layoutModal', { defaultValue: 'Modal' })}>
                  <span><LuAppWindow /></span>
                </Tooltip>
              ),
              value: 'classic',
            }, {
              label: (
                <Tooltip title={t('chat.layoutSidebar', { defaultValue: 'Sidebar' })}>
                  <span><LuPanelRight /></span>
                </Tooltip>
              ),
              value: 'sidebar',
            }, {
              label: (
                <Tooltip title={t('chat.layoutFloat', { defaultValue: 'Float' })}>
                  <span><LuPictureInPicture2 /></span>
                </Tooltip>
              ),
              value: 'float-sidebar',
            }
            ]}
            optionType='button'
            onChange={(e) => setLayout(e.target.value)}
            value={layout}
          />

          <Space style={{ float: 'right', marginTop: 10 }} >
            <Button
              type='primary'
              onClick={() => { createNewConversation() }}
              loading={createNewConversationLoading}
              icon={<PlusOutlined />}
              style={{ display: layout === 'classic' ? 'none' : 'block' }}
            />
            <Dropdown
              menu={{
                items: conversations.map((conversation) => ({
                  label: conversation.label,
                  key: conversation.key,
                })),
                onClick: ({ key }) => {
                  setActiveConversationKey(key);
                }
              }}
              placement="bottomRight"
            >
              <Button icon={fetchConversationsLoading ? <Spin size="small" /> : <HistoryOutlined />} style={{ display: layout === 'classic' ? 'none' : 'block' }} />
            </Dropdown>
            <Button type='text' onClick={() => setVisible(false)}>
              <CloseOutlined />
            </Button>
          </Space>
        </div>
        <div className={layout === 'classic' ? styles.classicLayout : styles.siderLayout} style={{
          minWidth: 0,
          width: '100%',
          maxWidth: '100%',
        }}>
          {layout === 'classic' ? chatSider : null}
          <div className={styles.chat}>
            <ChatList
              bubble={bubble}
              messages={messages}
              loading={fetchConversationLoading || createNewConversationLoading}
              layout={layout}
              onSendMessage={onSubmit}
              hitlSubmitting={hitlSubmitting}
              onHITLSelect={handleHITLSelect}
              showToolCalls={showToolCalls}
            />
            {chatSender}
          </div>
        </div>
      </ChatContext.Provider>
    </XProvider >
  );
};

export default AIChat;