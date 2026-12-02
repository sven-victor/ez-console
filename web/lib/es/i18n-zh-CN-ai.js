const e = {
  models: {
    name: "名称",
    provider: "提供商",
    modelId: "模型ID",
    status: "状态",
    description: "描述",
    apiKey: "API密钥",
    baseUrl: "基础URL",
    create: "创建AI模型",
    edit: "编辑AI模型",
    test: "测试连接",
    setDefault: "设为默认",
    defaultModel: "未指定用途时使用",
    searchPlaceholder: "搜索AI模型...",
    fetchTypeDefinitionsFailed: "获取 AI 类型定义失败",
    clone: "克隆",
    cloneTooltip: "复制为新模型（必要时请重新填写 API 密钥）",
    cloneLoadFailed: "加载模型以克隆失败",
    editTooltip: "编辑模型",
    deleteTooltip: "删除模型",
    systemPrompt: "系统提示词",
    systemPromptHelp: "可选。该模型每次对话前都会附加的系统提示词。",
    systemPromptPlaceholder: "请输入系统提示词（可选）",
    autoCacheBreakpoint: "自动添加缓存断点",
    autoCacheBreakpointHelp: "在该模型的系统提示词之后插入提示缓存断点。模型不支持时忽略。",
    maxChatTokens: "最大对话 Token（上下文 / 摘要）",
    maxChatTokensHelp: "0 表示仅使用提供商配置中的 max_tokens；大于 0 时为该模型设置摘要用的上下文窗口。",
    maxChatIterations: "最大对话轮次（工具调用）",
    maxChatIterationsHelp: "0 表示使用默认值；大于 0 时限制该模型的工具调用迭代次数。",
    namePlaceholder: "请输入模型名称",
    descriptionPlaceholder: "请输入模型描述",
    providerPlaceholder: "请选择提供商",
    apiKeyPlaceholder: "请输入API密钥",
    apiKeyPlaceholderEdit: "留空以保持当前API密钥",
    baseUrlPlaceholder: "可选：自定义API端点",
    setAsDefault: "未指定用途时使用",
    purposesColumn: "用途",
    assignPurposes: "用途分配",
    assignPurposesTitle: "用途分配",
    assignPurposesHelp: "留空则使用默认模型。确定后只保存有改动的行。",
    purpose: "用途",
    purposeDescription: "说明",
    purposeModel: "模型",
    purposePlaceholder: "默认：{{name}}",
    purposeNoDefault: "使用默认模型",
    purposeDisabledFallback: "该模型已禁用，正在使用默认模型",
    purposeSaveSuccess: "用途分配已保存",
    purposeSaveFailed: "保存用途分配失败",
    purposeFetchFailed: "获取用途分配失败",
    deleteBlockedTitle: "无法删除此模型",
    deletePurposeConfirm: "此模型已用于：{{purposes}}。请先在用途分配中解除绑定后再删除。",
    purposes: {
      chat: {
        label: "页面对话",
        description: "新建对话时使用的模型"
      },
      summary: {
        label: "消息汇总",
        description: "上下文超限时使用的汇总模型"
      }
    },
    nameRequired: "请输入模型名称",
    providerRequired: "请选择提供商",
    modelIdRequired: "请输入模型ID",
    apiKeyRequired: "请输入API密钥",
    fetchFailed: "获取AI模型失败",
    createSuccess: "AI模型创建成功",
    createFailed: "创建AI模型失败",
    updateSuccess: "AI模型更新成功",
    updateFailed: "更新AI模型失败",
    deleteSuccess: "AI模型删除成功",
    deleteFailed: "删除AI模型失败",
    testSuccess: "AI模型连接测试成功",
    testFailed: "AI模型连接测试失败",
    testFailedDetail: "AI模型连接测试失败: {{error}}",
    setDefaultSuccess: "默认AI模型设置成功",
    setDefaultFailed: "设置默认AI模型失败",
    deleteConfirm: "确定要删除此AI模型吗？",
    openai: {
      form: {
        api_key: {
          label: "API 密钥",
          description: "OpenAI API 密钥（加密存储）"
        },
        model_id: {
          label: "模型 ID",
          description: "OpenAI 模型 ID（例如 gpt-4、gpt-3.5-turbo）"
        },
        base_url: {
          label: "基础 URL",
          description: "自定义 API 端点 URL（可选）"
        },
        organization_id: {
          label: "组织 ID",
          description: "OpenAI 组织 ID（可选）"
        }
      }
    },
    anthropic: {
      form: {
        api_key: {
          label: "API 密钥",
          description: "Anthropic API 密钥（加密存储）"
        },
        model_id: {
          label: "模型 ID",
          description: "Anthropic 模型 ID（例如 claude-sonnet-4-20250514）"
        },
        base_url: {
          label: "基础 URL",
          description: "自定义 API 端点 URL（可选）"
        }
      }
    },
    gemini: {
      form: {
        api_key: {
          label: "API 密钥",
          description: "Google Gemini API 密钥（加密存储）"
        },
        model_id: {
          label: "模型 ID",
          description: "Gemini 模型 ID（例如 gemini-2.0-flash）"
        },
        base_url: {
          label: "基础 URL",
          description: "自定义 API 端点 URL（可选）"
        }
      }
    }
  },
  trace: {
    title: "AI 跟踪调试",
    debug: "调试",
    debugEnabled: "AI 调试已启用",
    debugDisabled: "AI 调试已关闭",
    enableConfirm: "启用 AI 调试跟踪？这将记录详细的 AI 交互数据。",
    disableConfirm: "关闭 AI 调试跟踪？所有存储的跟踪数据将被删除。",
    enableSuccess: "AI 调试跟踪已启用",
    disableSuccess: "AI 调试跟踪已关闭",
    toggleFailed: "切换 AI 调试跟踪失败",
    statusFetchFailed: "获取 AI 调试状态失败",
    traceId: "跟踪号",
    traceIdPlaceholder: "输入跟踪号搜索",
    search: "搜索",
    download: "下载",
    downloadFailed: "下载跟踪数据失败",
    noEvents: "未找到该跟踪号的事件",
    fetchFailed: "获取跟踪事件失败",
    back: "返回",
    eventTypes: {
      llm_request: "LLM 请求",
      llm_response: "LLM 响应",
      token_usage: "Token 使用量",
      tool_call: "工具调用",
      tool_result: "工具调用结果",
      error: "错误",
      summary: "汇总"
    },
    duration: "耗时",
    durationMs: "{{ms}}ms",
    promptTokens: "提示 Tokens",
    completionTokens: "补全 Tokens",
    totalTokens: "总 Tokens",
    activeTokens: "活跃 Tokens",
    cacheReadTokens: "缓存读取",
    cacheWriteTokens: "缓存写入",
    cacheHitRate: "缓存命中率",
    cacheIncludedHint: "缓存 Token 已包含在提示 Token 中。",
    tool: "工具",
    arguments: "参数",
    result: "结果",
    toolCallId: "工具调用ID",
    failed: "失败",
    succeeded: "成功",
    status: "状态",
    request: "请求",
    rawRequest: "原始请求",
    response: "响应",
    rawResponse: "原始响应",
    expandAll: "展开全部",
    collapseAll: "收起全部",
    viewSequence: "时序图",
    viewTimeline: "时间线",
    actors: {
      agent: "Agent",
      llm: "LLM",
      tool: "Tool"
    }
  },
  chat: {
    openAssistant: "打开智能助手",
    layoutModal: "弹窗",
    layoutSidebar: "侧栏",
    layoutFloat: "浮窗",
    newConversation: "新建对话",
    defaultConversationTitle: "新建对话",
    deleteConversationFailed: "删除对话失败。",
    requestInProgress: "请求正在进行中，请等待完成。",
    today: "今天",
    renameConversation: "重命名",
    inputPlaceholder: "请输入您的消息",
    regenerateTitle: "重新生成标题",
    generatingTitle: "正在生成标题...",
    titleGenerated: "标题生成成功",
    titleGenerationFailed: "生成标题失败",
    skill: "技能",
    skillsPlaceholder: "技能（可选）",
    skillsOptional: "可选",
    skillsSelected: "已选 {{count}} 个",
    skillDomain: "技能域",
    attachmentsCount: "附件（{{count}}）",
    uploadImage: "上传图片",
    uploadAudio: "上传音频",
    uploadTextFile: "插入文本文件",
    screenshot: "截图",
    textFileTypeRejected: "仅支持添加 TXT、Markdown、JSON、YAML、CSV 以及常见源码等文本文件。",
    textFileSizeRejected: "文本文件大小不能超过 256KB。",
    textFileCountRejected: "一条消息最多包含 4 个文本文件。",
    mentionEmpty: "无匹配项",
    removeAttachment: "移除",
    playAudio: "播放",
    pauseAudio: "暂停",
    retryAttachment: "重试",
    attachmentUploadFailed: "附件上传失败。",
    attachmentMissing: "附件文件缺失。",
    screenshotFailed: "无法截取屏幕。",
    screenshotCropFailed: "无法裁剪截图。",
    screenshotCrop: "裁剪截图",
    screenshotInsert: "插入截图",
    screenshotCancel: "取消",
    screenshotCropHint: "拖动选择区域。若不拖动，插入将使用整张图片。",
    stopGenerating: "停止",
    sendMessage: "发送",
    holdToTalk: "按住说话",
    voiceTranscribe: "转文字",
    voiceSend: "发送语音",
    voiceCancel: "取消",
    voicePermissionDenied: "麦克风权限被拒绝。",
    voiceRecordFailed: "无法录制音频。",
    voiceEmpty: "未检测到语音。",
    voiceAudioBlocked: "本条消息无法再添加音频。",
    imageDisabled: "当前模型不支持图片。",
    audioDisabled: "当前模型不支持音频。",
    imageTypeRejected: "仅支持添加 PNG、JPEG、WebP 和 GIF 图片。",
    audioTypeRejected: "仅支持添加 WAV、MP3、MP4 和 WebM 音频。",
    imageSizeRejected: "图片大小不能超过 8MB，请选择更小的图片。",
    audioSizeRejected: "音频大小不能超过 512KB。",
    imageCountRejected: "一条消息最多包含 4 张图片。",
    audioCountRejected: "一条消息最多包含 1 个音频文件。",
    fileTypeRejected: "不支持该文件类型。请使用 PNG、JPEG、WebP 或 GIF 图片，或 WAV、MP3、MP4 或 WebM 音频。",
    fetchConversationFailed: "获取对话失败",
    createConversationFailed: "创建对话失败",
    hitlArguments: "参数",
    hitlChose: "你选择了{{label}}。",
    hitlAbandoned: "你未选择，已继续对话。",
    hitlExecute: "执行",
    hitlDontExecute: "不执行",
    copyMessage: "复制消息",
    copied: "已复制",
    showToolCalls: "显示工具调用",
    hideToolCalls: "隐藏工具调用",
    toolRunning: "运行中",
    toolDone: "完成",
    toolFailed: "失败"
  }
};
export {
  e as default
};
