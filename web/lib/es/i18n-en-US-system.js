const e = {
  title: "System Management",
  settings: {
    title: "System Settings",
    tabs: {
      security: "Security Settings",
      oauth: "OAuth2.0 Authentication",
      ldap: "LDAP Authentication",
      smtp: "SMTP Settings",
      base: "Base Settings",
      toolSets: "Tool Sets Settings",
      skills: "Skills",
      aiModels: "AI Models Settings",
      organizations: "Organization Management",
      task: "Task Settings",
      rateLimit: "Rate Limit"
    },
    rateLimit: {
      enabled: "Enable rate limiting",
      enabledHint: "Off: this rule is ignored and the next layer applies.",
      storeLabel: "Store",
      failOpen: "Fail open",
      defaults: "Default shared buckets",
      anonymous: "Anonymous (IP)",
      user: "User",
      serviceAccount: "Service account",
      routeRules: "Route rules",
      createRule: "Create rule",
      editRule: "Edit rule",
      deleteConfirm: "Delete this rule?",
      subjectType: "Subject",
      subjectId: "Subject ID",
      subjectIdHint: "Empty = all subjects of this type",
      subjectName: "Subject",
      subjectAll: "All",
      selectUser: "Select a user",
      selectServiceAccount: "Select a service account",
      method: "Method",
      path: "Path",
      pathHint: "Gin full path, e.g. /api/ai/chat/sessions/:sessionId. Empty = shared bucket.",
      rate: "Rate",
      period: "Period",
      burst: "Burst",
      quota: "Daily quota",
      quotaPeriod: "Quota period",
      memoryWarn: "Cluster mode with in-memory store: limits are per node. Use rate_limit.store=redis for cluster-wide limits.",
      resetAll: "Reset all counters",
      resetAllConfirm: "Reset every rate-limit and quota counter? Currently blocked clients will be allowed immediately.",
      resetSubject: "Reset counters",
      resetSubjectConfirm: "Reset shared-bucket counters for this subject type?",
      resetRule: "Reset counters",
      resetRuleConfirm: "Reset counters for this rule?",
      resetSuccess: "Counters reset",
      resetFailed: "Failed to reset counters"
    },
    task: {
      maxConcurrent: "Max concurrent tasks",
      maxConcurrentTooltip: "Maximum number of tasks that can run at the same time.",
      aiChatRetentionDays: "AI chat retention (days)",
      aiChatRetentionDaysTooltip: "Retention period for AI chat sessions, based on the last conversation time.",
      taskLogRetentionDays: "Task log retention (days)",
      taskLogRetentionDaysTooltip: "Retention period for task execution logs and historical task run records.",
      auditLogRetentionDays: "Audit log retention (days)",
      auditLogRetentionDaysTooltip: "Retention period for audit logs.",
      logStorageBackend: "Log storage",
      logStorageBackendTooltip: "Where task execution logs are stored. Database stores logs in the application database.",
      logStoragePlaceholder: "Select backend",
      logStorageDatabase: "Database",
      logStorage: {
        database: "Database"
      },
      fields: {
        task_max_concurrent: "Max concurrent tasks",
        task_ai_chat_retention_days: "AI chat retention (days)",
        task_log_retention_days: "Task log retention (days)",
        task_audit_log_retention_days: "Audit log retention (days)"
      }
    },
    skills: {
      title: "AI Agent Skills",
      name: "Name",
      description: "Description",
      category: "Category",
      domain: "Domain",
      create: "Create skill",
      createSkill: "Create skill",
      editSkill: "Edit skill",
      upload: "Upload",
      editFiles: "Edit files",
      cloneSkill: "Clone skill",
      cloneNameDefault: "{{name}} (copy)",
      cloneSuccess: "Skill cloned",
      cloneFailed: "Failed to clone skill",
      actionManageFiles: "Manage files",
      actionPreview: "Preview",
      actionEditMetadata: "Edit metadata",
      actionClone: "Clone",
      actionDelete: "Delete",
      deleteSkillConfirm: "Delete this skill?",
      deleteSkillConfirmDescription: "The skill and all its files will be removed. This cannot be undone.",
      fetchFailed: "Failed to fetch skills",
      createSuccess: "Skill created",
      createFailed: "Failed to create skill",
      updateSuccess: "Skill updated",
      updateFailed: "Failed to update skill",
      deleteSuccess: "Skill deleted",
      deleteFailed: "Failed to delete skill",
      presetTag: "Preset",
      presetDisabledManageFiles: "Built-in skills cannot edit files.",
      presetDisabledEditMetadata: "Built-in skills cannot change metadata.",
      presetDisabledDelete: "Built-in skills cannot be deleted.",
      statusForAi: "AI chat",
      scopeUser: "User skills",
      scopeAll: "All skills",
      statusUpdateSuccess: "Skill status updated",
      statusUpdateFailed: "Failed to update skill status",
      tooltipEnableSkillForAi: "Enable this skill for AI chat",
      tooltipDisableSkillForAi: "Disable this skill for AI chat",
      uploadSuccess: "Skill uploaded",
      uploadFailed: "Upload failed",
      previewFailed: "Failed to load preview",
      selectFile: "Please select a file",
      file: "File (.md or .zip)",
      initialContent: "Initial SKILL.md content (optional)",
      aiToolsLoadFailed: "Failed to load AI tool bindings",
      aiToolsOrgHint: "Bindings are stored per organization. Use the organization switcher in the header, or send X-Scope-OrgID on API calls.",
      aiToolsNoOrg: "Select an organization to configure AI tool bindings.",
      aiToolsetNoTools: "No tools available in this toolset.",
      aiToolsetsEmpty: "No AI toolsets available for this organization.",
      wildcardPatterns: "Wildcard patterns (optional)",
      wildcardPatternsHelp: "Use * for toolset_id or tool_name (e.g. *:sleep for all toolsets, uuid:* for all tools in one toolset).",
      addWildcardRow: "Add pattern row",
      patternToolsetAll: "* (all toolsets)",
      patternToolsetPlaceholder: "Toolset ID",
      patternToolNameAll: "* (all tools)",
      patternToolNamePlaceholder: "Tool name",
      editor: {
        backToSkills: "Back to Skills",
        skill: "Skill",
        file: "File",
        folder: "Folder",
        save: "Save",
        saved: "Saved",
        delete: "Delete",
        deleted: "Deleted",
        rename: "Rename",
        renamed: "Renamed",
        open: "Open",
        newFile: "New file",
        newFolder: "New folder",
        loading: "Loading...",
        selectFileToEdit: "Select a file to edit",
        failedToLoadFile: "Failed to load file",
        failedToSave: "Failed to save",
        failedToDelete: "Failed to delete",
        failedToRename: "Failed to rename",
        failedToMove: "Failed to move",
        moved: "Moved",
        nameRequired: "Name is required",
        fileNameExtension: "File name must end with .md or .txt",
        onlyMdTxtAllowed: "Only .md and .txt files are allowed",
        fileCreated: "File created",
        folderCreated: "Folder created",
        failedToCreateFile: "Failed to create file",
        failedToCreateFolder: "Failed to create folder",
        deleteConfirm: "Delete?",
        deleteConfirmContent: "Delete {{path}}?",
        deleteConfirmContentDir: "Delete {{path}}? This will remove the folder and all its contents.",
        newFileTitle: "New file",
        newFolderTitle: "New folder",
        folderName: "Folder name",
        fileName: "File name",
        create: "Create",
        renameTitle: "Rename",
        previewTitle: "Skill Preview",
        placeholderNewFile: "filename.md or filename.txt",
        placeholderFolder: "folder-name",
        placeholderFileName: "name.md",
        presetReadOnly: "This is a built-in skill. Files are read-only; use Preview to view content."
      }
    },
    days: "days",
    minutes: "minutes",
    fetchFailed: "Failed to fetch system settings",
    updateSuccess: "System settings updated successfully",
    updateFailed: "Failed to update system settings",
    base: {
      name: "Name",
      logo: "Logo",
      homePage: "Home Page",
      disableLocalUserLogin: "Disable Local User Login",
      disableLocalUserLoginTooltip: "Disable local user login, It is only valid when other authentication methods are enabled.",
      enableMultiOrg: "Enable Multi-Organization",
      enableMultiOrgTooltip: "Enable multi-organization feature. When enabled, organizations can be managed in the Organization Management tab. When disabled, the current organization becomes the default organization.",
      defaultOrganization: "Default Organization",
      defaultOrganizationTooltip: "Used when multi-organization is disabled. Switching multi-organization off sets this to the currently selected organization.",
      currentOrganization: "Current Organization",
      currentOrganizationTooltip: "If you disable multi-organization, this organization will become the default organization.",
      enableSkillToolBinding: "Link AI tools to skills",
      enableSkillToolBindingTooltip: "When enabled, AI chat narrows tools by per-skill bindings when skills are in scope (still within role AI tool permissions). The Skills editor shows linked tools.",
      showToolCalls: "Show tool calls",
      showToolCallsTooltip: "When enabled, AI chat shows server tool calls under each assistant message. Client tools and confirmation cards are unchanged.",
      clearSiteCache: "Clear site cache",
      clearSiteCacheConfirm: "Clear all server-side application caches? Active sessions may need to sign in again.",
      clearSiteCacheSuccess: "Site cache cleared successfully",
      clearSiteCacheFailed: "Failed to clear site cache"
    },
    organizations: {
      title: "Organization Management",
      create: "Create Organization",
      edit: "Edit Organization",
      deleteConfirm: "Delete Organization",
      deleteConfirmContent: "Are you sure you want to delete this organization? This action cannot be undone.",
      fetchFailed: "Failed to fetch organizations",
      createSuccess: "Organization created successfully",
      createFailed: "Failed to create organization",
      updateSuccess: "Organization updated successfully",
      updateFailed: "Failed to update organization",
      deleteSuccess: "Organization deleted successfully",
      deleteFailed: "Failed to delete organization",
      name: "Name",
      nameRequired: "Please enter organization name",
      slug: "Slug",
      slugTooltip: "Optional unique identifier. Only letters, digits, hyphens, underscores, and dots are allowed.",
      slugInvalid: "Slug may only contain letters, digits, hyphens, underscores, and dots",
      description: "Description",
      status: "Status",
      active: "Active",
      disabled: "Disabled",
      searchPlaceholder: "Search organizations...",
      createdAt: "Created At",
      detail: "Organization Detail",
      users: {
        title: "Organization Users",
        add: "Add User",
        addSuccess: "User added to organization successfully",
        addFailed: "Failed to add user to organization",
        updateRolesSuccess: "User roles updated successfully",
        updateRolesFailed: "Failed to update user roles",
        removeSuccess: "User removed from organization successfully",
        removeFailed: "Failed to remove user from organization",
        fetchFailed: "Failed to fetch organization users",
        username: "Username",
        email: "Email",
        fullName: "Full Name",
        status: "Status",
        roles: "Roles",
        editRoles: "Edit Roles",
        remove: "Remove",
        searchPlaceholder: "Search users...",
        user: "User",
        userRequired: "Please select a user",
        selectUser: "Select a user",
        selectRoles: "Select roles",
        removeConfirm: "Remove User",
        removeConfirmContent: "Are you sure you want to remove this user from this organization? This will also remove all their roles in this organization."
      }
    },
    security: {
      mfa: {
        label: "Enforce Multi-factor Authentication (MFA)",
        tooltip: "When enabled, all users must set up and use multi-factor authentication to log in"
      },
      passwordComplexity: {
        label: "Password Complexity",
        tooltip: "Set the complexity requirements for user passwords",
        options: {
          low: "Insecure: Can be any characters",
          medium: "Medium: Must contain at least two types of uppercase letters, lowercase letters and numbers",
          high: "Secure: Must contain uppercase letters, lowercase letters and numbers",
          veryHigh: "Very Secure: Must contain uppercase letters, lowercase letters, numbers and special characters"
        }
      },
      passwordMinLength: {
        label: "Minimum Password Length",
        tooltip: "Set the minimum length requirement for passwords"
      },
      passwordExpiry: {
        label: "Password Expiry Time",
        tooltip: "Set the expiry time for user passwords, 0 means never expire"
      },
      passwordExpiryNotify: {
        label: "Password Expiry Notification",
        tooltip: "Set the number of days before expiry to send password reminder emails, 0 means disabled"
      },
      loginFailureLock: {
        label: "Automatic Account Lock after Login Failures",
        tooltip: "When enabled, accounts will be temporarily locked after consecutive login failures"
      },
      loginFailureAttempts: {
        label: "Login Failure Attempts",
        tooltip: "Set the number of failed login attempts before locking an account"
      },
      loginFailureLockoutMinutes: {
        label: "Login Failure Lockout (Minutes)",
        tooltip: "Set the number of minutes to lock an account after a specified number of failed login attempts"
      },
      historyPasswordCheck: {
        label: "Password History Check Policy",
        tooltip: "When enabled, users cannot reuse recently used passwords"
      },
      historyPasswordCount: {
        label: "Password History Count",
        tooltip: "Set the number of recent passwords to check"
      },
      inactiveAccountLock: {
        label: "Inactive Account Lock",
        tooltip: "Set the number of days after which inactive accounts will be locked, 0 means no locking"
      },
      sessionTimeout: {
        label: "Session Timeout",
        tooltip: "Set the automatic timeout period for user sessions"
      },
      sessionIdleTimeout: {
        label: "Session Idle Timeout",
        tooltip: "Set the automatic timeout period for user sessions after inactivity"
      }
    },
    oauth: {
      testConnection: {
        button: "Test Connection",
        failed: "Test Connection Failed: {{error}}",
        success: "Test Connection Success",
        callbackFailed: "Test Connection Failed",
        missingRequiredParameters: "Please enter the required parameters",
        responseUserInfoIsNull: "The user information is null",
        responseUserIsNull: "The user is null"
      },
      enabled: {
        label: "Enable OAuth2.0 Authentication",
        tooltip: "When enabled, users can log in using third-party OAuth services"
      },
      provider: {
        label: "OAuth Provider",
        tooltip: "Select OAuth2.0 authentication service provider",
        options: {
          github: "GitHub",
          google: "Google",
          dingtalk: "DingTalk",
          wechat: "WeChat",
          autoDiscover: "Auto Discover",
          custom: "Custom"
        },
        required: "Please select an OAuth provider"
      },
      clientId: {
        label: "Client ID",
        tooltip: "Client ID of the OAuth application",
        required: "Please enter the client ID"
      },
      clientSecret: {
        label: "Client Secret",
        tooltip: "Client secret of the OAuth application",
        required: "Please enter the client secret",
        unchanged: "Leave blank to keep unchanged"
      },
      wellknownEndpoint: {
        label: "Wellknown Endpoint",
        tooltip: "Wellknown endpoint URL of the OAuth service",
        required: "Please enter the wellknown endpoint URL",
        invalidUrl: "Please enter a valid URL"
      },
      authEndpoint: {
        label: "Authorization Endpoint",
        tooltip: "Authorization endpoint URL of the OAuth service",
        required: "Please enter the authorization endpoint URL",
        invalidUrl: "Please enter a valid URL"
      },
      tokenEndpoint: {
        label: "Token Endpoint",
        tooltip: "Token endpoint URL of the OAuth service",
        required: "Please enter the token endpoint URL",
        invalidUrl: "Please enter a valid URL"
      },
      userInfoEndpoint: {
        label: "User Info Endpoint",
        tooltip: "User information endpoint URL of the OAuth service",
        required: "Please enter the user info endpoint URL",
        invalidUrl: "Please enter a valid URL"
      },
      scope: {
        label: "Scope",
        tooltip: "Authorization scope for OAuth requests, multiple values separated by spaces",
        required: "Please enter the authorization scope"
      },
      redirectUri: {
        label: "Redirect URI",
        tooltip: "Redirect URI after OAuth2.0 authentication is completed",
        required: "Please enter the redirect URI",
        invalidUrl: "Please enter a valid URL"
      },
      autoCreateUser: {
        label: "Auto Create User",
        tooltip: "When enabled, the system will automatically create accounts for users logging in via OAuth for the first time"
      },
      defaultRole: {
        label: "Default Role",
        tooltip: "The default role assigned to users registered through OAuth",
        required: "Please enter a default role when auto create user is enabled"
      },
      roleMappingMode: {
        label: "Role Mapping Mode",
        tooltip: "Controls how user roles are synchronized from the OAuth2 provider",
        infoTitle: "Role Mapping Mode Information",
        options: {
          disabled: {
            label: "Disabled",
            description: "Ignores role information from OAuth2 provider. New users are assigned the default role, and existing users retain their current roles."
          },
          new_user_only: {
            label: "New User Only",
            description: "Uses OAuth2 roles only for newly created users. Existing users always keep their current role assignments regardless of what the OAuth2 provider returns."
          },
          temporary: {
            label: "Temporary (Session Only)",
            description: "Applies OAuth2 roles for the current session only, without persisting them to the database. If the user logs in via another method (e.g. local password), the database-stored roles are used instead."
          },
          enforce: {
            label: "Enforce",
            description: "Always overwrites user roles with OAuth2 roles when available and persists them to the database. Use this when the OAuth2 provider is the authoritative source for roles."
          }
        }
      },
      iconUrl: {
        label: "Icon URL",
        tooltip: "The icon URL of the OAuth provider displayed on the login page",
        required: "Please enter the icon URL",
        invalidUrl: "Please enter a valid URL"
      },
      displayName: {
        label: "Display Name",
        tooltip: "The display name of the OAuth provider shown on the login page",
        required: "Please enter the display name"
      },
      mfaEnabled: {
        label: "Enable MFA",
        tooltip: "Enable MFA for OAuth login(Only valid when MFA is enabled by the user)."
      },
      fieldMapping: {
        title: "Field Mapping",
        presetDescription: 'Currently using preset field mapping configuration. To customize, please select "Custom" provider',
        autoDetectHint: "Field mapping is optional. If not specified, the system will automatically detect appropriate fields",
        emailField: {
          label: "Email Field",
          tooltip: "Field name for email in OAuth user info",
          required: "Please enter the email field name"
        },
        usernameField: {
          label: "Username Field",
          tooltip: "Field name for username in OAuth user info",
          required: "Please enter the username field name"
        },
        fullNameField: {
          label: "Full Name Field",
          tooltip: "Field name for full name in OAuth user info"
        },
        avatarField: {
          label: "Avatar Field",
          tooltip: "Field name for avatar URL in OAuth user info"
        },
        roleField: {
          label: "Role Field",
          tooltip: "Field name for role in OAuth user info (if provider returns role information)"
        }
      }
    },
    ldap: {
      enabled: "Enable LDAP Authentication",
      serverUrl: "LDAP Server URL",
      bindDn: "Bind DN",
      bindPassword: "Bind Password",
      baseDn: "Base DN",
      userFilter: "User Filter",
      userAttr: "User Attribute",
      emailAttr: "Email Attribute",
      displayNameAttr: "Display Name Attribute",
      autoCreateUser: "Auto Create User",
      defaultRole: "Default Role",
      importUsers: "Import LDAP Users",
      testConnection: "Test Connection",
      import: "Import Users",
      save: "Save Settings",
      loadError: "Failed to load LDAP settings: {{error}}",
      saveSuccess: "LDAP settings updated successfully",
      saveError: "Failed to update LDAP settings",
      testError: "Failed to test LDAP connection: {{error}}",
      importSuccess: "LDAP users imported successfully",
      importError: "Failed to import LDAP users",
      serverUrlRequired: "Please enter the LDAP server URL",
      bindDnRequired: "Please enter the bind DN",
      bindPasswordRequired: "Please enter the bind password",
      baseDnRequired: "Please enter the base DN",
      userFilterRequired: "Please enter the user filter",
      userAttrRequired: "Please enter the user attribute",
      emailAttrRequired: "Please enter the email attribute",
      displayNameAttrRequired: "Please enter the display name attribute",
      defaultRoleRequired: "Please enter the default role",
      test: {
        title: "Test LDAP Connection",
        username: "Username",
        password: "Password",
        test: "Test",
        cancel: "Cancel",
        usernameRequired: "Please enter the username",
        passwordRequired: "Please enter the password"
      },
      tlsDivider: "TLS Configuration",
      startTls: "Enable TLS",
      insecure: "Do not check certificate",
      caCert: "CA Certificate",
      caCertPlaceholder: `-----BEGIN CERTIFICATE-----
...`,
      clientCert: "Client Certificate",
      clientCertPlaceholder: "Please enter the client certificate",
      clientKey: "Client Key",
      clientKeyPlaceholder: "Do not modify",
      importTitle: "Import LDAP Users",
      username: "Username",
      email: "Email",
      fullName: "Full Name",
      importStatus: "Import Status",
      importTypeBound: "Bound",
      checkAll: "Check all",
      timeout: "Timeout",
      timeoutTooltip: "LDAP connection timeout (seconds)"
    },
    smtp: {
      enabled: "Enable SMTP",
      host: "SMTP Host",
      port: "SMTP Port",
      username: "SMTP Username",
      password: "SMTP Password",
      encryption: "Encryption",
      encryptionNone: "None",
      encryptionRequired: "Encryption is required.",
      encryptionSslTls: "SSL/TLS",
      encryptionStartTls: "STARTTLS",
      fromAddress: "From Address",
      fromAddressInvalid: "Invalid email address.",
      fromAddressRequired: "From Address is required.",
      fromName: "From Name",
      fromNamePlaceholder: "System Notifications",
      adminEmails: "Admin Emails",
      adminEmailsTooltip: "Email addresses that receive admin notifications.",
      adminEmailsPlaceholder: "Enter email addresses",
      hostRequired: "SMTP Host is required.",
      portRequired: "SMTP Port is required.",
      sendTestEmail: "Send Test Email",
      testConnection: "Test Connection",
      testConnectionTitle: "Test SMTP Connection",
      testEmailRecipient: "Recipient Email Address",
      testEmailRecipientInvalid: "Invalid email address.",
      testEmailRecipientRequired: "Recipient email address is required.",
      usernameRequired: "Username is required.",
      templateDivider: "Template Settings",
      resetPasswordTemplate: "Reset Password Template",
      userLockedTemplate: "User Locked Template",
      mfaCodeTemplate: "MFA Code Template",
      mfaDisabledTemplate: "MFA Disabled Notification Template",
      emailChangeCodeTemplate: "Email Change Code Template",
      emailChangeNoticeTemplate: "Email Change Notice Template",
      activationTemplate: "Account Activation Template",
      activationTemplateTooltip: "Email sent to new users when no password is set.",
      passwordExpiryTemplate: "Password Expiry Reminder Template",
      loginFailureLockTemplate: "Login Failure Lock Template",
      inactiveLockTemplate: "Inactive Account Lock Template",
      templateReference: "Template reference",
      templateRef: {
        title: "Template reference",
        variables: "Variables",
        syntaxTab: "Syntax",
        focusHint: "Focus a template editor to list its variables here.",
        otherTemplates: "Other templates",
        allTemplates: "All templates",
        syntaxIntro: "Templates use Go html/template. HTML in field values is escaped automatically. Custom functions such as upper or trim are not available.",
        copied: "Copied.",
        copyFailed: "Failed to copy.",
        groups: {
          action: "Actions",
          comparison: "Comparisons",
          logic: "Logic",
          function: "Functions"
        },
        vars: {
          Username: "Account username",
          FullName: "User's full name",
          Email: "Account email address",
          UserID: "User ID",
          Avatar: "Avatar URL",
          Password: "Temporary password",
          Code: "Verification code",
          ActivationURL: "Account activation link",
          Expires: "Expiration time",
          DaysLeft: "Days until the password expires",
          PasswordExpiresAt: "Password expiration time",
          OldEmail: "Email address before the change",
          NewEmail: "Email address after the change"
        },
        syntax: {
          field: "Insert a field value.",
          if: "Render one branch when the condition is true.",
          with: "Use the field as the current value inside the block.",
          comment: "Omit this text from the email.",
          eq: "True when the two values are equal.",
          ne: "True when the two values differ.",
          lt: "True when the first value is less than the second.",
          le: "True when the first value is less than or equal to the second.",
          gt: "True when the first value is greater than the second.",
          ge: "True when the first value is greater than or equal to the second.",
          and: "True when every value is non-empty.",
          or: "True when any value is non-empty.",
          not: "Negate a condition.",
          len: "Length of the value.",
          printf: "Format a value.",
          urlquery: "Escape a value for a URL query string."
        }
      },
      loadError: "Failed to load SMTP settings: {{error}}",
      saveSuccess: "SMTP settings saved successfully.",
      saveError: "Failed to save SMTP settings: {{error}}",
      testError: "SMTP connection test failed: {{error}}",
      testResult: "Test Result",
      testSuccess: "Connection successful!",
      testFailed: "Connection failed: {{error}}"
    },
    toolsets: {
      name: "Name",
      type: "Type",
      status: "Status",
      description: "Description",
      configuration: "Configuration",
      create: "Create Toolset",
      edit: "Edit Toolset",
      test: "Test Connection",
      viewTools: "View Tools",
      viewConfig: "View Configuration",
      tools: "Tools",
      noTools: "No tools available",
      searchPlaceholder: "Search toolsets...",
      namePlaceholder: "Enter toolset name",
      descriptionPlaceholder: "Enter toolset description",
      typePlaceholder: "Select type",
      nameRequired: "Please enter toolset name",
      typeRequired: "Please select type",
      fieldRequired: "Please enter {{field}}",
      invalidJSON: "Invalid JSON format",
      fetchFailed: "Failed to fetch toolsets",
      fetchTypeDefinitionsFailed: "Failed to fetch toolset type definitions",
      createSuccess: "Toolset created successfully",
      createFailed: "Failed to create toolset",
      updateSuccess: "Toolset updated successfully",
      updateFailed: "Failed to update toolset",
      deleteSuccess: "Toolset deleted successfully",
      deleteFailed: "Failed to delete toolset",
      presetTag: "Preset",
      scopeUser: "User toolsets",
      scopeAll: "All toolsets",
      presetDisabledEdit: "Built-in toolsets cannot be edited.",
      presetDisabledDelete: "Built-in toolsets cannot be deleted.",
      testSuccess: "Toolset connection test successful",
      testFailed: "Toolset connection test failed",
      testFailedDetail: "Toolset connection test failed: {{error}}",
      statusUpdateSuccess: "Status updated successfully",
      statusUpdateFailed: "Failed to update status",
      tooltipEnableToolSet: "Enable this toolset",
      tooltipDisableToolSet: "Disable this toolset",
      deleteConfirm: "Are you sure you want to delete this toolset?",
      parameters: "Parameters",
      fetchToolsFailed: "Failed to fetch tools",
      debug: "Debug Tool",
      backToList: "Back",
      debugTitle: "Tool Debug",
      selectTool: "Select Tool",
      selectToolPlaceholder: "Select a tool to debug",
      switchToCodeEditor: "Switch to JSON editor",
      switchToFormEditor: "Switch to form editor",
      noParameters: "This tool has no parameters",
      callTool: "Run",
      callToolFailed: "Tool call failed",
      result: "Result",
      selectToolFirst: "Please select a tool first",
      mcp: {
        form: {
          endpoint: {
            label: "Endpoint",
            description: "The endpoint of the MCP server"
          },
          protocol: {
            label: "Protocol",
            description: "The protocol of the MCP server"
          },
          auth_type: {
            label: "Authentication Type",
            description: "The authentication type"
          },
          username: {
            label: "Username",
            description: "The username for the MCP server"
          },
          password: {
            label: "Password",
            description: "The password for the MCP server"
          },
          args: {
            label: "Arguments",
            description: "Optional MCP client options. Supported keys: headers (or header) as an object of HTTP header name/value pairs; proxy as an http/https/socks5/socks5h URL."
          },
          token: {
            label: "Bearer Token",
            description: "The bearer token for the MCP server"
          },
          approval_tools: {
            label: "Approval Tools",
            description: "MCP tools that require an approval card before they run"
          },
          audit_tools: {
            label: "Audit Tools",
            description: "MCP tools that write an audit log when they run. An empty list falls back to approval tools."
          }
        }
      }
    }
  },
  audit: {
    title: "Audit Logs",
    filter: {
      username: "Username",
      action: "Action",
      status: "Status",
      dateRange: "Date Range",
      search: "Search",
      reset: "Reset"
    },
    columns: {
      username: "Username"
    }
  },
  menu: {
    system: "System Management",
    settings: "System Settings",
    audit: "Audit Logs"
  }
};
export {
  e as default
};
