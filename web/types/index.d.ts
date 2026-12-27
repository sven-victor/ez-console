import { AvatarProps as AvatarProps_2 } from 'antd';
import { AxiosInstance } from 'axios';
import { AxiosRequestConfig } from 'axios';
import { AxiosResponse } from 'axios';
import { BreadcrumbProps } from 'antd';
import { ButtonProps } from 'antd';
import { ComponentProps } from '@ant-design/x-markdown';
import { ComponentType } from 'react';
import { ConfigProviderProps } from 'antd';
import { CSSObject } from 'antd-style';
import { default as default_2 } from 'react';
import { DropDownProps } from 'antd/es/dropdown';
import { FC } from 'react';
import { FormItemProps } from 'antd';
import { default as i18n } from 'i18next';
import { Info } from '@ant-design/x/es/bubble/interface';
import { ItemType } from 'antd/es/menu/interface';
import { ItemType as ItemType_2 } from 'antd/es/breadcrumb/Breadcrumb';
import { JSX as JSX_2 } from 'react';
import { LazyExoticComponent } from 'react';
import { MenuProps } from 'antd';
import { MessageInfo } from '@ant-design/x-sdk';
import { MessageStatus } from '@ant-design/x-sdk/es/x-chat';
import { Popconfirm } from 'antd';
import { ReactNode } from 'react';
import { RJSFSchema } from '@rjsf/utils/lib';
import { SiderProps } from 'antd';
import { SpinSize } from 'antd/es/spin';
import { StrictRJSFSchema } from '@rjsf/utils';
import { TableProps as TableProps_2 } from 'antd';
import { TabsProps } from 'antd';
import { TFunction } from 'i18next';
import { Theme } from 'antd-style';
import { ThemeProviderProps } from 'antd-style';
import { UploadProps } from 'antd';
import { useTranslation } from 'react-i18next';
import { XMarkdown } from '@ant-design/x-markdown';

export declare type AccessType = "public" | "private" | "owner";

export declare interface ActionProps extends ButtonProps {
    key: string;
    label?: React.ReactNode;
    permission?: string;
    icon?: React.ReactNode;
    tooltip?: React.ReactNode;
    onClick?: () => Promise<unknown>;
    hidden?: boolean;
    confirm?: {
        title: React.ReactNode;
        description?: React.ReactNode;
        onConfirm?: () => (Promise<void> | void);
        okText?: React.ComponentProps<typeof Popconfirm>['okText'];
        cancelText?: React.ComponentProps<typeof Popconfirm>['cancelText'];
    };
}

export declare const Actions: React.FC<ActionsProps>;

declare interface ActionsProps {
    actions: ActionProps[];
    maxVisibleItems?: number;
}

export declare interface ActivateUserRequest {
    password: string;
    token: string;
}

export declare interface addUserToOrganizationParams {
    /** Organization ID */
    id: string;
}

export declare interface AddUserToOrganizationRequest {
    role_ids: string[];
    user_id: string;
}

export declare interface adminDisableUserMfaParams {
    /** User ID */
    id: string;
}

/**
 * Admin guard component - only admin can view content
 */
export declare const AdminGuard: default_2.FC<Omit<PermissionGuardProps, 'permission' | 'permissions' | 'checkAll'>>;

export declare const AIChat: LazyExoticComponent<FC<AIChatProps>>;

export declare const AIChatButton: default_2.FC<AIChatButtonProps>;

export declare interface AIChatButtonProps {
    /** Custom float button icon; overrides the default blinking robot when provided. */
    icon?: default_2.ReactNode;
}

export declare const AIChatLayout: default_2.FC<AIChatProps>;

export declare interface AIChatMessage {
    /** Message content */
    content: string;
    created_at: string;
    id: string;
    /** Generated summary message; hidden from frontend display */
    is_summary: boolean;
    /** Message timestamp */
    message_time: string;
    /** Additional metadata */
    metadata: AIChatMessageMetadata;
    /** Organization ID */
    organization_id: string;
    /** Message role */
    role: AIChatMessageRole;
    /** Session ID */
    session_id: string;
    /** Message status */
    status: AIChatMessageStatus;
    /** Superseded by a summary; excluded from future AI conversations */
    summarized: boolean;
    /** Tokens used for this message */
    tokens_used: number;
    /** Tool call ID (for tool messages) */
    tool_call_id: string;
    /** Tool calls (for assistant messages) */
    tool_calls: AIToolCall[];
    updated_at: string;
    /** User ID */
    user_id: string;
}

export declare type AIChatMessageMetadata = true;

export declare type AIChatMessageRole = "user" | "assistant" | "system" | "tool" | "prompt";

export declare type AIChatMessageStatus = "pending" | "streaming" | "completed" | "failed";

export declare interface AIChatProps {
    bubble?: {
        /** Optional fourth `message` arg supplies `parts` for multimodal user bubbles when forwarded from Bubble.List. */
        contentRender?: (content: string, info: ContentInfo, onSendMessage: (val: string) => void, message?: ChatStreamMessage) => default_2.ReactNode;
        footerRender?: ((message: MessageInfo<ChatStreamMessage>, info: Info, onSendMessage: (val: string) => void) => default_2.ReactNode);
        components?: {
            [tagName: string]: default_2.ComponentType<ComponentProps & {
                onSendMessage: (val: string) => void;
            }> | keyof JSX.IntrinsicElements;
        };
    };
    /** Custom AI float button icon; overrides the default blinking robot when provided. */
    floatButtonIcon?: default_2.ReactNode;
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

export declare interface AIChatSession {
    /** Estimated tokens for unsummarized messages (next LLM input) */
    active_tokens: number;
    /** Whether the session is anonymous */
    anonymous: boolean;
    created_at: string;
    /** Session end time */
    end_time: string;
    id: string;
    /** Messages */
    messages: AIChatMessage[];
    /** AI model ID used */
    model_id: string;
    /** Organization ID */
    organization_id: string;
    /** Session start time */
    start_time: string;
    /** Session title */
    title: string;
    /** Cumulative completion tokens across all API calls */
    total_completion_tokens: number;
    /** Cumulative prompt tokens across all API calls */
    total_prompt_tokens: number;
    updated_at: string;
    /** User ID */
    user_id: string;
}

declare interface AIContextType {
    layout: 'classic' | 'sidebar' | 'float-sidebar';
    setLayout: (layout: 'classic' | 'sidebar' | 'float-sidebar') => void;
    visible: boolean;
    setVisible: (visible: boolean) => void;
    /**
     * Open the AI chat and send a user message.
     *
     * @param message The user message to send.
     * @param options Context messages, or {@link CallAIOptions}.
     *   A `SimpleChatMessage[]` starts a new anonymous session with that context.
     *   `{ messages, domains, newSession, anonymous }` can also set skill domains,
     *   reuse the active session (`newSession` defaults to true), and choose
     *   whether a new session is anonymous (`anonymous` defaults to true).
     */
    callAI: (message: string, options?: CallAIArgument) => void;
    onCallAI: (callback: (message: string, options?: CallAIArgument) => void) => void;
    loaded: boolean;
    setLoaded: (loaded: boolean) => void;
    fetchConversations: () => Promise<API.AIChatSession[]>;
    fetchConversationsLoading: boolean;
    conversations: API.AIChatSession[] | undefined;
    activeConversationKey: string | undefined;
    setActiveConversationKey: (key: string) => void;
    /** Global prompts (in registration order) followed by the current page's prompts. */
    ephemeralSystemPrompts: string[];
    /**
     * Client tools sent with every chat request: global tools (registered by the
     * layout, e.g. `ui_navigate`, or by the host via `aiChatProps.clientTools`)
     * merged with the current page's tools. A page tool with the same name as a
     * global tool wins.
     */
    clientTools: RegisteredClientTool[];
    registerPageAI: (opts: PageAIOptions) => () => void;
    /**
     * Clear the page-level registration if it belongs to a different route than
     * the current one. Called by the layout on route change as a safety net for
     * pages that do not return the cleanup from `registerPageAI`.
     */
    resetPageAIContext: () => void;
    /**
     * Register prompts and client tools that stay available across pages (not
     * cleared on route change). Pass a `GlobalAIOptions` object to append, or
     * a function of the previously accumulated options to rewrite them.
     * Returns an unregister function.
     */
    registerGlobalAI: (opts: GlobalAIOptionsInput) => () => void;
    /** Latest merged client tools, read synchronously (not subject to render timing). */
    getClientTools: () => RegisteredClientTool[];
    /** Latest global + page ephemeral prompts, read synchronously. */
    getEphemeralSystemPrompts: () => string[];
    /**
     * Resolve `true` the next time a page calls `registerPageAI`, or `false`
     * after `timeoutMs`. Used by navigation tools to wait for the target page
     * to publish its tools before the chat continues.
     */
    waitForPageAI: (timeoutMs?: number) => Promise<boolean>;
}

export declare interface AIFunctionCall {
    arguments: string;
    name: string;
}

export declare interface AIModel {
    /** Insert a prompt-cache breakpoint after the system prompt. Ignored when the model does not support it. */
    auto_cache_breakpoint: boolean;
    /** From aimodel.Provider.Caps() for the configured client */
    capabilities: AIModelCapabilities;
    /** Configuration (includes api_key, model_id, base_url, etc.) */
    config: Record<string, any>;
    created_at: string;
    /** Creator user ID */
    created_by: string;
    /** Model description */
    description: string;
    id: string;
    /** Whether this is the default model */
    is_default: boolean;
    /** Max tool-call iterations; 0 uses client default */
    max_chat_iterations: number;
    /** Context window for auto-summarization; 0 uses config fallback only */
    max_chat_tokens: number;
    /** Model name */
    name: string;
    /** Organization ID */
    organization_id: string;
    /** Provider (openai, anthropic, gemini, etc.) */
    provider: AIModelProvider;
    /** Purpose keys assigned to this model */
    purposes: string[];
    /** Status */
    status: AIModelStatus;
    /** System prompt prepended to every conversation (optional) */
    system_prompt: string;
    updated_at: string;
    /** Last updater user ID */
    updated_by: string;
}

export declare interface AIModelCapabilities {
    audio_in: boolean;
    document_in: boolean;
    image_in: boolean;
}

export declare type AIModelProvider = "openai" | "anthropic" | "gemini";

export declare interface AIModelPurposeView {
    description: string;
    effective_model_id: string;
    fallback: boolean;
    key: string;
    model_id: string;
    model_name: string;
    model_status: string;
    name: string;
    using_fallback: boolean;
}

export declare type AIModelStatus = "enabled" | "disabled";

export declare interface AIToolCall {
    function: AIFunctionCall;
    id: string;
    index: number;
    title: string;
    type: string;
}

export declare interface AITraceEvent {
    content: string;
    created_at: string;
    duration_ms: number;
    event_type: AITraceEventType;
    id: string;
    step_order: number;
    trace_id: string;
    updated_at: string;
}

export declare type AITraceEventType = "llm_request" | "llm_response" | "token_usage" | "tool_call" | "tool_result" | "error" | "summary";

export declare interface AITypeDefinition {
    config_schema: Schema;
    description: string;
    name: string;
    provider: AIModelProvider;
    ui_schema: Record<string, any>;
}

export declare const AllLangUIConfig: LanguageConfig[];

export declare const api: {
    listTaskSchedules(options?: {
        [key: string]: any;
    }): Promise<API.ScheduledJobState[]>;
    getTaskScheduleHistory(params: API.getTaskScheduleHistoryParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelTask>;
    toggleTaskSchedule(params: API.toggleTaskScheduleParams, body: Record<string, any>, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    triggerTaskSchedule(params: API.triggerTaskScheduleParams, options?: {
        [key: string]: any;
    }): Promise<API.Task>;
    listTasks(params: API.listTasksParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelTask>;
    getTask(params: API.getTaskParams, options?: {
        [key: string]: any;
    }): Promise<API.Task>;
    deleteTask(params: API.deleteTaskParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    cancelTask(params: API.cancelTaskParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    getTaskLogs(params: API.getTaskLogsParams, options?: {
        [key: string]: any;
    }): Promise<API.TaskLog[]>;
    retryTask(params: API.retryTaskParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    listUserTasks(options?: {
        [key: string]: any;
    }): Promise<API.Task[]>;
    getAuditLogs(params: API.getAuditLogsParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelAuditLog>;
    getSystemBaseSettings(options?: {
        [key: string]: any;
    }): Promise<API.SystemSettings>;
    updateSystemBaseSettings(body: API.SystemSettings, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    clearSiteCache(options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    healthCheck(options?: {
        [key: string]: any;
    }): Promise<API.HealthResult>;
    getSystemInfo(options?: {
        [key: string]: any;
    }): Promise<API.SystemInfo>;
    getLdapSettings(options?: {
        [key: string]: any;
    }): Promise<API.LDAPSettings>;
    updateLdapSettings(body: API.UpdateLDAPSettingsRequest, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    importLdapUsers(body: API.ImportLDAPUsersRequest, options?: {
        [key: string]: any;
    }): Promise<API.User[]>;
    testLdapConnection(body: API.LDAPTestRequest, options?: {
        [key: string]: any;
    }): Promise<API.LDAPTestResponse>;
    getOauthSettings(options?: {
        [key: string]: any;
    }): Promise<API.OAuthSettings>;
    updateOauthSettings(body: API.UpdateOAuthSettingsRequest, options?: {
        [key: string]: any;
    }): Promise<API.OAuthSettings>;
    testOauthConnection(body: API.UpdateOAuthSettingsRequest, options?: {
        [key: string]: any;
    }): Promise<API.OAuthLoginURLResponse>;
    testOauthCallback(body: API.OAuthCallbackRequest, options?: {
        [key: string]: any;
    }): Promise<API.TestOAuthCallbackResponse>;
    listOrganizations(params: API.listOrganizationsParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelOrganization>;
    createOrganization(body: API.CreateOrganizationRequest, options?: {
        [key: string]: any;
    }): Promise<API.Organization>;
    getOrganization(params: API.getOrganizationParams, options?: {
        [key: string]: any;
    }): Promise<API.Organization>;
    updateOrganization(params: API.updateOrganizationParams, body: API.UpdateOrganizationRequest, options?: {
        [key: string]: any;
    }): Promise<API.Organization>;
    deleteOrganization(params: API.deleteOrganizationParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    listOrganizationUsers(params: API.listOrganizationUsersParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseServiceOrganizationUser>;
    addUserToOrganization(params: API.addUserToOrganizationParams, body: API.AddUserToOrganizationRequest, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    removeUserFromOrganization(params: API.removeUserFromOrganizationParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    updateUserOrganizationRoles(params: API.updateUserOrganizationRolesParams, body: API.UpdateUserOrganizationRolesRequest, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    getUserOrganizations(params: API.getUserOrganizationsParams, options?: {
        [key: string]: any;
    }): Promise<API.Organization[]>;
    listRateLimitRules(params: API.listRateLimitRulesParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelRateLimitRule>;
    createRateLimitRule(body: API.RateLimitRule, options?: {
        [key: string]: any;
    }): Promise<API.RateLimitRule>;
    getRateLimitRule(params: API.getRateLimitRuleParams, options?: {
        [key: string]: any;
    }): Promise<API.RateLimitRule>;
    updateRateLimitRule(params: API.updateRateLimitRuleParams, body: API.RateLimitRule, options?: {
        [key: string]: any;
    }): Promise<API.RateLimitRule>;
    deleteRateLimitRule(params: API.deleteRateLimitRuleParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    getRateLimitSettings(options?: {
        [key: string]: any;
    }): Promise<API.RateLimitSettings>;
    updateRateLimitSettings(body: API.RateLimitSettings, options?: {
        [key: string]: any;
    }): Promise<API.RateLimitSettings>;
    getRateLimitEffective(params: API.getRateLimitEffectiveParams, options?: {
        [key: string]: any;
    }): Promise<API.RateLimitEffective>;
    resetRateLimitCounters(body: API.RateLimitResetRequest, options?: {
        [key: string]: any;
    }): Promise<API.RateLimitResetResult>;
    getSecuritySettings(options?: {
        [key: string]: any;
    }): Promise<API.SecuritySettings>;
    updateSecuritySettings(body: API.SecuritySettings, options?: {
        [key: string]: any;
    }): Promise<API.SecuritySettings>;
    checkPasswordComplexity(body: API.CheckPasswordComplexityRequest, options?: {
        [key: string]: any;
    }): Promise<API.CheckPasswordComplexityResponse>;
    getSiteConfig(options?: {
        [key: string]: any;
    }): Promise<API.SiteConfig>;
    listSkills(params: API.listSkillsParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelSkill>;
    createSkill(body: API.CreateSkillRequest, options?: {
        [key: string]: any;
    }): Promise<API.Skill>;
    getSkill(params: API.getSkillParams, options?: {
        [key: string]: any;
    }): Promise<API.Skill>;
    updateSkill(params: API.updateSkillParams, body: API.UpdateSkillRequest, options?: {
        [key: string]: any;
    }): Promise<API.Skill>;
    deleteSkill(params: API.deleteSkillParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    listSkillAiToolBindings(params: API.listSkillAIToolBindingsParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelSkillAIToolBinding>;
    replaceSkillAiToolBindings(params: API.replaceSkillAIToolBindingsParams, body: API.ReplaceSkillAIToolBindingsRequest, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    createSkillDir(params: API.createSkillDirParams, body: API.CreateSkillDirRequest, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    listSkillFilesTree(params: API.listSkillFilesTreeParams, options?: {
        [key: string]: any;
    }): Promise<API.SkillTreeNode[]>;
    getSkillFile(params: API.getSkillFileParams, options?: {
        [key: string]: any;
    }): Promise<any>;
    putSkillFile(params: API.putSkillFileParams, body: string, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    deleteSkillPath(params: API.deleteSkillPathParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    moveSkillPath(params: API.moveSkillPathParams, body: API.MoveSkillPathRequest, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    previewSkill(params: API.previewSkillParams, options?: {
        [key: string]: any;
    }): Promise<API.SkillFilePreview[]>;
    updateSkillStatus(params: API.updateSkillStatusParams, body: API.UpdateSkillStatusRequest, options?: {
        [key: string]: any;
    }): Promise<API.Skill>;
    cloneSkill(body: API.CloneSkillRequest, options?: {
        [key: string]: any;
    }): Promise<API.Skill>;
    listSkillDomains(options?: {
        [key: string]: any;
    }): Promise<string[]>;
    uploadSkill(body: {
        category?: string;
        domain?: string;
    }, file?: File, options?: {
        [key: string]: any;
    }): Promise<API.Skill>;
    getSmtpSettings(options?: {
        [key: string]: any;
    }): Promise<API.SMTPSettings>;
    updateSmtpSettings(body: API.SMTPSettingsRequest, options?: {
        [key: string]: any;
    }): Promise<API.SMTPSettings>;
    getSmtpSettingFields(options?: {
        [key: string]: any;
    }): Promise<API.SettingFieldDefinition[]>;
    testSmtpConnection(body: API.SMTPTestRequest, options?: {
        [key: string]: any;
    }): Promise<API.SMTPTestResponse>;
    getTaskSettings(options?: {
        [key: string]: any;
    }): Promise<Record<string, any>>;
    updateTaskSettings(body: Record<string, any>, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    getTaskSettingFields(options?: {
        [key: string]: any;
    }): Promise<API.TaskSettingField[]>;
    listLogStorageBackends(options?: {
        [key: string]: any;
    }): Promise<API.LogStorageBackendOption[]>;
    listToolSets(params: API.listToolSetsParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelToolSet>;
    createToolSet(body: API.CreateToolSetRequest, options?: {
        [key: string]: any;
    }): Promise<API.ToolSet>;
    getToolSet(params: API.getToolSetParams, options?: {
        [key: string]: any;
    }): Promise<API.ToolSet>;
    updateToolSet(params: API.updateToolSetParams, body: API.UpdateToolSetRequest, options?: {
        [key: string]: any;
    }): Promise<API.ToolSet>;
    deleteToolSet(params: API.deleteToolSetParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    callTool(params: API.callToolParams, body: API.CallToolRequest, options?: {
        [key: string]: any;
    }): Promise<API.CallToolResponse>;
    updateToolSetStatus(params: API.updateToolSetStatusParams, body: API.UpdateToolSetStatusRequest, options?: {
        [key: string]: any;
    }): Promise<API.ToolSet>;
    testToolSet(params: API.testToolSetParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    getToolSetTools(params: API.getToolSetToolsParams, options?: {
        [key: string]: any;
    }): Promise<API.Tool[]>;
    testToolSetConfig(body: API.TestToolSetConfigRequest, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    previewToolSetTools(body: API.TestToolSetConfigRequest, options?: {
        [key: string]: any;
    }): Promise<API.ToolPreview[]>;
    getToolSetTypeDefinitions(options?: {
        [key: string]: any;
    }): Promise<API.ToolSetTypeDefinition[]>;
    handleCallback(body: API.OAuthCallbackRequest, options?: {
        [key: string]: any;
    }): Promise<API.LoginResponse>;
    getLoginUrl(params: API.getLoginUrlParams, options?: {
        [key: string]: any;
    }): Promise<API.OAuthLoginURLResponse>;
    getProviders(options?: {
        [key: string]: any;
    }): Promise<API.OAuthProvider[]>;
    listFiles(params: API.listFilesParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelFile>;
    uploadFile(body: {
        access?: string;
        type?: string;
    }, file?: File, options?: {
        [key: string]: any;
    }): Promise<API.File[]>;
    downloadFile(params: API.downloadFileParams, options?: {
        [key: string]: any;
    }): Promise<any>;
    getStatistics(options?: {
        [key: string]: any;
    }): Promise<API.Chart[][]>;
    activateUser(body: API.ActivateUserRequest, options?: {
        [key: string]: any;
    }): Promise<API.User>;
    login(body: API.LoginRequest, options?: {
        [key: string]: any;
    }): Promise<API.LoginResponse>;
    logout(options?: {
        [key: string]: any;
    }): Promise<string>;
    getLdapUsers(params: API.getLdapUsersParams, options?: {
        [key: string]: any;
    }): Promise<API.User[]>;
    listPermissions(options?: {
        [key: string]: any;
    }): Promise<API.PermissionGroup[]>;
    getCurrentUser(options?: {
        [key: string]: any;
    }): Promise<API.User>;
    updateCurrentUser(body: API.UpdateCurrentUserRequest, options?: {
        [key: string]: any;
    }): Promise<API.User>;
    getCurrentUserLogs(params: API.getCurrentUserLogsParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelAuditLog>;
    confirmCurrentUserEmailChange(body: API.ConfirmCurrentUserEmailRequest, options?: {
        [key: string]: any;
    }): Promise<API.User>;
    sendCurrentUserEmailCode(body: API.SendCurrentUserEmailCodeRequest, options?: {
        [key: string]: any;
    }): Promise<API.SendCurrentUserEmailCodeResponse>;
    disableMfa(body: API.DisableMFARequest, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    sendDisableMfaCode(options?: {
        [key: string]: any;
    }): Promise<API.SendDisableMFACodeResponse>;
    enableMfa(body: API.EnableMFARequest, options?: {
        [key: string]: any;
    }): Promise<API.EnableMFAResponse>;
    verifyAndActivateMfa(body: API.VerifyAndActivateMFARequest, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    changePassword(body: API.ChangePasswordRequest, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    getUserSessions(params: API.getUserSessionsParams, options?: {
        [key: string]: any;
    }): Promise<API.SessionInfo[]>;
    terminateSession(params: API.terminateSessionParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    terminateOtherSessions(body: API.terminateOtherSessionsRequest, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    refreshToken(options?: {
        [key: string]: any;
    }): Promise<API.TokenResponse>;
    listRoles(params: API.listRolesParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelRole>;
    createRole(body: API.CreateRoleRequest, options?: {
        [key: string]: any;
    }): Promise<API.Role>;
    getRole(params: API.getRoleParams, options?: {
        [key: string]: any;
    }): Promise<API.Role>;
    updateRole(params: API.updateRoleParams, body: API.UpdateRoleRequest, options?: {
        [key: string]: any;
    }): Promise<API.Role>;
    deleteRole(params: API.deleteRoleParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    assignPermissions(params: API.assignPermissionsParams, body: API.AssignPermissionsRequest, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    getRolePolicy(params: API.getRolePolicyParams, options?: {
        [key: string]: any;
    }): Promise<API.PolicyDocument>;
    setRolePolicy(params: API.setRolePolicyParams, body: API.PolicyDocument, options?: {
        [key: string]: any;
    }): Promise<API.Role>;
    getServiceAccounts(params: API.getServiceAccountsParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelServiceAccount>;
    createServiceAccount(body: API.CreateServiceAccountRequest, options?: {
        [key: string]: any;
    }): Promise<API.ServiceAccount>;
    getServiceAccountById(params: API.getServiceAccountByIdParams, options?: {
        [key: string]: any;
    }): Promise<API.ServiceAccount>;
    updateServiceAccount(params: API.updateServiceAccountParams, body: API.UpdateServiceAccountRequest, options?: {
        [key: string]: any;
    }): Promise<API.ServiceAccount>;
    deleteServiceAccount(params: API.deleteServiceAccountParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    getServiceAccountAccessKeys(params: API.getServiceAccountAccessKeysParams, options?: {
        [key: string]: any;
    }): Promise<API.ServiceAccountAccessKey[]>;
    createServiceAccountAccessKey(params: API.createServiceAccountAccessKeyParams, body: API.CreateServiceAccountAccessKeyRequest, options?: {
        [key: string]: any;
    }): Promise<API.CreateServiceAccountAccessKeyResponse>;
    updateServiceAccountAccessKey(params: API.updateServiceAccountAccessKeyParams, body: API.UpdateServiceAccountAccessKeyRequest, options?: {
        [key: string]: any;
    }): Promise<API.ServiceAccountAccessKey>;
    deleteServiceAccountAccessKey(params: API.deleteServiceAccountAccessKeyParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    getServiceAccountPolicy(params: API.getServiceAccountPolicyParams, options?: {
        [key: string]: any;
    }): Promise<API.PolicyDocument>;
    setServiceAccountPolicy(params: API.setServiceAccountPolicyParams, body: API.SetServiceAccountPolicyRequest, options?: {
        [key: string]: any;
    }): Promise<API.ServiceAccount>;
    getServiceAccountRateLimit(params: API.getServiceAccountRateLimitParams, options?: {
        [key: string]: any;
    }): Promise<API.RateLimitOverride>;
    updateServiceAccountRateLimit(params: API.updateServiceAccountRateLimitParams, body: API.RateLimitOverride, options?: {
        [key: string]: any;
    }): Promise<API.RateLimitOverride>;
    resetServiceAccountRateLimit(params: API.resetServiceAccountRateLimitParams, options?: {
        [key: string]: any;
    }): Promise<API.RateLimitResetResult>;
    getServiceAccountRoles(params: API.getServiceAccountRolesParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelRole>;
    assignServiceAccountRoles(params: API.assignServiceAccountRolesParams, body: API.AssignServiceAccountRolesRequest, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelRole>;
    updateServiceAccountStatus(params: API.updateServiceAccountStatusParams, body: API.UpdateServiceAccountStatusRequest, options?: {
        [key: string]: any;
    }): Promise<API.ServiceAccount>;
    listUsers(params: API.listUsersParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelUser>;
    createUser(body: API.CreateUserRequest, options?: {
        [key: string]: any;
    }): Promise<API.User>;
    getUser(params: API.getUserParams, options?: {
        [key: string]: any;
    }): Promise<API.User>;
    updateUser(params: API.updateUserParams, body: API.UpdateUserRequest, options?: {
        [key: string]: any;
    }): Promise<API.User>;
    deleteUser(params: API.deleteUserParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    getUserLogs(params: API.getUserLogsParams, options?: {
        [key: string]: any;
    }): Promise<API.PaginationResponseModelAuditLog>;
    adminDisableUserMfa(params: API.adminDisableUserMfaParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    resetUserPassword(params: API.resetUserPasswordParams, body: API.ResetUserPasswordRequest, options?: {
        [key: string]: any;
    }): Promise<API.ResetUserPasswordResponse>;
    getUserRateLimit(params: API.getUserRateLimitParams, options?: {
        [key: string]: any;
    }): Promise<API.RateLimitOverride>;
    updateUserRateLimit(params: API.updateUserRateLimitParams, body: API.RateLimitOverride, options?: {
        [key: string]: any;
    }): Promise<API.RateLimitOverride>;
    resetUserRateLimit(params: API.resetUserRateLimitParams, options?: {
        [key: string]: any;
    }): Promise<API.RateLimitResetResult>;
    resendActivationEmail(params: API.resendActivationEmailParams, options?: {
        [key: string]: any;
    }): Promise<string>;
    restoreUser(params: API.restoreUserParams, options?: {
        [key: string]: any;
    }): Promise<string>;
    assignRoles(params: API.assignRolesParams, body: API.AssignRolesRequest, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    updateUserStatus(params: API.updateUserStatusParams, body: API.UpdateUserStatusRequest, options?: {
        [key: string]: any;
    }): Promise<API.User>;
    unlockUser(params: API.unlockUserParams, options?: {
        [key: string]: any;
    }): Promise<API.MessageData>;
    createUserExportTask(body: API.CreateUserExportTaskRequest, options?: {
        [key: string]: any;
    }): Promise<API.Task>;
};

export declare namespace API {
    export {
        AccessType,
        ActivateUserRequest,
        addUserToOrganizationParams,
        AddUserToOrganizationRequest,
        adminDisableUserMfaParams,
        AIChatMessage,
        AIChatMessageMetadata,
        AIChatMessageRole,
        AIChatMessageStatus,
        AIChatSession,
        AIFunctionCall,
        AIModel,
        AIModelCapabilities,
        AIModelProvider,
        AIModelPurposeView,
        AIModelStatus,
        AIToolCall,
        AITraceEvent,
        AITraceEventType,
        AITypeDefinition,
        assignPermissionsParams,
        AssignPermissionsRequest,
        assignRolesParams,
        AssignRolesRequest,
        assignServiceAccountRolesParams,
        AssignServiceAccountRolesRequest,
        AuditLog,
        AuditLogDetail,
        authorizationRequestView,
        callToolParams,
        CallToolRequest,
        CallToolResponse,
        cancelTaskParams,
        ChangePasswordRequest,
        Chart,
        ChatPart,
        ChatStreamEvent,
        CheckPasswordComplexityRequest,
        CheckPasswordComplexityResponse,
        ClientToolDefinition,
        ClientToolPendingCall,
        ClientToolResult,
        CloneSkillRequest,
        Condition,
        ConfirmCurrentUserEmailRequest,
        consentRequest,
        consentResponse,
        consentToolSetView,
        consentToolsResponse,
        consentToolView,
        CreateAIModelRequest,
        CreateChatSessionRequest,
        CreateOrganizationRequest,
        CreateRoleRequest,
        createServiceAccountAccessKeyParams,
        CreateServiceAccountAccessKeyRequest,
        CreateServiceAccountAccessKeyResponse,
        CreateServiceAccountRequest,
        createSkillDirParams,
        CreateSkillDirRequest,
        CreateSkillRequest,
        CreateToolSetRequest,
        CreateUserExportTaskRequest,
        CreateUserRequest,
        Dataset,
        Definitions,
        deleteAIModelParams,
        deleteChatSessionParams,
        deleteOrganizationParams,
        deleteRateLimitRuleParams,
        deleteRoleParams,
        deleteServiceAccountAccessKeyParams,
        deleteServiceAccountParams,
        deleteSkillParams,
        deleteSkillPathParams,
        deleteTaskParams,
        deleteToolSetParams,
        deleteUserParams,
        DisableMFARequest,
        downloadAITraceEventsParams,
        downloadFileParams,
        Duration,
        EnableMFARequest,
        EnableMFAResponse,
        Error_2 as Error,
        ErrorResponse,
        EventType,
        File_2 as File,
        FileType,
        FunctionCall,
        FunctionDefinition,
        generateChatSessionTitleParams,
        GenerateChatSessionTitleRequest,
        getAIModelParams,
        getAITraceEventsParams,
        getAuditLogsParams,
        getChatSessionParams,
        getCurrentUserLogsParams,
        getLdapUsersParams,
        getLoginUrlParams,
        getMCPOAuthAuthorizationRequestParams,
        getMCPOAuthConsentToolsParams,
        getOrganizationParams,
        getRateLimitEffectiveParams,
        getRateLimitRuleParams,
        getRoleParams,
        getRolePolicyParams,
        getServiceAccountAccessKeysParams,
        getServiceAccountByIdParams,
        getServiceAccountPolicyParams,
        getServiceAccountRateLimitParams,
        getServiceAccountRolesParams,
        getServiceAccountsParams,
        getSkillFileParams,
        getSkillParams,
        getTaskLogsParams,
        getTaskParams,
        getTaskScheduleHistoryParams,
        getToolSetParams,
        getToolSetToolsParams,
        getUserLogsParams,
        getUserOrganizationsParams,
        getUserParams,
        getUserRateLimitParams,
        getUserSessionsParams,
        globalSearchParams,
        HealthResult,
        Hit,
        HITLCard,
        HITLCardKind,
        HITLCardStatus,
        HITLDecision,
        HITLOption,
        ID,
        ImportLDAPUsersRequest,
        InboxMessage,
        InboxMessageType,
        InboxStreamEvent,
        InboxUnreadCount,
        LDAPSettings,
        LDAPTestMessage,
        LDAPTestRequest,
        LDAPTestResponse,
        listAIModelsParams,
        listChatSessionsParams,
        listFilesParams,
        listInboxMessagesParams,
        listOrganizationsParams,
        listOrganizationUsersParams,
        listRateLimitRulesParams,
        listRolesParams,
        listSkillAIToolBindingsParams,
        listSkillFilesTreeParams,
        listSkillsParams,
        listTasksParams,
        listToolSetsParams,
        listUsersParams,
        LoginRequest,
        LoginResponse,
        LogStorageBackendOption,
        markInboxMessageReadParams,
        MCPOAuthAllowedTool,
        MenuConfig,
        MessageData,
        moveSkillPathParams,
        MoveSkillPathRequest,
        Navigation,
        OAuthCallbackRequest,
        OAuthLoginURLResponse,
        OAuthProvider,
        OAuthProviderType,
        OAuthSettings,
        OrderedMapStringGithubComInvopopJsonschemaSchema,
        Organization,
        OrganizationUser,
        PaginationResponseModelAIChatSession,
        PaginationResponseModelAIModel,
        PaginationResponseModelAuditLog,
        PaginationResponseModelFile,
        PaginationResponseModelInboxMessage,
        PaginationResponseModelOrganization,
        PaginationResponseModelRateLimitRule,
        PaginationResponseModelRole,
        PaginationResponseModelServiceAccount,
        PaginationResponseModelSkill,
        PaginationResponseModelSkillAIToolBinding,
        PaginationResponseModelTask,
        PaginationResponseModelToolSet,
        PaginationResponseModelUser,
        PaginationResponseServiceOrganizationUser,
        PasswordComplexity,
        Permission,
        PermissionGroup,
        PolicyDocument,
        previewSkillParams,
        putSkillFileParams,
        RateLimitBucket,
        RateLimitEffective,
        RateLimitOverride,
        RateLimitResetRequest,
        RateLimitResetResult,
        RateLimitRule,
        RateLimitSettings,
        RateLimitSource,
        RateLimitSubjectType,
        removeUserFromOrganizationParams,
        replaceSkillAIToolBindingsParams,
        ReplaceSkillAIToolBindingsRequest,
        resendActivationEmailParams,
        resetServiceAccountRateLimitParams,
        resetUserPasswordParams,
        ResetUserPasswordRequest,
        ResetUserPasswordResponse,
        resetUserRateLimitParams,
        ResponseAiapiTraceStatusResponse,
        ResponseArrayAuthorizationapiOAuthProvider,
        ResponseArrayModelAITraceEvent,
        ResponseArrayModelFile,
        ResponseArrayModelLogStorageBackendOption,
        ResponseArrayModelOrganization,
        ResponseArrayModelPermissionGroup,
        ResponseArrayModelServiceAccountAccessKey,
        ResponseArrayModelSettingFieldDefinition,
        ResponseArrayModelTask,
        ResponseArrayModelTaskLog,
        ResponseArrayModelTaskSettingField,
        ResponseArrayModelUser,
        ResponseArrayServiceAIModelPurposeView,
        ResponseArrayServiceAITypeDefinition,
        ResponseArrayServiceScheduledJobState,
        ResponseArrayServiceSessionInfo,
        ResponseArrayServiceSkillFilePreview,
        ResponseArrayServiceSkillTreeNode,
        ResponseArrayServiceToolSetTypeDefinition,
        ResponseArrayString,
        ResponseArraySystemapiTool,
        ResponseArraySystemapiToolPreview,
        ResponseAuthorizationapiCreateServiceAccountAccessKeyResponse,
        ResponseAuthorizationapiResetUserPasswordResponse,
        ResponseAuthorizationapiSendCurrentUserEmailCodeResponse,
        ResponseAuthorizationapiSendDisableMFACodeResponse,
        ResponseAuthorizationapiTokenResponse,
        ResponseInboxapiInboxUnreadCount,
        ResponseMcpapiAuthorizationRequestView,
        ResponseMcpapiConsentResponse,
        ResponseMcpapiConsentToolsResponse,
        ResponseModelAIChatSession,
        ResponseModelAIModel,
        ResponseModelFile,
        ResponseModelInboxMessage,
        ResponseModelLDAPTestResponse,
        ResponseModelOAuthSettings,
        ResponseModelOrganization,
        ResponseModelPolicyDocument,
        ResponseModelRateLimitEffective,
        ResponseModelRateLimitOverride,
        ResponseModelRateLimitResetResult,
        ResponseModelRateLimitRule,
        ResponseModelRateLimitSettings,
        ResponseModelRole,
        ResponseModelSecuritySettings,
        ResponseModelServiceAccount,
        ResponseModelServiceAccountAccessKey,
        ResponseModelSkill,
        ResponseModelSMTPSettings,
        ResponseModelSystemSettings,
        ResponseModelTask,
        ResponseModelToolSet,
        ResponseModelUser,
        ResponseSearchResult,
        ResponseServiceAIModelPurposeView,
        ResponseServiceCharts,
        ResponseServiceEnableMFAResponse,
        ResponseServiceHealthResult,
        ResponseServiceLoginResponse,
        ResponseServiceOAuthLoginURLResponse,
        ResponseServiceSiteConfig,
        ResponseServiceSystemInfo,
        ResponseServiceTestOAuthCallbackResponse,
        ResponseString,
        ResponseSystemapiCallToolResponse,
        ResponseSystemapiCheckPasswordComplexityResponse,
        ResponseSystemapiLDAPSettings,
        ResponseSystemapiSMTPTestResponse,
        ResponseUtilMessageData,
        restoreUserParams,
        Result,
        retryTaskParams,
        Role,
        RoleAIToolPermission,
        RoleAIToolPermissionRequest,
        RoleMappingMode,
        ScheduledJobState,
        Schema,
        SecuritySettings,
        SendCurrentUserEmailCodeRequest,
        SendCurrentUserEmailCodeResponse,
        SendDisableMFACodeResponse,
        SendMessageRequest,
        ServiceAccount,
        ServiceAccountAccessKey,
        SessionInfo,
        setAIModelPurposeParams,
        SetAIModelPurposeRequest,
        setDefaultAIModelParams,
        setRolePolicyParams,
        setServiceAccountPolicyParams,
        SetServiceAccountPolicyRequest,
        SettingFieldDefinition,
        SettingFieldEnumOption,
        SettingFieldType,
        SimpleChatMessage,
        SiteConfig,
        Skill,
        SkillAIToolBinding,
        SkillAIToolBindingItem,
        SkillFilePreview,
        SkillStatus,
        SkillTool,
        SkillTreeNode,
        SMTPSettings,
        SMTPSettingsRequest,
        SMTPTestRequest,
        SMTPTestResponse,
        StatementEntry,
        SystemInfo,
        SystemSettings,
        Task,
        TaskCategory,
        TaskLog,
        TaskSettingField,
        TaskSettingResponse,
        TaskStatus,
        terminateOtherSessionsRequest,
        terminateSessionParams,
        TestAIModelConfigRequest,
        testAIModelParams,
        TestOAuthCallbackResponse,
        TestToolSetConfigRequest,
        testToolSetParams,
        toggleTaskScheduleParams,
        ToggleTraceRequest,
        TokenResponse,
        TokenUsage,
        Tool,
        ToolCall,
        ToolCallStatus,
        ToolDefinition,
        ToolPreview,
        ToolSet,
        ToolSetStatus,
        ToolSetType,
        ToolSetTypeDefinition,
        ToolType,
        TraceStatusResponse,
        triggerTaskScheduleParams,
        unlockUserParams,
        updateAIModelParams,
        UpdateAIModelRequest,
        UpdateCurrentUserRequest,
        UpdateLDAPSettingsRequest,
        UpdateOAuthSettingsRequest,
        updateOrganizationParams,
        UpdateOrganizationRequest,
        updateRateLimitRuleParams,
        updateRoleParams,
        UpdateRoleRequest,
        updateServiceAccountAccessKeyParams,
        UpdateServiceAccountAccessKeyRequest,
        updateServiceAccountParams,
        updateServiceAccountRateLimitParams,
        UpdateServiceAccountRequest,
        updateServiceAccountStatusParams,
        UpdateServiceAccountStatusRequest,
        updateSkillParams,
        UpdateSkillRequest,
        updateSkillStatusParams,
        UpdateSkillStatusRequest,
        updateToolSetParams,
        UpdateToolSetRequest,
        updateToolSetStatusParams,
        UpdateToolSetStatusRequest,
        updateUserOrganizationRolesParams,
        UpdateUserOrganizationRolesRequest,
        updateUserParams,
        updateUserRateLimitParams,
        UpdateUserRequest,
        updateUserStatusParams,
        UpdateUserStatusRequest,
        User,
        UserSource,
        VerifyAndActivateMFARequest
    }
}

export declare const apiDelete: <T>(url: string, config?: AxiosRequestConfig) => Promise<T>;

export declare class ApiError extends Error {
    code: string;
    constructor(code: string, message: string);
}

export declare const apiGet: <T>(url: string, config?: AxiosRequestConfig) => Promise<T>;

export declare const apiPost: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) => Promise<T>;

export declare const apiPut: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) => Promise<T>;

export declare const AppLayout: default_2.FC<AppLayoutProps>;

export declare interface AppLayoutConfig {
    siderProps?: SiderProps;
    menuProps?: Omit<MenuProps, 'items' | 'selectedKeys'>;
    logo?: default_2.ReactNode | ((ctx: LayoutLogoContext) => default_2.ReactNode) | false;
    breadcrumb?: false | Pick<BreadcrumbProps, 'itemRender' | 'className' | 'style'>;
    footer?: default_2.ReactNode | false;
    contentWrapper?: false | {
        className?: string;
        style?: default_2.CSSProperties;
    };
}

export declare interface AppLayoutProps {
    siderWidth?: number;
    routes: IRoute[];
    element?: default_2.ReactNode | null;
    transformLangConfig?: (langs: LanguageConfig[]) => LanguageConfig[];
    menuStyle?: 'dark' | 'light';
    transformHeaderItems?: (items: default_2.ReactNode[]) => default_2.ReactNode[];
    layout?: LayoutRender | AppLayoutConfig;
    layoutPreset?: LayoutPreset;
    aiChatProps?: AIChatProps;
}

declare interface ArrayBufferRequestConfig extends Omit<RequestConfig, 'responseType'> {
    responseType: 'arraybuffer';
}

export declare interface assignPermissionsParams {
    /** Role ID */
    id: string;
}

export declare interface AssignPermissionsRequest {
    permission_ids: string[];
}

export declare interface assignRolesParams {
    /** User ID */
    id: string;
}

export declare interface AssignRolesRequest {
    role_ids: string[];
}

export declare interface assignServiceAccountRolesParams {
    /** Service account ID */
    id: string;
}

export declare interface AssignServiceAccountRolesRequest {
    role_ids: string[];
}

export declare interface AuditLog {
    /** Operation type */
    action: string;
    /** Operation name */
    action_name: string;
    created_at: string;
    /** Operation details, in JSON format */
    details: AuditLogDetail;
    id: string;
    /** IP address of the operation */
    ip: string;
    /** Associated resource ID */
    ref_id: string;
    /** Operation status: success, failed */
    status: string;
    /** Timestamp of the operation */
    timestamp: string;
    updated_at: string;
    /** User agent information */
    user_agent: string;
    /** User ID of the operator */
    user_id: string;
    /** Username of the operator */
    username: string;
}

export declare interface AuditLogDetail {
    new_data: any;
    old_data: any;
    request: any;
}

declare interface AuthContextType {
    user: API.User | null | undefined;
    loading: boolean;
    login: (data: Partial<API.LoginRequest>) => Promise<API.User | null>;
    oauthLogin: (data: API.OAuthCallbackRequest) => Promise<API.User | null>;
    logout: () => void;
    updateUser: (user: API.User) => void;
    error?: Error;
}

export declare interface authorizationRequestView {
    client_id: string;
    client_name: string;
    redirect_uri: string;
    resource: string;
    scope: string;
}

export declare const Avatar: ({ src, fallback, ...props }: AvatarProps) => default_2.JSX.Element;

export declare interface AvatarProps extends AvatarProps_2 {
    fallback?: default_2.ReactNode;
}

export declare const AvatarUpload: ({ value, onChange, shape, ...props }: AvatarUploadProps) => default_2.JSX.Element;

export declare interface AvatarUploadProps extends Omit<UploadProps, 'onChange'> {
    value?: string;
    onChange?: (value?: string) => void;
    shape?: 'circle' | 'square';
}

declare interface BlobRequestConfig extends Omit<RequestConfig, 'responseType'> {
    responseType: 'blob';
}

export declare type CallAIArgument = API.SimpleChatMessage[] | CallAIOptions;

/** Options for a programmatic chat turn. */
export declare interface CallAIOptions {
    /**
     * Context messages persisted when a session is created.
     * Use role `'prompt'` for page/context instructions: they reach the model as
     * leading user context but stay hidden from the chat history UI.
     * Role `'system'` is downgraded to `'prompt'` by the backend — session
     * messages never feed the model's system prompt. For prompts that must
     * apply to every request, use `registerPageAI({ ephemeralSystemPrompts })`.
     * Ignored when the message is appended to an existing session.
     */
    messages?: API.SimpleChatMessage[];
    /**
     * Skill domains sent with this message. Also replaces the selected domains
     * in the chat UI so later turns in the session keep them.
     */
    domains?: string[];
    /**
     * Create a new session before sending. Defaults to true.
     * When false, the message is sent to the active session. A session is still
     * created when none is active.
     */
    newSession?: boolean;
    /**
     * Store a newly created session as anonymous. Defaults to true, so the
     * session stays out of the conversation list.
     * Set false to create a normal session that appears in history.
     * Ignored when the message is appended to an existing session.
     */
    anonymous?: boolean;
}

export declare interface callToolParams {
    /** Toolset ID */
    id: string;
}

export declare interface CallToolRequest {
    name: string;
    parameters: string;
}

export declare interface CallToolResponse {
    result: string;
}

export declare interface cancelTaskParams {
    /** Task ID (UUID) */
    id: string;
}

export declare interface ChangePasswordRequest {
    new_password: string;
    old_password: string;
}

export declare interface Chart {
    color: string;
    datasets: Dataset[];
    icon: string;
    labels: string[];
    title: string;
    value: number;
    width: number;
}

export declare interface ChatPart {
    file_id?: string;
    id?: string;
    mime?: string;
    name?: string;
    /** skill or domain */
    skill_type?: string;
    text?: string;
    type: string;
}

declare type ChatPart_2 = {
    type: 'text';
    text: string;
} | {
    type: 'image';
    file_id: string;
    mime: string;
    name: string;
} | {
    type: 'audio';
    file_id: string;
    mime: string;
    name: string;
} | {
    type: 'file';
    file_id: string;
    mime: string;
    name: string;
} | {
    type: 'skill';
    skill_type: 'skill' | 'domain';
    id: string;
    name: string;
};

export declare interface ChatStreamEvent {
    client_tool_calls: ClientToolPendingCall[];
    content: string;
    event_type: EventType;
    hitl_cards: HITLCard[];
    message_id: string;
    role: AIChatMessageRole;
    tool_calls: ToolCall[];
    usage: TokenUsage;
}

declare interface ChatStreamMessage extends Pick<API.ChatStreamEvent, 'content' | 'role'> {
    parts?: ChatPart_2[];
    error?: string;
    pendingClientToolCalls?: ClientToolPendingCall_2[];
    hitlCards?: API.HITLCard[];
    /** Server tool calls shown under the bubble when the system setting is on. */
    toolCalls?: DisplayToolCall[];
    messageId?: string;
    status?: MessageStatus;
}

export declare interface CheckPasswordComplexityRequest {
    password: string;
}

export declare interface CheckPasswordComplexityResponse {
    is_valid: boolean;
}

/** Shared replaceable HTTP client used by api helpers and `request()`. */
export declare const client: HttpClient;

export declare interface ClientToolDefinition {
    description: string;
    name: string;
    parameters: any;
}

export declare type ClientToolHandler = (argsJson: string) => Promise<string> | string;

export declare interface ClientToolPendingCall {
    arguments: string;
    id: string;
    name: string;
}

declare interface ClientToolPendingCall_2 {
    id: string;
    name: string;
    arguments: string;
    /** Set on calls rebuilt from GET. Resume may run them; opening the session must not. */
    hitlFromHistory?: boolean;
}

export declare interface ClientToolResult {
    content: string;
    tool_call_id: string;
}

export declare interface CloneSkillRequest {
    category: string;
    description: string;
    domain: string;
    name: string;
    source_id: string;
}

export declare type Condition = true;

export declare interface ConfirmCurrentUserEmailRequest {
    code?: string;
    email: string;
    token?: string;
}

export declare interface consentRequest {
    approve: boolean;
    organization_id: string;
    request_id: string;
    tools: MCPOAuthAllowedTool[];
}

export declare interface consentResponse {
    redirect_to: string;
}

export declare interface consentToolSetView {
    id: string;
    name: string;
    tools: consentToolView[];
}

export declare interface consentToolsResponse {
    toolsets: consentToolSetView[];
}

export declare interface consentToolView {
    description: string;
    name: string;
}

declare interface ContentInfo extends Info {
    role: 'user' | 'assistant';
}

export declare interface CreateAIModelRequest {
    /** Insert a prompt-cache breakpoint after the system prompt. Ignored when the model does not support it. Omitted means true. */
    auto_cache_breakpoint?: boolean;
    config: Record<string, any>;
    description?: string;
    is_default?: boolean;
    max_chat_iterations?: number;
    max_chat_tokens?: number;
    name: string;
    provider: AIModelProvider;
    system_prompt?: string;
}

export declare interface CreateChatSessionRequest {
    anonymous: boolean;
    /** Initial session messages. Use role "prompt" for page/context instructions
     that should reach the model but stay hidden from the chat history UI;
     role "system" is downgraded to "prompt" on persistence (session history
     never feeds the agent system prompt). */
    messages: SimpleChatMessage[];
    model_id: string;
    title: string;
}

export declare interface CreateOrganizationRequest {
    description?: string;
    name: string;
    slug?: string;
    status: string;
}

export declare interface CreateRoleRequest {
    ai_tool_permissions: RoleAIToolPermissionRequest[];
    description: string;
    name: string;
    organization_id: string;
    permissions: string[];
    policy_document: PolicyDocument;
}

export declare interface createServiceAccountAccessKeyParams {
    /** Service account ID */
    id: string;
}

export declare interface CreateServiceAccountAccessKeyRequest {
    description: string;
    expires_at: string;
    name: string;
}

export declare interface CreateServiceAccountAccessKeyResponse {
    access_key_id: string;
    created_at: string;
    description: string;
    expires_at: string;
    id: string;
    last_used: string;
    name: string;
    secret_access_key: string;
    service_account_id: string;
    status: string;
    updated_at: string;
}

export declare interface CreateServiceAccountRequest {
    description: string;
    name: string;
    organization_id?: string;
}

export declare interface createSkillDirParams {
    /** Skill ID */
    id: string;
}

export declare interface CreateSkillDirRequest {
    path: string;
}

export declare interface CreateSkillRequest {
    category: string;
    /** optional initial SKILL.md content */
    content: string;
    description: string;
    domain: string;
    name: string;
}

export declare interface CreateToolSetRequest {
    config?: Record<string, any>;
    description?: string;
    name: string;
    type: ToolSetType;
}

export declare interface CreateUserExportTaskRequest {
    keywords?: string;
    status?: string;
}

export declare interface CreateUserRequest {
    avatar?: string;
    email: string;
    full_name: string;
    mfa_enforced: boolean;
    password?: string;
    phone?: string;
    role_ids: string[];
    username: string;
}

export declare interface Dataset {
    color: string;
    data: number[];
    label: string;
}

export declare type Definitions = true;

export declare interface deleteAIModelParams {
    /** AI model ID */
    id: string;
}

export declare interface deleteChatSessionParams {
    /** Chat session ID */
    sessionId: string;
}

export declare interface deleteOrganizationParams {
    /** Organization ID */
    id: string;
}

export declare interface deleteRateLimitRuleParams {
    /** Rule ID */
    id: string;
}

export declare interface deleteRoleParams {
    /** Role ID */
    id: string;
}

export declare interface deleteServiceAccountAccessKeyParams {
    /** Service account ID */
    id: string;
    /** Access key ID */
    keyId: string;
}

export declare interface deleteServiceAccountParams {
    /** Service account ID */
    id: string;
}

export declare interface deleteSkillParams {
    /** Skill ID */
    id: string;
}

export declare interface deleteSkillPathParams {
    /** Skill ID */
    id: string;
    /** File or directory path */
    path: string;
}

export declare interface deleteTaskParams {
    /** Task ID (UUID) */
    id: string;
}

export declare interface deleteToolSetParams {
    /** Toolset ID */
    id: string;
}

export declare interface deleteUserParams {
    /** User ID */
    id: string;
}

export declare interface DisableMFARequest {
    /** EmailCode is the one-time verification code received by email. */
    email_code: string;
    /** EmailToken is the token returned by the send-code endpoint, which must
     accompany the email code. */
    email_token: string;
    /** MFACode is a TOTP code (only valid for TOTP MFA users). */
    mfa_code: string;
    /** Password is the user's login password (local or LDAP). */
    password: string;
}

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
declare interface DisplayToolCall {
    id: string;
    name: string;
    arguments: string;
    status: 'pending' | 'running' | 'completed' | 'failed';
    title?: string;
}

export declare interface downloadAITraceEventsParams {
    /** Trace ID */
    trace_id: string;
}

export declare interface downloadFileParams {
    /** File key */
    fileKey: string;
}

export declare type Duration = -9223372036854776000 | 9223372036854776000 | 1 | 1000 | 1000000 | 1000000000 | 60000000000 | 3600000000000;

export declare const DynamicIcon: ({ iconName }: DynamicIconProps) => JSX_2.Element | null;

export declare interface DynamicIconProps {
    iconName: string;
}

export declare interface EnableMFARequest {
    mfa_type: string;
}

export declare interface EnableMFAResponse {
    qr_code: string;
    secret: string;
    token: string;
}

declare interface Error_2 {
    code: string;
    message: string;
    provider: string;
}
export { Error_2 as Error }

export declare interface ErrorResponse {
    code: string;
    err: any;
    message: string;
    trace_id: string;
}

export declare type EventType = "content" | "tool_call" | "error" | "client_tool_pending" | "hitl_pending";

export declare function EZApp(props: EZAppProps): JSX_2.Element;

export declare interface EZAppProps {
    basePath?: string;
    transformRouter?: (routes: IRoute[]) => IRoute[];
    transformSettingTabs?: (items: TabsProps['items']) => TabsProps['items'];
    transformLangConfig?: (langs: LanguageConfig[]) => LanguageConfig[];
    extraPrivateRoutes?: IRoute[];
    extraPublicRoutes?: IRoute[];
    menuStyle?: 'dark' | 'light';
    transformHeaderItems?: (items: React.ReactNode[]) => React.ReactNode[];
    layout?: AppLayoutProps['layout'];
    layoutPreset?: LayoutPreset;
    aiChatProps?: AIChatProps;
    /** Theme-aware global CSS. Keep the function referentially stable. */
    style?: GlobalStyleFn;
    /** Extra antd-style ThemeProvider props. `children` is reserved by the app shell. */
    themeProviderProps?: Omit<ThemeProviderProps<Record<string, unknown>>, 'children'>;
    /**
     * Extra antd ConfigProvider props. `children` is reserved by the app shell.
     * `locale` follows the active i18n language.
     */
    configProviderProps?: Omit<ConfigProviderProps, 'children' | 'locale'>;
}

export declare function fetchSSE(url: string, config?: SSEConfig): Promise<ReadableStream<Uint8Array<ArrayBuffer>>>;

declare interface File_2 {
    access: AccessType;
    created_at: string;
    id: string;
    name: string;
    size: number;
    type: FileType;
    updated_at: string;
}
export { File_2 as File }

export declare type FileType = "image" | "export" | "chat";

export declare const Forbidden: default_2.FC;

export declare interface FunctionCall {
    /** call function with arguments in JSON format */
    arguments: string;
    name: string;
}

export declare interface FunctionDefinition {
    description: string;
    name: string;
    parameters: any;
    strict: boolean;
}

export declare interface generateChatSessionTitleParams {
    /** Chat session ID */
    sessionId: string;
}

export declare interface GenerateChatSessionTitleRequest {
    /** Optional: if provided, use this title; otherwise generate automatically */
    title: string;
}

export declare interface getAIModelParams {
    /** AI model ID */
    id: string;
}

export declare interface getAITraceEventsParams {
    /** Trace ID */
    trace_id: string;
}

export declare interface getAuditLogsParams {
    /** Current page number */
    current?: number;
    /** Number of items per page */
    page_size?: number;
}

export declare interface getChatSessionParams {
    /** Chat session ID */
    sessionId: string;
}

export declare interface getCurrentUserLogsParams {
    /** Current page number */
    current?: number;
    /** Number of items per page */
    page_size?: number;
}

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
export declare const getIconByName: (name: string) => ComponentType<    {}>;

export declare interface getLdapUsersParams {
    /** Skip existing users */
    skip_existing?: boolean;
}

export declare interface getLoginUrlParams {
    /** Provider */
    provider: string;
}

export declare interface getMCPOAuthAuthorizationRequestParams {
    /** Authorization request ID */
    request_id: string;
}

export declare interface getMCPOAuthConsentToolsParams {
    /** Authorization request ID */
    request_id: string;
    /** Organization ID */
    organization_id?: string;
}

export declare interface getOrganizationParams {
    /** Organization ID */
    id: string;
}

export declare interface getRateLimitEffectiveParams {
    /** anonymous, user, or service_account */
    subject_type?: string;
    /** Subject resource id or IP */
    subject_id?: string;
    /** HTTP method */
    method?: string;
    /** Gin full path */
    path?: string;
}

export declare interface getRateLimitRuleParams {
    /** Rule ID */
    id: string;
}

export declare interface getRoleParams {
    /** Role ID */
    id: string;
}

export declare interface getRolePolicyParams {
    /** Role ID */
    id: string;
}

export declare interface getServiceAccountAccessKeysParams {
    /** Service account ID */
    id: string;
}

export declare interface getServiceAccountByIdParams {
    /** Service account ID */
    id: string;
}

export declare interface getServiceAccountPolicyParams {
    /** Service account ID */
    id: string;
}

export declare interface getServiceAccountRateLimitParams {
    /** Service account ID */
    id: string;
}

export declare interface getServiceAccountRolesParams {
    /** Service account ID */
    id: string;
}

export declare interface getServiceAccountsParams {
    /** Current page number */
    current?: number;
    /** Number of items per page */
    page_size?: number;
    /** Search keyword */
    search?: string;
    /** Filter by organization ID (empty for global service accounts) */
    organization_id?: string;
}

export declare interface getSkillFileParams {
    /** Skill ID */
    id: string;
    /** File path (e.g. SKILL.md or docs/readme.md) */
    path: string;
}

export declare interface getSkillParams {
    /** Skill ID */
    id: string;
}

export declare interface getTaskLogsParams {
    /** Task ID (UUID) */
    id: string;
}

export declare interface getTaskParams {
    /** Task ID (UUID) */
    id: string;
}

export declare interface getTaskScheduleHistoryParams {
    /** Schedule ID */
    id: string;
    /** Page number */
    current?: number;
    /** Page size */
    page_size?: number;
}

export declare interface getToolSetParams {
    /** Toolset ID */
    id: string;
}

export declare interface getToolSetToolsParams {
    /** Toolset ID */
    id: string;
}

export declare interface getUserLogsParams {
    /** User ID */
    id: string;
    /** Current page number */
    current?: number;
    /** Number of items per page */
    page_size?: number;
}

export declare interface getUserOrganizationsParams {
    /** User ID */
    user_id: string;
}

export declare interface getUserParams {
    /** User ID */
    id: string;
}

export declare interface getUserRateLimitParams {
    /** User ID */
    id: string;
}

export declare interface getUserSessionsParams {
    /** Current page number */
    current?: number;
    /** Number of items per page */
    page_size?: number;
}

/** Options for an app-wide AI registration (see `registerGlobalAI`). */
export declare interface GlobalAIOptions {
    /** Prompts merged into every chat request, ahead of page-level prompts. */
    ephemeralSystemPrompts?: string[];
    /** Client tools available on every page. Names must start with "ui_". */
    tools?: RegisteredClientTool[];
}

/**
 * Argument accepted by `registerGlobalAI`.
 *
 * - An object appends its prompts and tools to what earlier global
 *   registrations provided.
 * - A function receives the options accumulated by all earlier global
 *   registrations and returns the next accumulated options. Use it to
 *   append, rewrite, or drop earlier prompts/tools (spread `ori` to keep
 *   them). The function must be pure: it is re-run whenever the set of
 *   global registrations changes.
 */
export declare type GlobalAIOptionsInput = GlobalAIOptions | ((ori: GlobalAIOptions) => GlobalAIOptions);

export declare interface globalSearchParams {
    /** Search query */
    q: string;
    /** Max hits */
    limit?: number;
    /** UI language */
    lang?: string;
}

export declare type GlobalStyleFn = (scope: {
    theme: Theme;
}) => CSSObject;

export declare const HeaderDropdown: default_2.FC<HeaderDropdownProps>;

export declare type HeaderDropdownProps = {
    overlayClassName?: string;
    hidden?: boolean;
    overlay?: DropDownProps['popupRender'];
    placement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topCenter' | 'topRight' | 'bottomCenter';
} & Omit<DropDownProps, 'overlay' | 'dropdownRender'>;

export declare interface HealthResult {
    message: string;
    reason: string;
    status: string;
}

export declare interface Hit {
    group: string;
    icon: string;
    id: string;
    provider: string;
    score: number;
    subtitle: string;
    tags: string[];
    title: string;
    type: string;
    url: string;
}

export declare interface HITLCard {
    arguments: string;
    description: string;
    kind: HITLCardKind;
    options: HITLOption[];
    selected_option_id: string;
    status: HITLCardStatus;
    title: string;
    tool_call_id: string;
    tool_name: string;
}

export declare type HITLCardKind = "approval" | "choice";

export declare type HITLCardStatus = "pending" | "decided" | "abandoned";

export declare interface HITLDecision {
    option_id: string;
    tool_call_id: string;
}

export declare interface HITLOption {
    description: string;
    id: string;
    label: string;
    primary: boolean;
}

/**
 * Replaceable HTTP client wrapper around AxiosInstance.
 * Method calls always delegate to the current underlying instance.
 */
export declare class HttpClient {
    private _instance;
    constructor(instance?: AxiosInstance, options?: SetInstanceOptions);
    /** Current underlying Axios instance. */
    get instance(): AxiosInstance;
    /** Axios defaults of the current instance (live binding). */
    get defaults(): AxiosInstance['defaults'];
    /** Axios interceptors of the current instance (live binding). */
    get interceptors(): AxiosInstance['interceptors'];
    /**
     * Replace the underlying AxiosInstance.
     * Existing imports of `client` keep working because methods always delegate to `_instance`.
     */
    setInstance(instance: AxiosInstance, options?: SetInstanceOptions): void;
    request: AxiosInstance['request'];
    get: AxiosInstance['get'];
    delete: AxiosInstance['delete'];
    head: AxiosInstance['head'];
    options: AxiosInstance['options'];
    post: AxiosInstance['post'];
    put: AxiosInstance['put'];
    patch: AxiosInstance['patch'];
    postForm: AxiosInstance['postForm'];
    putForm: AxiosInstance['putForm'];
    patchForm: AxiosInstance['patchForm'];
}

export { i18n }

export declare type I18nNamespace = string | readonly string[];

declare type I18nResource = Record<string, unknown>;

export declare type I18nResourceBundleOptions = {
    silent?: boolean;
    skipCopy?: boolean;
};

/**
 * One literal `import()` of a language file, or of a module whose default export
 * maps several namespaces (`{ common, inbox }`).
 */
export declare type I18nResourceLoader = () => Promise<I18nResource | {
    default: I18nResource;
}>;

export declare type ID = "";

export declare interface ImportLDAPUsersRequest {
    user_dn?: string[];
}

export declare interface InboxMessage {
    created_at: string;
    id: string;
    payload: Record<string, any>;
    read_at: string;
    type: InboxMessageType;
    updated_at: string;
    user_id: string;
}

export declare type InboxMessageType = "password_expiry" | "login_failure_lock" | "mfa_disabled";

export declare interface InboxStreamEvent {
    event_type: string;
    message: InboxMessage;
    unread_count: number;
}

export declare interface InboxUnreadCount {
    unread_count: number;
}

export declare type IRoute = IRouteItem | IRouteGroup;

export declare interface IRouteGroup {
    path?: string;
    element?: default_2.ReactNode;
    children: IRoute[];
    name?: string;
    icon?: default_2.ReactNode;
    is_private?: boolean;
    index?: false;
    permissions?: string[];
    hideInMenu?: boolean;
}

export declare interface IRouteItem {
    path?: string;
    element: default_2.ReactNode;
    name?: string;
    icon?: default_2.ReactNode;
    is_private?: boolean;
    index: boolean;
    permissions?: string[];
    hideInMenu?: boolean;
}

export declare function JsonSchemaConfigForm(props: JsonSchemaConfigFormProps): JSX_2.Element;

export declare function JsonSchemaConfigFormItem(props: JsonSchemaConfigFormItemProps): JSX_2.Element;

export declare interface JsonSchemaConfigFormItemProps extends FormItemProps {
    schema: RJSFSchema;
    uiSchema?: Record<string, unknown>;
    secretEditMode?: boolean;
    recordId?: string;
    t?: TFunction;
}

export declare interface JsonSchemaConfigFormProps {
    /** JSON Schema for the config object (type: object with properties) */
    schema: RJSFSchema;
    /** Current config values */
    value?: Record<string, unknown>;
    /** Called when config changes */
    onChange?: (config: Record<string, unknown>) => void;
    /** Optional UI schema for layout hints */
    uiSchema?: Record<string, unknown>;
    disabled?: boolean;
    /** When true, password fields use Change UX and are omitted until replaced. */
    secretEditMode?: boolean;
    /** Saved record id. Remote option requests reuse its stored secrets when password fields are omitted. */
    recordId?: string;
    formRef?: default_2.Ref<JsonSchemaConfigFormRef>;
    t?: TFunction;
}

declare interface JsonSchemaConfigFormRef {
    validate: (value: Record<string, unknown>) => Promise<void>;
}

export declare const LabelCreater: React.FC<LabelCreaterProps>;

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
export declare interface LabelCreaterProps {
    onChange: (name: string, value: string) => void;
}

declare interface LanguageConfig {
    lang: string;
    label: string;
    icon: string;
}

export declare const LanguageSwitch: default_2.FC<LanguageSwitchProps>;

export declare interface LanguageSwitchProps {
    transformLangConfig?: (langs: LanguageConfig[]) => LanguageConfig[];
    className?: string;
}

declare const LAYOUT_PRESETS: readonly ["classic", "workspace", "topnav", "mix"];

export declare interface LayoutContext {
    siteIconUrl: string | null;
    menuItems: ItemType[];
    headerItems: default_2.ReactNode[];
    breadcrumbs: ItemType_2[];
    content: default_2.ReactNode;
    collapsed: boolean;
    setCollapsed: (collapsed: boolean) => void;
    siteName: string;
    preset: LayoutPreset;
    organizationSwitcher: default_2.ReactNode | null;
    userMenu: default_2.ReactNode;
    languageSwitch: default_2.ReactNode;
    themeSwitch: default_2.ReactNode;
    inbox: default_2.ReactNode;
    tasks: default_2.ReactNode;
    siteNavigation: default_2.ReactNode | null;
    menuRoutes: VisibleMenuRoute[];
    search: default_2.ReactNode;
}

export declare interface LayoutLogoContext {
    collapsed: boolean;
    siteIconUrl: string | null;
    siteName: string;
    theme: 'dark' | 'light';
    layout: LayoutPreset;
    logo: default_2.ReactNode;
}

export declare type LayoutPreset = typeof LAYOUT_PRESETS[number];

export declare type LayoutRender = (ctx: LayoutContext) => default_2.ReactNode;

export declare interface LDAPSettings {
    base_dn: string;
    bind_dn: string;
    bind_password: string;
    ca_cert: string;
    client_cert: string;
    client_key: string;
    default_role: string;
    display_name_attr: string;
    email_attr: string;
    enabled: boolean;
    insecure: boolean;
    server_url: string;
    start_tls: boolean;
    timeout: number;
    user_attr: string;
    user_filter: string;
}

export declare interface LDAPTestMessage {
    message: string;
    success: boolean;
}

export declare interface LDAPTestRequest {
    base_dn: string;
    bind_dn: string;
    bind_password: string;
    ca_cert: string;
    client_cert: string;
    client_key: string;
    default_role: string;
    display_name_attr: string;
    email_attr: string;
    enabled: boolean;
    insecure: boolean;
    password: string;
    server_url: string;
    start_tls: boolean;
    timeout: Duration;
    user_attr: string;
    user_filter: string;
    username: string;
}

export declare interface LDAPTestResponse {
    message: LDAPTestMessage[];
    success: boolean;
    user: User;
}

export declare interface listAIModelsParams {
    /** Current page number */
    current?: number;
    /** Page size */
    page_size?: number;
    /** Search keyword */
    search?: string;
}

export declare interface listChatSessionsParams {
    /** Current page number */
    current?: number;
    /** Page size */
    page_size?: number;
}

export declare interface listFilesParams {
    /** Current page */
    current?: number;
    /** Page size */
    page_size?: number;
    /** Search */
    search?: string;
    /** File type */
    file_type?: string;
    /** Access Type */
    access?: string;
}

export declare interface listInboxMessagesParams {
    /** Current page number */
    current?: number;
    /** Number of items per page */
    page_size?: number;
    /** If true, only unread messages */
    unread?: boolean;
}

export declare interface listOrganizationsParams {
    /** Current page */
    current?: number;
    /** Page size */
    page_size?: number;
    /** Search */
    search?: string;
}

export declare interface listOrganizationUsersParams {
    /** Organization ID */
    id: string;
    /** Current page */
    current?: number;
    /** Page size */
    page_size?: number;
    /** Search */
    search?: string;
}

export declare interface listRateLimitRulesParams {
    /** Current page number */
    current?: number;
    /** Number of rows per page */
    page_size?: number;
    /** Keyword for searching */
    search?: string;
    /** Subject type filter */
    subject_type?: string;
    /** Subject id filter */
    subject_id?: string;
}

declare type ListResult = {
    data: unknown;
    current: number;
    total: number;
    page_size: number;
};

export declare interface listRolesParams {
    /** Current page */
    current?: number;
    /** Page size */
    page_size?: number;
    /** Search */
    search?: string;
    /** Filter by organization ID (empty for global roles) */
    organization_id?: string;
}

export declare interface listSkillAIToolBindingsParams {
    /** Skill ID */
    id: string;
    /** Page number */
    current?: number;
    /** Page size */
    page_size?: number;
    /** Search keyword */
    search?: string;
}

export declare interface listSkillFilesTreeParams {
    /** Skill ID */
    id: string;
}

export declare interface listSkillsParams {
    /** Page number */
    current?: number;
    /** Page size */
    page_size?: number;
    /** Search keyword */
    search?: string;
    /** Filter by category */
    category?: string;
    /** Filter by domain */
    domain?: string;
    /** Filter by built-in flag (true = preset only, false = user skills only; omit for all) */
    is_preset?: boolean;
}

export declare interface listTasksParams {
    /** Current page number */
    current?: number;
    /** Number of items per page */
    page_size?: number;
    /** Search keyword */
    search?: string;
    /** Filter by task type */
    type?: string;
}

export declare interface listToolSetsParams {
    /** Current page number */
    current?: number;
    /** Page size */
    page_size?: number;
    /** Toolset type */
    type?: string;
    /** Search keyword */
    search?: string;
    /** Include tool definitions in response */
    include_tools?: boolean;
    /** Filter by built-in flag (true = preset only, false = user toolsets only; omit for all) */
    is_preset?: boolean;
}

export declare interface listUsersParams {
    /** Current page number */
    current?: number;
    /** Number of items per page */
    page_size?: number;
    /** Keywords for searching */
    keywords?: string;
    /** Status of the user */
    status?: string;
}

export declare const Loading: default_2.FC<LoadingProps>;

declare interface LoadingProps {
    style?: default_2.CSSProperties;
    size?: SpinSize;
}

export declare interface LoginRequest {
    mfa_code: string;
    mfa_token: string;
    password: string;
    username: string;
}

export declare interface LoginResponse {
    expires_at: string;
    mfa_token: string;
    mfa_type: string;
    needs_mfa: boolean;
    password_expired: boolean;
    token: string;
    user: User;
}

export declare interface LogStorageBackendOption {
    /** Backend name (e.g. "database") */
    id: string;
    /** Display name for UI */
    name: string;
}

export declare const MarkdownCode: LazyExoticComponent<FC<ComponentProps>>;

export declare const MarkdownViewer: LazyExoticComponent<FC<MarkdownViewerProps>>;

export declare interface MarkdownViewerProps {
    content: string;
    className?: string;
    style?: default_2.CSSProperties;
    components?: default_2.ComponentProps<typeof XMarkdown>['components'];
    paragraphTag?: keyof JSX.IntrinsicElements;
    rootClassName?: string;
}

export declare interface markInboxMessageReadParams {
    /** Message ID (UUID) */
    id: string;
}

export declare interface MCPOAuthAllowedTool {
    tool_name: string;
    toolset_id: string;
}

export declare interface MenuConfig {
    hide: boolean;
    icon: string;
    name: string;
    path: string;
}

export declare interface MessageData {
    message: string;
}

export declare interface moveSkillPathParams {
    /** Skill ID */
    id: string;
}

export declare interface MoveSkillPathRequest {
    from_path: string;
    to_path: string;
}

export declare interface Navigation {
    name: string;
    path: string;
}

export declare const NotFound: default_2.FC;

export declare interface OAuthCallbackRequest {
    code: string;
    provider: string;
    state: string;
}

export declare interface OAuthLoginURLResponse {
    state: string;
    url: string;
}

export declare interface OAuthProvider {
    display_name: string;
    icon_url: string;
    name: string;
}

export declare type OAuthProviderType = "github" | "google" | "dingtalk" | "wechat" | "custom" | "autoDiscover";

export declare interface OAuthSettings {
    auth_endpoint: string;
    auto_create_user: boolean;
    avatar_field: string;
    client_id: string;
    client_secret: string;
    default_role: string;
    /** Provider display name */
    display_name: string;
    email_field: string;
    enabled: boolean;
    full_name_field: string;
    /** Provider icon URL */
    icon_url: string;
    issuer: string;
    jwks_uri: string;
    mfa_enabled: boolean;
    provider: OAuthProviderType;
    redirect_uri: string;
    role_field: string;
    /** Role mapping mode */
    role_mapping_mode: RoleMappingMode;
    scope: string;
    token_endpoint: string;
    userinfo_endpoint: string;
    username_field: string;
    wellknown_endpoint: string;
}

export declare type OrderedMapStringGithubComInvopopJsonschemaSchema = true;

export declare interface Organization {
    created_at: string;
    description: string;
    id: string;
    name: string;
    /** optional unique friendly identifier */
    slug?: string;
    /** active, disabled */
    status: string;
    updated_at: string;
}

export declare const OrganizationSwitcher: default_2.FC<OrganizationSwitcherProps>;

declare type OrganizationSwitcherProps = {
    className?: string;
    align?: DropDownProps['align'];
    getPopupContainer?: DropDownProps['getPopupContainer'];
};

export declare interface OrganizationUser {
    avatar: string;
    created_at: string;
    disable_change_password: boolean;
    email: string;
    email_change_requires_verification?: boolean;
    full_name: string;
    id: string;
    last_login: string;
    ldap_dn: string;
    mfa_enabled: boolean;
    mfa_enforced: boolean;
    mfa_type: string;
    oauth_id: string;
    oauth_provider: string;
    organization_roles: Role[];
    organizations: Organization[];
    password_changed_at: string;
    phone: string;
    roles: Role[];
    source: UserSource;
    status: string;
    updated_at: string;
    username: string;
}

export declare interface PageAIOptions {
    ephemeralSystemPrompts?: string[];
    tools?: RegisteredClientTool[];
    /** Register a getter for the current page data.  When provided, a built-in
     *  `ui_get_page_data` client tool is automatically created so the AI model
     *  can retrieve the page data on demand. */
    pageData?: string | Record<string, unknown> | PageDataGetter;
    /** Human-readable description of what `pageData` returns – becomes the
     *  tool's `description` field visible to the model. */
    pageDataDescription?: string;
}

/** Getter that returns the current page data snapshot (called lazily by the built-in tool). */
export declare type PageDataGetter = () => unknown;

export declare interface PaginationResponseModelAIChatSession {
    code: string;
    current: number;
    data: AIChatSession[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare interface PaginationResponseModelAIModel {
    code: string;
    current: number;
    data: AIModel[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare interface PaginationResponseModelAuditLog {
    code: string;
    current: number;
    data: AuditLog[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare interface PaginationResponseModelFile {
    code: string;
    current: number;
    data: File_2[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare interface PaginationResponseModelInboxMessage {
    code: string;
    current: number;
    data: InboxMessage[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare interface PaginationResponseModelOrganization {
    code: string;
    current: number;
    data: Organization[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare interface PaginationResponseModelRateLimitRule {
    code: string;
    current: number;
    data: RateLimitRule[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare interface PaginationResponseModelRole {
    code: string;
    current: number;
    data: Role[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare interface PaginationResponseModelServiceAccount {
    code: string;
    current: number;
    data: ServiceAccount[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare interface PaginationResponseModelSkill {
    code: string;
    current: number;
    data: Skill[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare interface PaginationResponseModelSkillAIToolBinding {
    code: string;
    current: number;
    data: SkillAIToolBinding[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare interface PaginationResponseModelTask {
    code: string;
    current: number;
    data: Task[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare interface PaginationResponseModelToolSet {
    code: string;
    current: number;
    data: ToolSet[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare interface PaginationResponseModelUser {
    code: string;
    current: number;
    data: User[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare interface PaginationResponseServiceOrganizationUser {
    code: string;
    current: number;
    data: OrganizationUser[];
    page_size: number;
    total: number;
    trace_id: string;
}

export declare type PasswordComplexity = "low" | "medium" | "high" | "very_high";

export declare interface Permission {
    code: string;
    created_at: string;
    description: string;
    id: string;
    name: string;
    /** OrgPermission indicates if this permission is organization-scoped */
    org_permission: boolean;
    updated_at: string;
}

export declare interface PermissionGroup {
    description: string;
    name: string;
    permissions: Permission[];
}

/**
 * Permission guard component - control the display of content based on user permissions
 *
 * @param permission single required permission code
 * @param permissions multiple required permission codes array
 * @param checkAll when providing multiple permissions, check all permissions (true) or any one permission (false, default)
 * @param fallback content to display when there is no permission
 * @param children content to display when there is permission
 */
export declare const PermissionGuard: default_2.FC<PermissionGuardProps>;

export declare interface PermissionGuardProps {
    permission?: string;
    permissions?: string[];
    checkAll?: boolean;
    fallback?: ReactNode;
    children: ReactNode;
}

export declare interface PolicyDocument {
    Statement: StatementEntry[];
}

export declare interface previewSkillParams {
    /** Skill ID */
    id: string;
}

/**
 * Private route component - protect routes that need authentication
 *
 * Usage example:
 * <PrivateRoute element={<ProtectedComponent />} />
 *
 * With permission control:
 * <PrivateRoute element={<UserListComponent />} requiredPermission="user:view" />
 */
export declare const PrivateRoute: default_2.FC<PrivateRouteProps>;

export declare interface PrivateRouteProps {
    element: default_2.ReactElement;
    requiredPermission?: string;
    requiredPermissions?: string[];
}

export declare interface putSkillFileParams {
    /** Skill ID */
    id: string;
    /** File path */
    path: string;
}

export declare interface RateLimitBucket {
    burst: number;
    enabled: boolean;
    period: string;
    quota: number;
    quota_period: string;
    rate: number;
    source: string;
}

export declare interface RateLimitEffective {
    method: string;
    path: string;
    route: RateLimitBucket;
    shared: RateLimitBucket;
    subject_id: string;
    subject_type: string;
}

export declare interface RateLimitOverride {
    burst: number;
    clear: boolean;
    enabled: boolean;
    inherited: boolean;
    period: string;
    quota: number;
    quota_period: string;
    rate: number;
}

export declare interface RateLimitResetRequest {
    rule_id: string;
    scope: string;
    subject_id: string;
    subject_type: RateLimitSubjectType;
}

export declare interface RateLimitResetResult {
    deleted: number;
}

export declare interface RateLimitRule {
    burst: number;
    created_at: string;
    enabled: boolean;
    id: string;
    method: string;
    path: string;
    period: string;
    quota: number;
    quota_period: string;
    rate: number;
    source: RateLimitSource;
    subject_id: string;
    subject_type: RateLimitSubjectType;
    updated_at: string;
}

export declare interface RateLimitSettings {
    anonymous: RateLimitBucket;
    cluster: boolean;
    enabled: boolean;
    fail_open: boolean;
    memory_warn: boolean;
    service_account: RateLimitBucket;
    store: string;
    user: RateLimitBucket;
}

export declare type RateLimitSource = "builtin" | "yaml" | "code" | "db";

export declare type RateLimitSubjectType = "anonymous" | "user" | "service_account";

declare interface RawRequestConfig extends Omit<RequestConfig, 'rawResponse'> {
    rawResponse: true;
}

export declare interface RegisteredClientTool {
    /** Must start with "ui_" prefix */
    name: string;
    description: string;
    /** OpenAI-compatible function parameters JSON Schema */
    parameters: StrictRJSFSchema;
    handler: ClientToolHandler;
}

/**
 * Register a lazy translation bundle. Pass one namespace, or several that should
 * load together. A grouped loader's default export is keyed by namespace:
 *
 * registerI18nResource('en-US', 'settings', () => import('./en-US/settings'))
 * registerI18nResource('en-US', ['settings', 'audit'], () => import('./en-US/shell'))
 *
 * A second register for an already-registered language and namespace is an overlay:
 * after the primary loader succeeds, the overlay loader runs and is applied with
 * `addResourceBundle` using `deep` (default true), `overwrite` (default false),
 * and `options`. Use that to extend framework namespaces such as `common`.
 *
 * `addResource`, `addResources`, and `addResourceBundle` also extend a lazy bundle.
 * Calls made before that language and namespace have loaded are applied, in order,
 * after the loader succeeds. They do not skip the loader. A bundle passed through
 * `init({ resources })` is already in the store and still suppresses the loader.
 * A call made before a loader is registered is stored immediately and is not
 * replaced by a later loader.
 */
export declare function registerI18nResource(lng: string, ns: I18nNamespace, loader: I18nResourceLoader, deep?: boolean, overwrite?: boolean, options?: I18nResourceBundleOptions): void | Promise<void>;

export declare function registerSearchItem(item: SearchItem): void;

export declare interface removeUserFromOrganizationParams {
    /** Organization ID */
    id: string;
    /** User ID */
    user_id: string;
}

export declare interface replaceSkillAIToolBindingsParams {
    /** Skill ID */
    id: string;
}

export declare interface ReplaceSkillAIToolBindingsRequest {
    bindings: SkillAIToolBindingItem[];
}

export declare function request(url: string, config: ArrayBufferRequestConfig): Promise<AxiosResponse<ArrayBuffer>>;

export declare function request(url: string, config: BlobRequestConfig): Promise<AxiosResponse<Blob>>;

export declare function request(url: string, config: TextRequestConfig): Promise<AxiosResponse<string>>;

export declare function request(url: string, config: SSERequestConfig): Promise<ReadableStream<Uint8Array<ArrayBuffer>>>;

export declare function request<T = unknown>(url: string, config: RawRequestConfig): Promise<AxiosResponse<T>>;

export declare function request<T extends {
    data: unknown;
    current?: number;
    total?: number;
    page_size?: number;
}>(url: string, config?: RequestConfig): Promise<Result_2<T>>;

declare interface RequestConfig extends AxiosRequestConfig {
    requestType?: 'form';
}

export declare interface resendActivationEmailParams {
    /** User ID */
    id: string;
}

export declare interface resetServiceAccountRateLimitParams {
    /** Service account ID */
    id: string;
}

export declare interface resetUserPasswordParams {
    /** User ID */
    id: string;
}

export declare interface ResetUserPasswordRequest {
    password: string;
}

export declare interface ResetUserPasswordResponse {
    new_password: string;
}

export declare interface resetUserRateLimitParams {
    /** User ID */
    id: string;
}

export declare interface ResponseAiapiTraceStatusResponse {
    code: string;
    data: TraceStatusResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayAuthorizationapiOAuthProvider {
    code: string;
    data: OAuthProvider[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayModelAITraceEvent {
    code: string;
    data: AITraceEvent[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayModelFile {
    code: string;
    data: File_2[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayModelLogStorageBackendOption {
    code: string;
    data: LogStorageBackendOption[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayModelOrganization {
    code: string;
    data: Organization[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayModelPermissionGroup {
    code: string;
    data: PermissionGroup[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayModelServiceAccountAccessKey {
    code: string;
    data: ServiceAccountAccessKey[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayModelSettingFieldDefinition {
    code: string;
    data: SettingFieldDefinition[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayModelTask {
    code: string;
    data: Task[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayModelTaskLog {
    code: string;
    data: TaskLog[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayModelTaskSettingField {
    code: string;
    data: TaskSettingField[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayModelUser {
    code: string;
    data: User[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayServiceAIModelPurposeView {
    code: string;
    data: AIModelPurposeView[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayServiceAITypeDefinition {
    code: string;
    data: AITypeDefinition[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayServiceScheduledJobState {
    code: string;
    data: ScheduledJobState[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayServiceSessionInfo {
    code: string;
    data: SessionInfo[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayServiceSkillFilePreview {
    code: string;
    data: SkillFilePreview[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayServiceSkillTreeNode {
    code: string;
    data: SkillTreeNode[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayServiceToolSetTypeDefinition {
    code: string;
    data: ToolSetTypeDefinition[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArrayString {
    code: string;
    data: string[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArraySystemapiTool {
    code: string;
    data: Tool[];
    err: string;
    trace_id: string;
}

export declare interface ResponseArraySystemapiToolPreview {
    code: string;
    data: ToolPreview[];
    err: string;
    trace_id: string;
}

export declare interface ResponseAuthorizationapiCreateServiceAccountAccessKeyResponse {
    code: string;
    data: CreateServiceAccountAccessKeyResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseAuthorizationapiResetUserPasswordResponse {
    code: string;
    data: ResetUserPasswordResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseAuthorizationapiSendCurrentUserEmailCodeResponse {
    code: string;
    data: SendCurrentUserEmailCodeResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseAuthorizationapiSendDisableMFACodeResponse {
    code: string;
    data: SendDisableMFACodeResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseAuthorizationapiTokenResponse {
    code: string;
    data: TokenResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseInboxapiInboxUnreadCount {
    code: string;
    data: InboxUnreadCount;
    err: string;
    trace_id: string;
}

export declare interface ResponseMcpapiAuthorizationRequestView {
    code: string;
    data: authorizationRequestView;
    err: string;
    trace_id: string;
}

export declare interface ResponseMcpapiConsentResponse {
    code: string;
    data: consentResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseMcpapiConsentToolsResponse {
    code: string;
    data: consentToolsResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelAIChatSession {
    code: string;
    data: AIChatSession;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelAIModel {
    code: string;
    data: AIModel;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelFile {
    code: string;
    data: File_2;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelInboxMessage {
    code: string;
    data: InboxMessage;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelLDAPTestResponse {
    code: string;
    data: LDAPTestResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelOAuthSettings {
    code: string;
    data: OAuthSettings;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelOrganization {
    code: string;
    data: Organization;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelPolicyDocument {
    code: string;
    data: PolicyDocument;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelRateLimitEffective {
    code: string;
    data: RateLimitEffective;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelRateLimitOverride {
    code: string;
    data: RateLimitOverride;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelRateLimitResetResult {
    code: string;
    data: RateLimitResetResult;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelRateLimitRule {
    code: string;
    data: RateLimitRule;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelRateLimitSettings {
    code: string;
    data: RateLimitSettings;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelRole {
    code: string;
    data: Role;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelSecuritySettings {
    code: string;
    data: SecuritySettings;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelServiceAccount {
    code: string;
    data: ServiceAccount;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelServiceAccountAccessKey {
    code: string;
    data: ServiceAccountAccessKey;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelSkill {
    code: string;
    data: Skill;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelSMTPSettings {
    code: string;
    data: SMTPSettings;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelSystemSettings {
    code: string;
    data: SystemSettings;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelTask {
    code: string;
    data: Task;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelToolSet {
    code: string;
    data: ToolSet;
    err: string;
    trace_id: string;
}

export declare interface ResponseModelUser {
    code: string;
    data: User;
    err: string;
    trace_id: string;
}

export declare interface ResponseSearchResult {
    code: string;
    data: Result;
    err: string;
    trace_id: string;
}

export declare interface ResponseServiceAIModelPurposeView {
    code: string;
    data: AIModelPurposeView;
    err: string;
    trace_id: string;
}

export declare interface ResponseServiceCharts {
    code: string;
    data: Chart[][];
    err: string;
    trace_id: string;
}

export declare interface ResponseServiceEnableMFAResponse {
    code: string;
    data: EnableMFAResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseServiceHealthResult {
    code: string;
    data: HealthResult;
    err: string;
    trace_id: string;
}

export declare interface ResponseServiceLoginResponse {
    code: string;
    data: LoginResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseServiceOAuthLoginURLResponse {
    code: string;
    data: OAuthLoginURLResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseServiceSiteConfig {
    code: string;
    data: SiteConfig;
    err: string;
    trace_id: string;
}

export declare interface ResponseServiceSystemInfo {
    code: string;
    data: SystemInfo;
    err: string;
    trace_id: string;
}

export declare interface ResponseServiceTestOAuthCallbackResponse {
    code: string;
    data: TestOAuthCallbackResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseString {
    code: string;
    data: string;
    err: string;
    trace_id: string;
}

export declare interface ResponseSystemapiCallToolResponse {
    code: string;
    data: CallToolResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseSystemapiCheckPasswordComplexityResponse {
    code: string;
    data: CheckPasswordComplexityResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseSystemapiLDAPSettings {
    code: string;
    data: LDAPSettings;
    err: string;
    trace_id: string;
}

export declare interface ResponseSystemapiSMTPTestResponse {
    code: string;
    data: SMTPTestResponse;
    err: string;
    trace_id: string;
}

export declare interface ResponseUtilMessageData {
    code: string;
    data: MessageData;
    err: string;
    trace_id: string;
}

export declare interface restoreUserParams {
    /** User ID */
    id: string;
}

export declare interface Result {
    errors: Error_2[];
    hits: Hit[];
}

declare type Result_2<T extends {
    data: unknown;
}> = T extends ListResult ? T : T['data'];

export declare interface retryTaskParams {
    /** Task ID (UUID) */
    id: string;
}

export declare interface Role {
    /** AIToolPermissions stores the AI tool permissions assigned to the role. */
    ai_tool_permissions: RoleAIToolPermission[];
    created_at: string;
    description: string;
    id: string;
    name: string;
    organization: Organization;
    /** OrganizationID is the organization this role belongs to. If empty, the role is global.
     Role names must be unique within the same organization (or among global roles if OrganizationID is nil) */
    organization_id: string;
    permissions: Permission[];
    /** Permission configuration based on IAM-style policies, stored in JSON format */
    policy_document: PolicyDocument;
    /** RoleType: "system" = created by seed/default-role assignment, not user-manageable; "user" = user-created */
    role_type: string;
    updated_at: string;
}

export declare interface RoleAIToolPermission {
    created_at: string;
    id: string;
    organization_id: string;
    role_id: string;
    tool_name: string;
    toolset: ToolSet;
    toolset_id: string;
    updated_at: string;
}

export declare interface RoleAIToolPermissionRequest {
    tools: string[];
    toolset_id: string;
}

export declare type RoleMappingMode = "disabled" | "new_user_only" | "temporary" | "enforce" | "auto";

export declare interface ScheduledJobState {
    description: string;
    enabled: boolean;
    id: string;
    last_run: string;
    name: string;
    next_run: string;
    spec: string;
    task_type: string;
}

export declare interface Schema {
    /** section 8.2.2 */
    $anchor: string;
    /** section 8.3 */
    $comment: string;
    /** section 8.2.4 */
    $defs: Definitions;
    /** section 8.2.3.2 */
    $dynamicRef: string;
    /** section 8.2.1 */
    $id: ID;
    /** section 8.2.3.1 */
    $ref: string;
    /** RFC draft-bhutton-json-schema-00 */
    $schema: string;
    /** section 10.3.2.3 */
    additionalProperties: Schema;
    /** RFC draft-bhutton-json-schema-00 section 10.2.1 (Sub-schemas with logic) */
    allOf: Schema[];
    /** section 10.2.1.2 */
    anyOf: Schema[];
    /** section 6.1.3 */
    const: any;
    /** section 10.3.1.3 */
    contains: Schema;
    /** RFC draft-bhutton-json-schema-validation-00, section 8 */
    contentEncoding: string;
    /** section 8.4 */
    contentMediaType: string;
    /** section 8.5 */
    contentSchema: Schema;
    /** section 9.2 */
    default: any;
    /** section 6.5.4 */
    dependentRequired: Record<string, any>;
    /** section 10.2.2.4 */
    dependentSchemas: Record<string, any>;
    /** section 9.3 */
    deprecated: boolean;
    /** section 9.1 */
    description: string;
    /** section 10.2.2.3 */
    else: Schema;
    /** section 6.1.2 */
    enum: any[];
    /** section 9.5 */
    examples: any[];
    /** section 6.2.3 */
    exclusiveMaximum: number;
    /** section 6.2.5 */
    exclusiveMinimum: number;
    /** RFC draft-bhutton-json-schema-validation-00, section 7 */
    format: string;
    /** RFC draft-bhutton-json-schema-00 section 10.2.2 (Apply sub-schemas conditionally) */
    if: Schema;
    /** section 10.3.1.2  (replaces additionalItems) */
    items: Schema;
    /** section 6.4.4 */
    maxContains: number;
    /** section 6.4.1 */
    maxItems: number;
    /** section 6.3.1 */
    maxLength: number;
    /** section 6.5.1 */
    maxProperties: number;
    /** section 6.2.2 */
    maximum: number;
    /** section 6.4.5 */
    minContains: number;
    /** section 6.4.2 */
    minItems: number;
    /** section 6.3.2 */
    minLength: number;
    /** section 6.5.2 */
    minProperties: number;
    /** section 6.2.4 */
    minimum: number;
    /** section 6.2.1 */
    multipleOf: number;
    /** section 10.2.1.4 */
    not: Schema;
    /** section 10.2.1.3 */
    oneOf: Schema[];
    /** section 6.3.3 */
    pattern: string;
    /** section 10.3.2.2 */
    patternProperties: Record<string, any>;
    /** RFC draft-bhutton-json-schema-00 section 10.3.1 (arrays) */
    prefixItems: Schema[];
    /** RFC draft-bhutton-json-schema-00 section 10.3.2 (sub-schemas) */
    properties: OrderedMapStringGithubComInvopopJsonschemaSchema;
    /** section 10.3.2.4 */
    propertyNames: Schema;
    /** section 9.4 */
    readOnly: boolean;
    /** section 6.5.3 */
    required: string[];
    /** section 10.2.2.2 */
    then: Schema;
    /** RFC draft-bhutton-json-schema-validation-00, section 9 */
    title: string;
    /** RFC draft-bhutton-json-schema-validation-00, section 6 */
    type: string;
    /** section 6.4.3 */
    uniqueItems: boolean;
    /** section 9.4 */
    writeOnly: boolean;
}

/**
 * Copyright 2026 Sven Victor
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
export declare interface SearchHit {
    id: string;
    provider: string;
    type: string;
    group: string;
    title: string;
    subtitle?: string;
    tags?: string[];
    icon?: string;
    url: string;
    score?: number;
    source: 'local' | 'remote';
    keywords?: string[];
    name?: string;
    titleKey?: string;
}

export declare interface SearchItem {
    id: string;
    group: string;
    type: string;
    url: string;
    title?: string;
    titleKey?: string;
    icon?: string;
    keywords?: string[];
    permissions?: string[];
    priority?: number;
}

export declare interface SecuritySettings {
    history_password_check: boolean;
    history_password_count: number;
    login_failure_attempts: number;
    login_failure_lock: boolean;
    login_failure_lockout_minutes: number;
    mfa_enforced: boolean;
    password_complexity: PasswordComplexity;
    password_expiry_days: number;
    password_expiry_notify_days: number;
    password_min_length: number;
    session_idle_timeout_minutes: number;
    session_timeout_minutes: number;
    user_inactive_days: number;
}

export declare interface SendCurrentUserEmailCodeRequest {
    email: string;
}

export declare interface SendCurrentUserEmailCodeResponse {
    token: string;
}

export declare interface SendDisableMFACodeResponse {
    token: string;
}

export declare interface SendMessageRequest {
    /** results from client-side tool execution */
    client_tool_results: ClientToolResult[];
    /** client-side tool definitions (JSON Schema) */
    client_tools: ClientToolDefinition[];
    content: string;
    /** optional: load skills for these domains (plus core) as system context */
    domains: string[];
    /** page-level system prompts, memory-only (not persisted) */
    ephemeral_system_prompts: string[];
    /** decisions for pending approval and choice cards */
    hitl_decisions: HITLDecision[];
    /** ordered text, image, audio, and skill nodes */
    parts?: ChatPart[];
    /** optional: load these specific skills by id */
    skill_ids: string[];
}

export declare interface ServiceAccount {
    access_keys: ServiceAccountAccessKey[];
    created_at: string;
    description: string;
    id: string;
    last_access: string;
    name: string;
    organization: Organization;
    /** OrganizationID is the organization this service account belongs to. If empty, the service account is global. */
    organization_id: string;
    policy_document: PolicyDocument;
    /** Associations */
    roles: Role[];
    status: string;
    updated_at: string;
}

export declare interface ServiceAccountAccessKey {
    access_key_id: string;
    created_at: string;
    description: string;
    expires_at: string;
    id: string;
    last_used: string;
    name: string;
    service_account_id: string;
    status: string;
    updated_at: string;
}

export declare interface SessionInfo {
    client_name: string;
    created_at: string;
    expires_at: string;
    id: string;
    ip_address: string;
    is_current: boolean;
    last_active_at: string;
    location: string;
    organization_id: string;
    organization_name: string;
    type: string;
    user_agent: string;
}

export declare interface setAIModelPurposeParams {
    /** Purpose key */
    purpose: string;
}

export declare interface SetAIModelPurposeRequest {
    model_id: string;
}

/** Replace the shared client's underlying AxiosInstance. */
export declare function setClient(instance: AxiosInstance, options?: SetInstanceOptions): void;

export declare interface setDefaultAIModelParams {
    /** AI model ID */
    id: string;
}

declare interface SetInstanceOptions {
    /**
     * Whether to attach the default request/response interceptors to the new instance.
     * Defaults to true. Set false when the instance is already fully configured.
     */
    applyInterceptors?: boolean;
}

export declare interface setRolePolicyParams {
    /** Role ID */
    id: string;
}

export declare interface setServiceAccountPolicyParams {
    /** Service account ID */
    id: string;
}

export declare interface SetServiceAccountPolicyRequest {
    policy_document: PolicyDocument;
}

export declare interface SettingFieldDefinition {
    default_value: string;
    enum_options: SettingFieldEnumOption[];
    key: string;
    label_key: string;
    max: number;
    min: number;
    step: number;
    tooltip_key: string;
    value_type: SettingFieldType;
}

export declare interface SettingFieldEnumOption {
    label: string;
    value: string;
}

export declare type SettingFieldType = "string" | "number" | "percentage" | "rich_text" | "string_list" | "enum";

export declare interface SimpleChatMessage {
    content: string;
    role: AIChatMessageRole;
}

export declare interface SiteConfig {
    attrs: Record<string, any>;
    default_organization_id: string;
    disable_local_user_login: boolean;
    enable_multi_org: boolean;
    enable_skill_tool_binding: boolean;
    home_page: string;
    logo: string;
    menu: MenuConfig[];
    name: string;
    name_i18n: Record<string, any>;
    navigation: Navigation[];
    show_tool_calls: boolean;
}

declare interface SiteContextType {
    siteConfig: API.SiteConfig | null;
    enableMultiOrg: boolean;
    enableSkillToolBinding: boolean;
    loading: boolean;
    fetchSiteConfig: () => Promise<API.SiteConfig | null>;
    currentOrgId: string | null;
    setCurrentOrgId: (orgId: string) => void;
    clearCurrentOrgId: () => void;
    error?: Error;
    tasks?: API.Task[];
    setTasks: (tasks: API.Task[]) => void;
    addTask: (task: API.Task) => void;
    tasksDropdownOpen: boolean;
    setTasksDropdownOpen: (open: boolean) => void;
    inboxUnreadCount: number;
    setInboxUnreadCount: (count: number) => void;
    inboxRevision: number;
    bumpInboxRevision: () => void;
}

export declare interface Skill {
    category: string;
    created_at: string;
    description: string;
    domain: string;
    id: string;
    is_preset: boolean;
    name: string;
    organization_id: string;
    preset_key: string;
    status: SkillStatus;
    tools: SkillTool[];
    updated_at: string;
}

export declare interface SkillAIToolBinding {
    created_at: string;
    id: string;
    organization_id: string;
    skill_id: string;
    tool_name: string;
    toolset_id: string;
    updated_at: string;
}

export declare interface SkillAIToolBindingItem {
    tool_name: string;
    toolset_id: string;
}

export declare interface SkillFilePreview {
    content: string;
    file_name: string;
}

export declare type SkillStatus = "enabled" | "disabled";

export declare interface SkillTool {
    tool_name: string;
    toolset_id: string;
}

export declare interface SkillTreeNode {
    children: SkillTreeNode[];
    is_dir: boolean;
    name: string;
    path: string;
}

export declare interface SMTPSettings {
    activation_template: string;
    admin_emails: string[];
    email_change_code_template: string;
    email_change_notice_template: string;
    enabled: boolean;
    /** None, SSL/TLS, STARTTLS */
    encryption: string;
    from_address: string;
    from_name: string;
    host: string;
    inactive_lock_template: string;
    login_failure_lock_template: string;
    mfa_code_template: string;
    mfa_disabled_template: string;
    password: string;
    password_expiry_template: string;
    port: number;
    reset_password_template: string;
    username: string;
}

export declare interface SMTPSettingsRequest {
    activation_template: string;
    admin_emails: string[];
    email_change_code_template: string;
    email_change_notice_template: string;
    enabled: boolean;
    /** None, SSL/TLS, STARTTLS */
    encryption: string;
    from_address: string;
    from_name: string;
    host: string;
    inactive_lock_template: string;
    login_failure_lock_template: string;
    mfa_code_template: string;
    mfa_disabled_template: string;
    password: string;
    password_expiry_template: string;
    port: number;
    reset_password_template: string;
    username: string;
}

export declare interface SMTPTestRequest {
    activation_template: string;
    admin_emails: string[];
    email_change_code_template: string;
    email_change_notice_template: string;
    enabled: boolean;
    /** None, SSL/TLS, STARTTLS */
    encryption: string;
    from_address: string;
    from_name: string;
    host: string;
    inactive_lock_template: string;
    login_failure_lock_template: string;
    mfa_code_template: string;
    mfa_disabled_template: string;
    password: string;
    password_expiry_template: string;
    port: number;
    reset_password_template: string;
    to: string;
    username: string;
}

export declare interface SMTPTestResponse {
    message: string;
    success: boolean;
}

declare interface SSEConfig extends RequestInit {
    signal?: AbortSignal;
}

declare interface SSERequestConfig extends Omit<RequestConfig, 'requestType' | 'signal'> {
    requestType: 'sse';
    signal?: AbortSignal;
}

export declare interface StatementEntry {
    /** List of actions, can contain wildcards "*" */
    Action: string[];
    /** Conditions */
    Condition: Record<string, any>;
    /** "Allow" or "Deny" */
    Effect: string;
    /** List of resources, can contain wildcards "*" */
    Resource: string[];
}

export declare interface SystemInfo {
    cpu_cores: number;
    go_routines: number;
    go_version: string;
    heap_objects: number;
    mem_usage: number;
    role_count: number;
    total_mem: number;
    uptime: number;
    user_count: number;
}

export declare interface SystemSettings {
    default_organization_id: string;
    disable_local_user_login: boolean;
    enable_multi_org: boolean;
    enable_skill_tool_binding: boolean;
    home_page: string;
    logo: string;
    name: string;
    name_i18n: Record<string, any>;
    show_tool_calls: boolean;
}

export declare const Table: <T extends API.Entity>({ actionRef, ...props }: TableActionRefProps<T>) => default_2.JSX.Element | null;

export declare interface TableActionRefProps<T extends API.Entity> extends TableProps<T> {
    actionRef?: default_2.LegacyRef<TableRef<T>>;
}

export declare interface TableProps<T extends API.Entity> extends TableProps_2<T> {
    request: (params: API.PaginationRequest) => Promise<API.PaginationResponse<T>>;
    tableRef?: default_2.LegacyRef<{
        nativeElement: HTMLDivElement;
        scrollTo: (config: {
            index?: number;
            key?: default_2.Key;
            top?: number;
        }) => void;
    }>;
    ref?: default_2.LegacyRef<TableRef<T>>;
}

declare interface TableRef<T extends API.Entity> extends TableProps_2<T> {
    reload: () => void;
}

export declare interface TableRefProps<T extends API.Entity> extends TableProps<T> {
    ref?: default_2.LegacyRef<TableRef<T>>;
}

export declare interface Task {
    artifact_file_key: string;
    artifact_file_name: string;
    auto_retry_count: number;
    /** user or system */
    category: TaskCategory;
    created_at: string;
    creator: string;
    creator_id: string;
    /** set when task was created by a scheduled job */
    cron_schedule_id: string;
    error: string;
    finished_at: string;
    id: string;
    max_retries: number;
    /** NotAfter, if set, causes the task to be automatically expired (cancelled)
     if not started by this deadline. Enforced by claimNextPending and the reaper. */
    not_after: string;
    /** NotBefore, if set, prevents the task from being claimed before this time. */
    not_before: string;
    /** optional JSON payload for task input */
    payload: string;
    /** 0-100 */
    progress: number;
    result: string;
    retry_count: number;
    started_at: string;
    status: TaskStatus;
    type: string;
    updated_at: string;
}

export declare type TaskCategory = "user" | "system";

export declare interface TaskLog {
    created_at: string;
    id: string;
    /** Log level (info, debug, error, etc.) */
    level: string;
    /** Formatted log line (e.g. logfmt) */
    message: string;
    /** Task ID */
    task_id: string;
    updated_at: string;
}

export declare interface TaskSettingField {
    /** Default value as string */
    default_value: string;
    /** Full key with task_ prefix */
    key: string;
    /** "int", "string", or "bool" */
    value_type: string;
}

export declare interface TaskSettingResponse {
    code: string;
    data: Record<string, any>;
    err: string;
    trace_id: string;
}

export declare type TaskStatus = "pending" | "running" | "success" | "failed" | "cancelled";

export declare interface terminateOtherSessionsRequest {
    include_mcp: boolean;
}

export declare interface terminateSessionParams {
    /** Session ID */
    id: string;
}

export declare interface TestAIModelConfigRequest {
    config: Record<string, any>;
    id: string;
    provider: AIModelProvider;
}

export declare interface testAIModelParams {
    /** AI model ID */
    id: string;
}

export declare interface TestOAuthCallbackResponse {
    user: User;
    user_info: Record<string, any>;
}

export declare interface TestToolSetConfigRequest {
    config?: Record<string, any>;
    id: string;
    type: ToolSetType;
}

export declare interface testToolSetParams {
    /** Toolset ID */
    id: string;
}

declare interface TextRequestConfig extends Omit<RequestConfig, 'responseType'> {
    responseType: 'text';
}

export declare const ThemeSwitch: React.FC<ThemeSwitchProps>;

export declare interface ThemeSwitchProps {
    className?: string;
}

export declare interface toggleTaskScheduleParams {
    /** Schedule ID */
    id: string;
}

export declare interface ToggleTraceRequest {
    enabled: boolean;
}

export declare interface TokenResponse {
    token: string;
}

export declare interface TokenUsage {
    completion_tokens: number;
    prompt_tokens: number;
}

export declare interface Tool {
    function: FunctionDefinition;
    type: string;
}

export declare interface ToolCall {
    function: FunctionCall;
    id: string;
    /** Index is not nil only in chat completion chunk object */
    index: number;
    start_time: string;
    status: ToolCallStatus;
    /** Title is a display string rendered from the tool's title template or description. */
    title: string;
    type: ToolType;
}

export declare type ToolCallStatus = "pending" | "running" | "completed" | "failed";

export declare interface ToolDefinition {
    description: string;
    name: string;
    parameters: any;
    strict: boolean;
    type: string;
}

export declare interface ToolPreview {
    description: string;
    name: string;
}

export declare interface ToolSet {
    /** Additional configuration */
    config: Record<string, any>;
    created_at: string;
    /** Creator user ID */
    created_by: string;
    /** Toolset description */
    description: string;
    id: string;
    /** Created/managed by preset sync (immutable metadata) */
    is_preset: boolean;
    /** Toolset name */
    name: string;
    /** Organization ID */
    organization_id: string;
    /** Stable key within an org (e.g. utils) */
    preset_key: string;
    /** Status */
    status: ToolSetStatus;
    /** Available tools (runtime only) */
    tools: ToolDefinition[];
    /** Toolset type (mcp, etc.) */
    type: ToolSetType;
    updated_at: string;
    /** Last updater user ID */
    updated_by: string;
}

export declare type ToolSetStatus = "enabled" | "disabled";

export declare type ToolSetType = "utils";

export declare interface ToolSetTypeDefinition {
    allow_manual_create: boolean;
    config_schema: Schema;
    description: string;
    name: string;
    tool_set_type: ToolSetType;
    ui_schema: Record<string, any>;
}

export declare type ToolType = "function";

export declare interface TraceStatusResponse {
    enabled: boolean;
}

export declare interface triggerTaskScheduleParams {
    /** Schedule ID */
    id: string;
}

export declare interface unlockUserParams {
    /** User ID */
    id: string;
}

export declare function unregisterSearchItem(id: string): void;

export declare interface updateAIModelParams {
    /** AI model ID */
    id: string;
}

export declare interface UpdateAIModelRequest {
    /** Insert a prompt-cache breakpoint after the system prompt. Ignored when the model does not support it. Omitted means true. */
    auto_cache_breakpoint?: boolean;
    config?: Record<string, any>;
    description?: string;
    is_default?: boolean;
    max_chat_iterations?: number;
    max_chat_tokens?: number;
    name: string;
    provider: AIModelProvider;
    status?: AIModelStatus;
    system_prompt?: string;
}

export declare interface UpdateCurrentUserRequest {
    avatar: string;
    email: string;
    full_name: string;
    phone: string;
}

export declare interface UpdateLDAPSettingsRequest {
    base_dn: string;
    bind_dn: string;
    bind_password: string;
    ca_cert: string;
    client_cert: string;
    client_key: string;
    default_role: string;
    display_name_attr: string;
    email_attr: string;
    enabled: boolean;
    insecure: boolean;
    server_url: string;
    start_tls: boolean;
    timeout: number;
    user_attr: string;
    user_filter: string;
}

export declare interface UpdateOAuthSettingsRequest {
    auth_endpoint: string;
    auto_create_user: boolean;
    avatar_field: string;
    client_id: string;
    client_secret: string;
    default_role: string;
    /** Provider display name */
    display_name: string;
    email_field: string;
    enabled: boolean;
    full_name_field: string;
    /** Provider icon URL */
    icon_url: string;
    issuer: string;
    jwks_uri: string;
    mfa_enabled: boolean;
    provider: OAuthProviderType;
    redirect_uri: string;
    role_field: string;
    /** Role mapping mode */
    role_mapping_mode: RoleMappingMode;
    scope: string;
    token_endpoint: string;
    userinfo_endpoint: string;
    username_field: string;
    wellknown_endpoint: string;
}

export declare interface updateOrganizationParams {
    /** Organization ID */
    id: string;
}

export declare interface UpdateOrganizationRequest {
    description?: string;
    name: string;
    slug?: string;
    status: string;
}

export declare interface updateRateLimitRuleParams {
    /** Rule ID */
    id: string;
}

export declare interface updateRoleParams {
    /** Role ID */
    id: string;
}

export declare interface UpdateRoleRequest {
    ai_tool_permissions: RoleAIToolPermissionRequest[];
    description: string;
    name: string;
    organization_id: string;
    permissions: string[];
    policy_document: PolicyDocument;
}

export declare interface updateServiceAccountAccessKeyParams {
    /** Service account ID */
    id: string;
    /** Access key ID */
    keyId: string;
}

export declare interface UpdateServiceAccountAccessKeyRequest {
    description: string;
    expires_at: string;
    name: string;
    status: "active" | "disabled";
}

export declare interface updateServiceAccountParams {
    /** Service account ID */
    id: string;
}

export declare interface updateServiceAccountRateLimitParams {
    /** Service account ID */
    id: string;
}

export declare interface UpdateServiceAccountRequest {
    description: string;
    name: string;
}

export declare interface updateServiceAccountStatusParams {
    /** Service account ID */
    id: string;
}

export declare interface UpdateServiceAccountStatusRequest {
    status: "active" | "disabled";
}

export declare interface updateSkillParams {
    /** Skill ID */
    id: string;
}

export declare interface UpdateSkillRequest {
    category: string;
    description: string;
    domain: string;
    name: string;
}

export declare interface updateSkillStatusParams {
    /** Skill ID */
    id: string;
}

export declare interface UpdateSkillStatusRequest {
    status: SkillStatus;
}

export declare interface updateToolSetParams {
    /** Toolset ID */
    id: string;
}

export declare interface UpdateToolSetRequest {
    config?: Record<string, any>;
    description?: string;
    name: string;
    status?: ToolSetStatus;
    type: ToolSetType;
}

export declare interface updateToolSetStatusParams {
    /** Toolset ID */
    id: string;
}

export declare interface UpdateToolSetStatusRequest {
    status: ToolSetStatus;
}

export declare interface updateUserOrganizationRolesParams {
    /** Organization ID */
    id: string;
    /** User ID */
    user_id: string;
}

export declare interface UpdateUserOrganizationRolesRequest {
    role_ids: string[];
}

export declare interface updateUserParams {
    /** User ID */
    id: string;
}

export declare interface updateUserRateLimitParams {
    /** User ID */
    id: string;
}

export declare interface UpdateUserRequest {
    avatar?: string;
    email?: string;
    full_name?: string;
    ldap_dn?: string;
    mfa_enforced?: boolean;
    phone?: string;
    role_ids?: string[];
    source?: string;
    status?: string;
}

export declare interface updateUserStatusParams {
    /** User ID */
    id: string;
}

export declare interface UpdateUserStatusRequest {
    status: string;
}

export declare const useAI: () => AIContextType;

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
export declare const useAuth: () => AuthContextType;

/**
 * Permission Hook, used to check if the user has specific permissions
 *
 * Usage example:
 * const { hasPermission, hasAllPermissions, hasAnyPermission,hasGlobalPermission } = usePermission();
 *
 * if (hasPermission('authorization:user:create')) {
 *   // User has permission to create users
 * }
 */
export declare const usePermission: () => {
    hasPermission: (permission: string) => boolean;
    hasAllPermissions: (permissions: string[]) => boolean;
    hasAnyPermission: (permissions: string[]) => boolean;
    hasGlobalPermission: (permission: string) => boolean;
    isAdmin: boolean;
    loading: boolean;
};

export declare interface User {
    avatar: string;
    created_at: string;
    disable_change_password: boolean;
    email: string;
    email_change_requires_verification?: boolean;
    full_name: string;
    id: string;
    last_login: string;
    ldap_dn: string;
    mfa_enabled: boolean;
    mfa_enforced: boolean;
    mfa_type: string;
    oauth_id: string;
    oauth_provider: string;
    organizations: Organization[];
    password_changed_at: string;
    phone: string;
    roles: Role[];
    source: UserSource;
    status: string;
    updated_at: string;
    username: string;
}

export declare type UserSource = "local" | "ldap" | "oauth";

export declare const useSite: () => SiteContextType;

export { useTranslation }

export declare interface VerifyAndActivateMFARequest {
    code: string;
    mfa_type: string;
    token?: string;
}

declare interface VisibleMenuRoute {
    key: string;
    name: string;
    path?: string;
    icon?: unknown;
    children?: VisibleMenuRoute[];
}

export declare function withSuspense<T extends default_2.ComponentType<any>>(Component: default_2.LazyExoticComponent<T>, props?: default_2.ComponentProps<T>): default_2.JSX.Element;

export { }



declare module 'axios' {
  export interface AxiosRequestConfig {
    /** Skip attaching Authorization / org headers for this request. */
    withoutAuth?: boolean;
    /**
     * Skip response unwrapping.
     * When true, the response interceptor returns the full AxiosResponse
     * (including `{ code, data, err }` envelopes) instead of unwrapping `data`.
     */
    rawResponse?: boolean;
    /**
     * Skip the default error interceptor.
     * When true, rejects with the original AxiosError (no 401 redirect, no ApiError wrapping).
     */
    skipErrorHandler?: boolean;
  }
}
