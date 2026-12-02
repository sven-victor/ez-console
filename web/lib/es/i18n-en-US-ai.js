const e = {
  models: {
    name: "Name",
    provider: "Provider",
    modelId: "Model ID",
    status: "Status",
    description: "Description",
    apiKey: "API Key",
    baseUrl: "Base URL",
    create: "Create AI Model",
    edit: "Edit AI Model",
    test: "Test Connection",
    setDefault: "Set as Default",
    defaultModel: "Used when no purpose is assigned",
    searchPlaceholder: "Search AI models...",
    fetchTypeDefinitionsFailed: "Failed to fetch AI type definitions",
    clone: "Clone",
    cloneTooltip: "Clone as new model (re-enter API key if needed)",
    cloneLoadFailed: "Failed to load model for clone",
    editTooltip: "Edit model",
    deleteTooltip: "Delete model",
    systemPrompt: "System Prompt",
    systemPromptHelp: "Optional system prompt prepended to every conversation for this model.",
    systemPromptPlaceholder: "Enter system prompt (optional)",
    autoCacheBreakpoint: "Automatically add cache breakpoint",
    autoCacheBreakpointHelp: "Insert a prompt-cache breakpoint after this model's system prompt. Ignored when the model does not support it.",
    maxChatTokens: "Max chat tokens (context / summarization)",
    maxChatTokensHelp: "0 uses provider config max_tokens only. A positive value sets the context window for summarization for this model.",
    maxChatIterations: "Max chat iterations (tool rounds)",
    maxChatIterationsHelp: "0 uses default. A positive value caps tool-call iterations for this model.",
    namePlaceholder: "Enter model name",
    descriptionPlaceholder: "Enter model description",
    providerPlaceholder: "Select provider",
    apiKeyPlaceholder: "Enter API key",
    apiKeyPlaceholderEdit: "Leave empty to keep current API key",
    baseUrlPlaceholder: "Optional: Custom API endpoint",
    setAsDefault: "Use when no purpose is assigned",
    purposesColumn: "Purposes",
    assignPurposes: "Assign purposes",
    assignPurposesTitle: "Assign purposes",
    assignPurposesHelp: "Leave a purpose empty to use the default model. Only changed rows are saved.",
    purpose: "Purpose",
    purposeDescription: "Description",
    purposeModel: "Model",
    purposePlaceholder: "Default: {{name}}",
    purposeNoDefault: "Use the default model",
    purposeDisabledFallback: "This model is disabled. The purpose is using the default model.",
    purposeSaveSuccess: "Purpose assignments saved",
    purposeSaveFailed: "Failed to save purpose assignments",
    purposeFetchFailed: "Failed to load purpose assignments",
    deleteBlockedTitle: "This model cannot be deleted",
    deletePurposeConfirm: "This model is used for: {{purposes}}. Unassign those purposes before deleting it.",
    purposes: {
      chat: {
        label: "Page chat",
        description: "Model used when starting a page conversation."
      },
      summary: {
        label: "Message summary",
        description: "Model used when a conversation exceeds its context window."
      }
    },
    nameRequired: "Please enter model name",
    providerRequired: "Please select provider",
    modelIdRequired: "Please enter model ID",
    apiKeyRequired: "Please enter API key",
    fetchFailed: "Failed to fetch AI models",
    createSuccess: "AI model created successfully",
    createFailed: "Failed to create AI model",
    updateSuccess: "AI model updated successfully",
    updateFailed: "Failed to update AI model",
    deleteSuccess: "AI model deleted successfully",
    deleteFailed: "Failed to delete AI model",
    testSuccess: "AI model connection test successful",
    testFailed: "AI model connection test failed",
    testFailedDetail: "AI model connection test failed: {{error}}",
    setDefaultSuccess: "Default AI model set successfully",
    setDefaultFailed: "Failed to set default AI model",
    deleteConfirm: "Are you sure you want to delete this AI model?",
    openai: {
      form: {
        api_key: {
          label: "API Key",
          description: "OpenAI API key (encrypted)"
        },
        model_id: {
          label: "Model ID",
          description: "OpenAI model ID (e.g., gpt-4, gpt-3.5-turbo)"
        },
        base_url: {
          label: "Base URL",
          description: "Custom API endpoint URL (optional)"
        },
        organization_id: {
          label: "Organization ID",
          description: "OpenAI organization ID (optional)"
        }
      }
    },
    anthropic: {
      form: {
        api_key: {
          label: "API Key",
          description: "Anthropic API key (encrypted)"
        },
        model_id: {
          label: "Model ID",
          description: "Anthropic model ID (e.g., claude-sonnet-4-20250514)"
        },
        base_url: {
          label: "Base URL",
          description: "Custom API endpoint URL (optional)"
        }
      }
    },
    gemini: {
      form: {
        api_key: {
          label: "API Key",
          description: "Google Gemini API key (encrypted)"
        },
        model_id: {
          label: "Model ID",
          description: "Gemini model ID (e.g., gemini-2.0-flash)"
        },
        base_url: {
          label: "Base URL",
          description: "Custom API endpoint URL (optional)"
        }
      }
    }
  },
  trace: {
    title: "AI Trace Viewer",
    debug: "Debug",
    debugEnabled: "AI Debug Enabled",
    debugDisabled: "AI Debug Disabled",
    enableConfirm: "Enable AI debug tracing? This will record detailed AI interaction data.",
    disableConfirm: "Disable AI debug tracing? All stored trace data will be deleted.",
    enableSuccess: "AI debug tracing enabled",
    disableSuccess: "AI debug tracing disabled",
    toggleFailed: "Failed to toggle AI debug tracing",
    statusFetchFailed: "Failed to fetch AI debug status",
    traceId: "Trace ID",
    traceIdPlaceholder: "Enter trace ID to search",
    search: "Search",
    download: "Download",
    downloadFailed: "Failed to download trace data",
    noEvents: "No trace events found for this trace ID",
    fetchFailed: "Failed to fetch trace events",
    back: "Back",
    eventTypes: {
      llm_request: "LLM Request",
      llm_response: "LLM Response",
      token_usage: "Token Usage",
      tool_call: "Tool Call",
      tool_result: "Tool Result",
      error: "Error",
      summary: "Summary"
    },
    duration: "Duration",
    durationMs: "{{ms}}ms",
    promptTokens: "Prompt Tokens",
    completionTokens: "Completion Tokens",
    totalTokens: "Total Tokens",
    activeTokens: "Active Tokens",
    cacheReadTokens: "Cache read",
    cacheWriteTokens: "Cache write",
    cacheHitRate: "Cache hit rate",
    cacheIncludedHint: "Cache tokens are included in prompt tokens.",
    tool: "Tool",
    arguments: "Arguments",
    result: "Result",
    toolCallId: "Tool Call ID",
    failed: "Failed",
    succeeded: "Succeeded",
    status: "Status",
    request: "Request",
    rawRequest: "Raw Request",
    response: "Response",
    rawResponse: "Raw Response",
    expandAll: "Expand All",
    collapseAll: "Collapse All",
    viewSequence: "Sequence",
    viewTimeline: "Timeline",
    actors: {
      agent: "Agent",
      llm: "LLM",
      tool: "Tool"
    }
  },
  chat: {
    openAssistant: "Open AI Assistant",
    layoutModal: "Modal",
    layoutSidebar: "Sidebar",
    layoutFloat: "Float",
    newConversation: "New Conversation",
    defaultConversationTitle: "New Conversation",
    deleteConversationFailed: "Failed to delete conversation.",
    requestInProgress: "Request is in progress, please wait for the request to complete.",
    today: "Today",
    renameConversation: "Rename",
    inputPlaceholder: "Please input your message",
    regenerateTitle: "Regenerate Title",
    generatingTitle: "Generating title...",
    titleGenerated: "Title generated successfully",
    titleGenerationFailed: "Failed to generate title",
    skill: "Skill",
    skillsPlaceholder: "Skills (optional)",
    skillsOptional: "optional",
    skillsSelected: "{{count}} selected",
    skillDomain: "Skill domain",
    attachmentsCount: "Attachments ({{count}})",
    uploadImage: "Upload image",
    uploadAudio: "Upload audio",
    uploadTextFile: "Insert text file",
    screenshot: "Screenshot",
    textFileTypeRejected: "Only text and code files such as TXT, Markdown, JSON, YAML, CSV, and source files can be added.",
    textFileSizeRejected: "Text files must be 256KB or smaller.",
    textFileCountRejected: "A message can include at most 4 text files.",
    mentionEmpty: "No matches",
    removeAttachment: "Remove",
    playAudio: "Play",
    pauseAudio: "Pause",
    retryAttachment: "Retry",
    attachmentUploadFailed: "Failed to upload the attachment.",
    attachmentMissing: "The attachment file is missing.",
    screenshotFailed: "Could not capture the screen.",
    screenshotCropFailed: "Could not crop the screenshot.",
    screenshotCrop: "Crop screenshot",
    screenshotInsert: "Insert screenshot",
    screenshotCancel: "Cancel",
    screenshotCropHint: "Drag to choose an area. Insert uses the whole image unless you drag.",
    stopGenerating: "Stop",
    sendMessage: "Send",
    holdToTalk: "Hold to talk",
    voiceTranscribe: "Transcribe",
    voiceSend: "Send voice",
    voiceCancel: "Cancel",
    voicePermissionDenied: "Microphone permission denied.",
    voiceRecordFailed: "Could not record audio.",
    voiceEmpty: "No speech detected.",
    voiceAudioBlocked: "Cannot add another audio clip to this message.",
    imageDisabled: "This model does not accept images.",
    audioDisabled: "This model does not accept audio.",
    imageTypeRejected: "Only PNG, JPEG, WebP, and GIF images can be added.",
    audioTypeRejected: "Only WAV, MP3, MP4, and WebM audio can be added.",
    imageSizeRejected: "Images must be 8MB or smaller. Choose a smaller image.",
    audioSizeRejected: "Audio files must be 512KB or smaller.",
    imageCountRejected: "A message can include at most 4 images.",
    audioCountRejected: "A message can include at most 1 audio file.",
    fileTypeRejected: "This file type is not supported. Use a PNG, JPEG, WebP, or GIF image, or a WAV, MP3, MP4, or WebM audio file.",
    fetchConversationFailed: "Failed to fetch conversation",
    createConversationFailed: "Failed to create conversation",
    hitlArguments: "Arguments",
    hitlChose: "You chose {{label}}.",
    hitlAbandoned: "You continued without choosing.",
    hitlExecute: "Execute",
    hitlDontExecute: "Don't execute",
    copyMessage: "Copy message",
    copied: "Copied",
    showToolCalls: "Show tool calls",
    hideToolCalls: "Hide tool calls",
    toolRunning: "Running",
    toolDone: "Done",
    toolFailed: "Failed"
  }
};
export {
  e as default
};
