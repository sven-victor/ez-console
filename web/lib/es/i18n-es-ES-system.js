const e = {
  title: "Gestión del sistema",
  settings: {
    title: "Ajustes del sistema",
    tabs: {
      security: "Ajustes de seguridad",
      oauth: "Autenticación OAuth2.0",
      ldap: "Autenticación LDAP",
      smtp: "Ajustes de SMTP",
      base: "Ajustes de base",
      toolSets: "Ajustes de conjuntos de herramientas",
      skills: "Habilidades",
      aiModels: "Ajustes de modelos AI",
      organizations: "Gestión de organizaciones",
      task: "Ajustes de tareas",
      rateLimit: "Límite de tasa"
    },
    rateLimit: {
      enabled: "Activar limitación de tasa",
      enabledHint: "Desactivado: esta regla se ignora y se aplica la capa siguiente.",
      storeLabel: "Almacén",
      failOpen: "Permitir si falla",
      defaults: "Cubos compartidos predeterminados",
      anonymous: "Anónimo (IP)",
      user: "Usuario",
      serviceAccount: "Cuenta de servicio",
      routeRules: "Reglas de ruta",
      createRule: "Crear regla",
      editRule: "Editar regla",
      deleteConfirm: "¿Eliminar esta regla?",
      subjectType: "Sujeto",
      subjectId: "ID del sujeto",
      subjectIdHint: "Vacío = todos los sujetos de este tipo",
      subjectName: "Sujeto",
      subjectAll: "Todos",
      selectUser: "Seleccionar usuario",
      selectServiceAccount: "Seleccionar cuenta de servicio",
      method: "Método",
      path: "Ruta",
      pathHint: "Ruta completa de Gin, p. ej. /api/ai/chat/sessions/:sessionId. Vacío = cubo compartido.",
      rate: "Tasa",
      period: "Periodo",
      burst: "Ráfaga",
      quota: "Cuota diaria",
      quotaPeriod: "Periodo de cuota",
      memoryWarn: "Modo clúster con almacén en memoria: los límites son por nodo. Use rate_limit.store=redis para límites de todo el clúster.",
      resetAll: "Restablecer todos los contadores",
      resetAllConfirm: "¿Restablecer todos los contadores de tasa y cuota? Los clientes bloqueados podrán enviar solicitudes de inmediato.",
      resetSubject: "Restablecer contadores",
      resetSubjectConfirm: "¿Restablecer los contadores del cubo compartido para este tipo de sujeto?",
      resetRule: "Restablecer contadores",
      resetRuleConfirm: "¿Restablecer los contadores de esta regla?",
      resetSuccess: "Contadores restablecidos",
      resetFailed: "Error al restablecer los contadores"
    },
    task: {
      maxConcurrent: "Tareas simultáneas máximas",
      maxConcurrentTooltip: "Número máximo de tareas que pueden ejecutarse al mismo tiempo.",
      aiChatRetentionDays: "Retención de chats de IA (días)",
      aiChatRetentionDaysTooltip: "Período de retención para sesiones de chat de IA, según la última hora de conversación.",
      taskLogRetentionDays: "Retención de registros de tareas (días)",
      taskLogRetentionDaysTooltip: "Período de retención para los registros de ejecución de tareas y los registros históricos de ejecución.",
      auditLogRetentionDays: "Retención de registros de auditoría (días)",
      auditLogRetentionDaysTooltip: "Período de retención para los registros de auditoría.",
      logStorageBackend: "Almacenamiento de registros",
      logStorageBackendTooltip: "Dónde se almacenan los registros de ejecución de tareas. Base de datos almacena los registros en la base de datos de la aplicación.",
      logStoragePlaceholder: "Seleccionar backend",
      logStorageDatabase: "Base de datos",
      logStorage: {
        database: "Base de datos"
      },
      fields: {
        task_max_concurrent: "Tareas simultáneas máximas",
        task_ai_chat_retention_days: "Retención de chat IA (días)",
        task_log_retention_days: "Retención de registros de tareas (días)",
        task_audit_log_retention_days: "Retención de registros de auditoría (días)"
      }
    },
    skills: {
      title: "Habilidades de agente AI",
      name: "Nombre",
      description: "Descripción",
      category: "Categoría",
      domain: "Dominio",
      create: "Crear habilidad",
      createSkill: "Crear habilidad",
      editSkill: "Editar habilidad",
      upload: "Subir",
      editFiles: "Editar archivos",
      cloneSkill: "Clonar habilidad",
      cloneNameDefault: "{{name}} (copia)",
      cloneSuccess: "Habilidad clonada",
      cloneFailed: "No se pudo clonar la habilidad",
      actionManageFiles: "Administrar archivos",
      actionPreview: "Vista previa",
      actionEditMetadata: "Editar metadatos",
      actionClone: "Clonar",
      actionDelete: "Eliminar",
      deleteSkillConfirm: "¿Eliminar esta habilidad?",
      deleteSkillConfirmDescription: "Se eliminará la habilidad y todos sus archivos. Esta acción no se puede deshacer.",
      fetchFailed: "Error al obtener habilidades",
      createSuccess: "Habilidad creada",
      createFailed: "Error al crear habilidad",
      updateSuccess: "Habilidad actualizada",
      updateFailed: "Error al actualizar habilidad",
      deleteSuccess: "Habilidad eliminada",
      deleteFailed: "Error al eliminar habilidad",
      presetTag: "Predefinida",
      presetDisabledManageFiles: "Las habilidades integradas no permiten editar archivos.",
      presetDisabledEditMetadata: "No se pueden cambiar los metadatos de las habilidades integradas.",
      presetDisabledDelete: "No se pueden eliminar las habilidades integradas.",
      statusForAi: "Chat de IA",
      scopeUser: "Habilidades de usuario",
      scopeAll: "Todas las habilidades",
      statusUpdateSuccess: "Estado de la habilidad actualizado",
      statusUpdateFailed: "Error al actualizar el estado",
      tooltipEnableSkillForAi: "Habilitar esta habilidad para el chat de IA",
      tooltipDisableSkillForAi: "Deshabilitar esta habilidad para el chat de IA",
      uploadSuccess: "Habilidad subida",
      uploadFailed: "Error al subir",
      previewFailed: "Error al cargar la vista previa",
      selectFile: "Por favor seleccione un archivo",
      file: "Archivo (.md o .zip)",
      initialContent: "Contenido inicial de SKILL.md (opcional)",
      aiToolsLoadFailed: "Error al cargar enlaces de herramientas de IA",
      aiToolsOrgHint: "Los enlaces se guardan por organización. Use el selector de organización o X-Scope-OrgID.",
      aiToolsNoOrg: "Seleccione una organización para configurar los enlaces.",
      aiToolsetNoTools: "No hay herramientas en este conjunto.",
      aiToolsetsEmpty: "No hay conjuntos de herramientas de IA para esta organización.",
      wildcardPatterns: "Patrones comodín (opcional)",
      wildcardPatternsHelp: "Use * en toolset_id o tool_name (p. ej. *:sleep, uuid:*).",
      addWildcardRow: "Añadir fila de patrón",
      patternToolsetAll: "* (todos los conjuntos)",
      patternToolsetPlaceholder: "ID del conjunto",
      patternToolNameAll: "* (todas las herramientas)",
      patternToolNamePlaceholder: "Nombre de herramienta",
      editor: {
        backToSkills: "Volver a habilidades",
        skill: "Habilidad",
        file: "Archivo",
        folder: "Carpeta",
        save: "Guardar",
        saved: "Guardado",
        delete: "Eliminar",
        deleted: "Eliminado",
        rename: "Renombrar",
        renamed: "Renombrado",
        open: "Abrir",
        newFile: "Nuevo archivo",
        newFolder: "Nueva carpeta",
        loading: "Cargando...",
        selectFileToEdit: "Seleccione un archivo para editar",
        failedToLoadFile: "Error al cargar el archivo",
        failedToSave: "Error al guardar",
        failedToDelete: "Error al eliminar",
        failedToRename: "Error al renombrar",
        failedToMove: "Error al mover",
        moved: "Movido",
        nameRequired: "El nombre es obligatorio",
        fileNameExtension: "El nombre del archivo debe terminar en .md o .txt",
        onlyMdTxtAllowed: "Solo se permiten archivos .md y .txt",
        fileCreated: "Archivo creado",
        folderCreated: "Carpeta creada",
        failedToCreateFile: "Error al crear el archivo",
        failedToCreateFolder: "Error al crear la carpeta",
        deleteConfirm: "¿Eliminar?",
        deleteConfirmContent: "¿Eliminar {{path}}?",
        deleteConfirmContentDir: "¿Eliminar {{path}}? Se eliminará la carpeta y todo su contenido.",
        newFileTitle: "Nuevo archivo",
        newFolderTitle: "Nueva carpeta",
        folderName: "Nombre de carpeta",
        fileName: "Nombre de archivo",
        create: "Crear",
        renameTitle: "Renombrar",
        previewTitle: "Vista previa de habilidad",
        placeholderNewFile: "filename.md o filename.txt",
        placeholderFolder: "folder-name",
        placeholderFileName: "name.md",
        presetReadOnly: "Habilidad integrada: los archivos son de solo lectura; use Vista previa."
      }
    },
    days: "días",
    minutes: "minutos",
    fetchFailed: "Error al obtener los ajustes del sistema",
    updateSuccess: "Ajustes del sistema actualizados correctamente",
    updateFailed: "Error al actualizar los ajustes del sistema",
    base: {
      name: "Nombre",
      logo: "Logo",
      homePage: "Página de inicio",
      disableLocalUserLogin: "Deshabilitar inicio de sesión local",
      disableLocalUserLoginTooltip: "Deshabilitar inicio de sesión local, solo válido cuando están habilitadas otras formas de autenticación",
      enableMultiOrg: "Habilitar multiorganización",
      enableMultiOrgTooltip: "Habilitar la función de multiorganización. Cuando está habilitado, las organizaciones se pueden gestionar en la pestaña Gestión de organizaciones.",
      enableSkillToolBinding: "Vincular herramientas de IA a habilidades",
      enableSkillToolBindingTooltip: "Si está habilitado, el chat de IA restringe las herramientas según los enlaces por habilidad (aún dentro de los permisos de rol).",
      showToolCalls: "Mostrar llamadas de herramientas",
      showToolCallsTooltip: "Si está habilitado, el chat de IA muestra las llamadas de herramientas del servidor bajo cada mensaje del asistente. Las herramientas del cliente y las tarjetas de confirmación no cambian.",
      clearSiteCache: "Vaciar caché del sitio",
      clearSiteCacheConfirm: "¿Vaciar todas las cachés de aplicación del servidor? Las sesiones activas puede que deban iniciar sesión de nuevo.",
      clearSiteCacheSuccess: "Caché del sitio vaciada correctamente",
      clearSiteCacheFailed: "No se pudo vaciar la caché del sitio"
    },
    security: {
      mfa: {
        label: "Forzar autenticación multifactor (MFA)",
        tooltip: "Cuando está habilitado, todos los usuarios deben configurar y usar la autenticación multifactor para iniciar sesión"
      },
      passwordComplexity: {
        label: "Complejidad de la contraseña",
        tooltip: "Establecer los requisitos de complejidad para las contraseñas de los usuarios",
        options: {
          low: "Inseguro: puede contener cualquier carácter",
          medium: "Medio: debe contener al menos dos tipos de letras mayúsculas, letras minúsculas y números",
          high: "Seguro: debe contener letras mayúsculas, letras minúsculas and números",
          veryHigh: "Muy seguro: debe contener letras mayúsculas, letras minúsculas, números y caracteres especiales"
        }
      },
      passwordMinLength: {
        label: "Longitud mínima de la contraseña",
        tooltip: "Establecer el requisito de longitud mínima para las contraseñas"
      },
      passwordExpiry: {
        label: "Tiempo de caducidad de la contraseña",
        tooltip: "Establecer el tiempo de caducidad para las contraseñas de los usuarios, 0 significa que nunca caducan"
      },
      passwordExpiryNotify: {
        label: "Notificación de caducidad de contraseña",
        tooltip: "Días antes de la caducidad para enviar el correo de aviso. 0 desactiva la notificación"
      },
      loginFailureLock: {
        label: "Bloqueo automático de la cuenta después de fallos de inicio de sesión",
        tooltip: "Cuando está habilitado, las cuentas se bloquearán temporalmente después de fallos de inicio de sesión consecutivos"
      },
      loginFailureAttempts: {
        label: "Intentos de inicio de sesión fallidos",
        tooltip: "Establecer el número de intentos de inicio de sesión fallidos antes de bloquear una cuenta"
      },
      loginFailureLockoutMinutes: {
        label: "Bloqueo por fallo de inicio de sesión (minutos)",
        tooltip: "Establecer el número de minutos para bloquear una cuenta después de un número específico de intentos de inicio de sesión fallidos"
      },
      historyPasswordCheck: {
        label: "Política de comprobación del historial de contraseñas",
        tooltip: "Cuando está habilitado, los usuarios no pueden reutilizar las contraseñas utilizadas recientemente"
      },
      historyPasswordCount: {
        label: "Recuento del historial de contraseñas",
        tooltip: "Establecer el número de contraseñas recientes para comprobar"
      },
      inactiveAccountLock: {
        label: "Bloqueo de cuenta inactiva",
        tooltip: "Establecer el número de días después de los cuales se bloquearán las cuentas inactivas, 0 significa que no hay bloqueo"
      },
      sessionTimeout: {
        label: "Tiempo de espera de la sesión",
        tooltip: "Establecer el período de tiempo de espera automático para las sesiones de los usuarios"
      },
      sessionIdleTimeout: {
        label: "Tiempo de espera de la sesión inactiva",
        tooltip: "Establecer el período de tiempo de espera automático para las sesiones inactivas de los usuarios"
      }
    },
    oauth: {
      testConnection: {
        button: "Probar conexión",
        failed: "Error al probar la conexión: {{error}}",
        success: "Conexión probada correctamente",
        callbackFailed: "Error al probar la conexión",
        missingRequiredParameters: "Por favor, introduce los parámetros requeridos",
        responseUserInfoIsNull: "Las informaciones del usuario son nulas",
        responseUserIsNull: "El usuario es nulo",
        oauthUserInfo: "Información del usuario OAuth",
        loginUserInfo: "Información del usuario de inicio de sesión"
      },
      enabled: {
        label: "Habilitar autenticación OAuth2.0",
        tooltip: "Cuando está habilitado, los usuarios pueden iniciar sesión utilizando servicios OAuth de terceros"
      },
      provider: {
        label: "Proveedor de OAuth",
        tooltip: "Seleccionar proveedor de servicios de autenticación OAuth2.0",
        options: {
          github: "GitHub",
          google: "Google",
          dingtalk: "DingTalk",
          wechat: "WeChat",
          autoDiscover: "Auto Discover",
          custom: "Personalizado"
        },
        required: "Por favor, selecciona un proveedor de OAuth"
      },
      clientId: {
        label: "ID de cliente",
        tooltip: "ID de cliente de la aplicación OAuth",
        required: "Por favor, introduce el ID de cliente"
      },
      clientSecret: {
        label: "Secreto del cliente",
        tooltip: "Secreto del cliente de la aplicación OAuth",
        required: "Por favor, introduce el secreto del cliente",
        unchanged: "No modificar"
      },
      wellknownEndpoint: {
        label: "Punto final Wellknown",
        tooltip: "URL del punto final Wellknown del servicio OAuth",
        required: "Por favor, introduce la URL del punto final Wellknown",
        invalidUrl: "Por favor, introduce una URL válida"
      },
      authEndpoint: {
        label: "Punto final de autorización",
        tooltip: "URL del punto final de autorización del servicio OAuth",
        required: "Por favor, introduce la URL del punto final de autorización",
        invalidUrl: "Por favor, introduce una URL válida"
      },
      tokenEndpoint: {
        label: "Punto final del token",
        tooltip: "URL del punto final del token del servicio OAuth",
        required: "Por favor, introduce la URL del punto final del token",
        invalidUrl: "Por favor, introduce una URL válida"
      },
      userInfoEndpoint: {
        label: "Punto final de información del usuario",
        tooltip: "URL del punto final de información del usuario del servicio OAuth",
        required: "Por favor, introduce la URL del punto final de información del usuario",
        invalidUrl: "Por favor, introduce una URL válida"
      },
      scope: {
        label: "Ámbito",
        tooltip: "Ámbito de autorización para las solicitudes de OAuth, múltiples valores separados por espacios",
        required: "Por favor, introduce el ámbito de autorización"
      },
      redirectUri: {
        label: "URI de redirección",
        tooltip: "URI de redirección después de que se complete la autenticación OAuth2.0",
        required: "Por favor, introduce la URI de redirección",
        invalidUrl: "Por favor, introduce una URL válida"
      },
      autoCreateUser: {
        label: "Crear usuario automáticamente",
        tooltip: "Cuando está habilitado, el sistema creará automáticamente cuentas para los usuarios que inicien sesión a través de OAuth por primera vez"
      },
      defaultRole: {
        label: "Rol predeterminado",
        tooltip: "El rol predeterminado asignado a los usuarios registrados a través de OAuth",
        required: "Por favor, introduce un rol predeterminado cuando la creación automática de usuarios esté habilitada"
      },
      iconUrl: {
        label: "URL del icono",
        tooltip: "La URL del icono del proveedor de OAuth que se muestra en la página de inicio de sesión",
        required: "Por favor, introduce la URL del icono",
        invalidUrl: "Por favor, introduce una URL válida"
      },
      displayName: {
        label: "Nombre para mostrar",
        tooltip: "El nombre para mostrar del proveedor de OAuth que se muestra en la página de inicio de sesión",
        required: "Por favor, introduce el nombre para mostrar"
      },
      mfaEnabled: {
        label: "Habilitar MFA",
        tooltip: "Cuando está habilitado, los usuarios pueden iniciar sesión utilizando MFA"
      },
      fieldMapping: {
        title: "Asignación de campos",
        presetDescription: 'Actualmente se utiliza la configuración de asignación de campos preestablecida. Para personalizar, selecciona el proveedor "Personalizado"',
        autoDetectHint: "La asignación de campos es opcional. Si no se especifica, el sistema detectará automáticamente los campos apropiados",
        emailField: {
          label: "Campo de correo electrónico",
          tooltip: "Nombre del campo para el correo electrónico en la información del usuario de OAuth",
          required: "Por favor, introduce el nombre del campo de correo electrónico"
        },
        usernameField: {
          label: "Campo de nombre de usuario",
          tooltip: "Nombre del campo para el nombre de usuario en la información del usuario de OAuth",
          required: "Por favor, introduce el nombre del campo de nombre de usuario"
        },
        fullNameField: {
          label: "Campo de nombre completo",
          tooltip: "Nombre del campo para el nombre completo en la información del usuario de OAuth"
        },
        avatarField: {
          label: "Campo de avatar",
          tooltip: "Nombre del campo para la URL del avatar en la información del usuario de OAuth"
        },
        roleField: {
          label: "Campo de rol",
          tooltip: "Nombre del campo para el rol en la información del usuario de OAuth (si el proveedor devuelve información de rol)"
        }
      },
      roleMappingMode: {
        label: "Modo de mapeo de roles",
        tooltip: "Controla cómo se sincronizan los roles de usuario desde el proveedor OAuth2",
        infoTitle: "Información del modo de mapeo de roles",
        options: {
          disabled: {
            label: "Desactivado",
            description: "Ignora la información de roles del proveedor OAuth2. Los nuevos usuarios reciben el rol predeterminado y los usuarios existentes conservan sus roles actuales."
          },
          new_user_only: {
            label: "Solo usuarios nuevos",
            description: "Utiliza roles de OAuth2 solo para usuarios recién creados. Los usuarios existentes siempre conservan sus asignaciones de roles actuales."
          },
          temporary: {
            label: "Temporal (solo sesión)",
            description: "Aplica los roles de OAuth2 solo para la sesión actual, sin guardarlos en la base de datos. Si el usuario inicia sesión por otro método, se usan los roles almacenados en la base de datos."
          },
          enforce: {
            label: "Forzar",
            description: "Siempre sobrescribe los roles de usuario con roles de OAuth2 cuando están disponibles y los guarda en la base de datos. Use esto cuando el proveedor OAuth2 sea la fuente autoritativa para roles."
          }
        }
      }
    },
    ldap: {
      enabled: "Habilitar autenticación LDAP",
      serverUrl: "URL del servidor LDAP",
      bindDn: "DN de enlace",
      bindPassword: "Contraseña de enlace",
      baseDn: "DN base",
      userFilter: "Filtro de usuario",
      userAttr: "Atributo de usuario",
      emailAttr: "Atributo de correo electrónico",
      displayNameAttr: "Atributo de nombre para mostrar",
      autoCreateUser: "Crear usuario automáticamente",
      defaultRole: "Rol predeterminado",
      importUsers: "Importar usuarios de LDAP",
      testConnection: "Probar conexión",
      import: "Importar usuarios",
      save: "Guardar ajustes",
      loadError: "Error al cargar los ajustes de LDAP: {{error}}",
      saveSuccess: "Ajustes de LDAP actualizados correctamente",
      saveError: "Error al actualizar los ajustes de LDAP",
      testError: "Error al probar la conexión LDAP: {{error}}",
      importSuccess: "Usuarios de LDAP importados correctamente",
      importError: "Error al importar usuarios de LDAP",
      serverUrlRequired: "Por favor, introduce la URL del servidor LDAP",
      bindDnRequired: "Por favor, introduce el DN de enlace",
      bindPasswordRequired: "Por favor, introduce la contraseña de enlace",
      baseDnRequired: "Por favor, introduce el DN base",
      userFilterRequired: "Por favor, introduce el filtro de usuario",
      userAttrRequired: "Por favor, introduce el atributo de usuario",
      emailAttrRequired: "Por favor, introduce el atributo de correo electrónico",
      displayNameAttrRequired: "Por favor, introduce el atributo de nombre para mostrar",
      defaultRoleRequired: "Por favor, introduce el rol predeterminado",
      test: {
        title: "Probar conexión LDAP",
        username: "Nombre de usuario",
        password: "Contraseña",
        test: "Probar",
        cancel: "Cancelar",
        usernameRequired: "Por favor, introduce el nombre de usuario",
        passwordRequired: "Por favor, introduce la contraseña"
      },
      tlsDivider: "Configuración de TLS",
      startTls: "Habilitar TLS",
      insecure: "No comprobar el certificado",
      caCert: "Certificado de CA",
      caCertPlaceholder: `-----BEGIN CERTIFICATE-----
...`,
      clientCert: "Certificado de cliente",
      clientCertPlaceholder: "Por favor, introduce el certificado de cliente",
      clientKey: "Clave de cliente",
      clientKeyPlaceholder: "No modificar",
      importTitle: "Importar usuarios de LDAP",
      username: "Nombre de usuario",
      email: "Correo electrónico",
      fullName: "Nombre completo",
      importStatus: "Estado de importación",
      importTypeBound: "Vinculado",
      checkAll: "Seleccionar todo",
      timeout: "Tiempo de espera",
      timeoutTooltip: "Tiempo de espera para la conexión LDAP (segundos)"
    },
    smtp: {
      enabled: "Habilitar SMTP",
      host: "Host de SMTP",
      port: "Puerto de SMTP",
      username: "Nombre de usuario de SMTP",
      password: "Contraseña de SMTP",
      encryption: "Cifrado",
      encryptionNone: "Ninguno",
      encryptionRequired: "Se requiere cifrado.",
      encryptionSslTls: "SSL/TLS",
      encryptionStartTls: "STARTTLS",
      fromAddress: "Dirección del remitente",
      fromAddressInvalid: "Dirección de correo electrónico no válida.",
      fromAddressRequired: "La dirección del remitente es obligatoria.",
      fromName: "Nombre del remitente",
      fromNamePlaceholder: "Notificaciones del sistema",
      adminEmails: "Correos de administradores",
      adminEmailsTooltip: "Direcciones de correo que reciben notificaciones de administrador.",
      adminEmailsPlaceholder: "Introducir direcciones de correo",
      hostRequired: "El host de SMTP es obligatorio.",
      portRequired: "El puerto de SMTP es obligatorio.",
      sendTestEmail: "Enviar correo electrónico de prueba",
      testConnection: "Probar conexión",
      testConnectionTitle: "Probar conexión SMTP",
      testEmailRecipient: "Dirección de correo electrónico del destinatario",
      testEmailRecipientInvalid: "Dirección de correo electrónico no válida.",
      testEmailRecipientRequired: "La dirección de correo electrónico del destinatario es obligatoria.",
      usernameRequired: "El nombre de usuario es obligatorio.",
      templateDivider: "Ajustes de la plantilla",
      resetPasswordTemplate: "Plantilla para restablecer la contraseña",
      userLockedTemplate: "Plantilla de usuario bloqueado",
      mfaCodeTemplate: "Plantilla de código MFA",
      mfaDisabledTemplate: "Plantilla de notificación de MFA deshabilitado",
      emailChangeCodeTemplate: "Plantilla del código de cambio de correo",
      emailChangeNoticeTemplate: "Plantilla del aviso de cambio de correo",
      activationTemplate: "Plantilla de correo de activación de cuenta",
      activationTemplateTooltip: "Correo enviado a nuevos usuarios cuando no se establece contraseña.",
      passwordExpiryTemplate: "Plantilla de aviso de caducidad de contraseña",
      loginFailureLockTemplate: "Plantilla de bloqueo por fallos de inicio de sesión",
      inactiveLockTemplate: "Plantilla de bloqueo por inactividad",
      templateReference: "Referencia de plantillas",
      templateRef: {
        title: "Referencia de plantillas",
        variables: "Variables",
        syntaxTab: "Sintaxis",
        focusHint: "Sitúe el cursor en un editor de plantilla para ver aquí sus variables.",
        otherTemplates: "Otras plantillas",
        allTemplates: "Todas las plantillas",
        syntaxIntro: "Las plantillas usan la sintaxis Go html/template. El HTML de los valores se escapa automáticamente. Las funciones personalizadas como upper o trim no están disponibles.",
        copied: "Copiado.",
        copyFailed: "No se pudo copiar.",
        groups: {
          action: "Acciones",
          comparison: "Comparaciones",
          logic: "Lógica",
          function: "Funciones"
        },
        vars: {
          Username: "Nombre de usuario",
          FullName: "Nombre completo",
          Email: "Correo de la cuenta",
          UserID: "ID de usuario",
          Avatar: "URL del avatar",
          Password: "Contraseña temporal",
          Code: "Código de verificación",
          ActivationURL: "Enlace de activación de la cuenta",
          Expires: "Fecha de caducidad",
          DaysLeft: "Días hasta que caduque la contraseña",
          PasswordExpiresAt: "Fecha de caducidad de la contraseña",
          OldEmail: "Correo antes del cambio",
          NewEmail: "Correo después del cambio"
        },
        syntax: {
          field: "Insertar el valor de un campo.",
          if: "Mostrar una rama cuando la condición es verdadera.",
          with: "Usar el campo como valor actual dentro del bloque.",
          comment: "Este texto no aparece en el correo.",
          eq: "Verdadero cuando los dos valores son iguales.",
          ne: "Verdadero cuando los dos valores son distintos.",
          lt: "Verdadero cuando el primer valor es menor que el segundo.",
          le: "Verdadero cuando el primer valor es menor o igual que el segundo.",
          gt: "Verdadero cuando el primer valor es mayor que el segundo.",
          ge: "Verdadero cuando el primer valor es mayor o igual que el segundo.",
          and: "Verdadero cuando todos los valores no están vacíos.",
          or: "Verdadero cuando algún valor no está vacío.",
          not: "Negar una condición.",
          len: "Longitud del valor.",
          printf: "Dar formato a un valor.",
          urlquery: "Escapar un valor para una consulta de URL."
        }
      },
      loadError: "Error al cargar la configuración SMTP: {{error}}",
      saveSuccess: "Configuración SMTP guardada correctamente.",
      saveError: "Error al guardar la configuración SMTP: {{error}}",
      testError: "Error en la prueba de conexión SMTP: {{error}}",
      testResult: "Resultado de la prueba",
      testSuccess: "Conexion exitosa!",
      testFailed: "Conexion fallida: {{error}}"
    },
    toolsets: {
      name: "Nombre",
      type: "Tipo",
      status: "Estado",
      description: "Descripción",
      configuration: "Configuración",
      create: "Crear conjunto de herramientas",
      edit: "Editar conjunto de herramientas",
      test: "Probar conexión",
      viewTools: "Ver herramientas",
      viewConfig: "Ver configuración",
      tools: "Herramientas",
      noTools: "No hay herramientas disponibles",
      searchPlaceholder: "Buscar conjuntos de herramientas...",
      namePlaceholder: "Ingrese el nombre del conjunto de herramientas",
      descriptionPlaceholder: "Ingrese la descripción del conjunto de herramientas",
      typePlaceholder: "Seleccione el tipo",
      nameRequired: "Por favor ingrese el nombre del conjunto de herramientas",
      typeRequired: "Por favor seleccione el tipo",
      fieldRequired: "Por favor ingrese {{field}}",
      invalidJSON: "Formato JSON inválido",
      fetchFailed: "Error al obtener conjuntos de herramientas",
      fetchTypeDefinitionsFailed: "Error al obtener definiciones de tipos de conjuntos de herramientas",
      createSuccess: "Conjunto de herramientas creado exitosamente",
      createFailed: "Error al crear conjunto de herramientas",
      updateSuccess: "Conjunto de herramientas actualizado exitosamente",
      updateFailed: "Error al actualizar conjunto de herramientas",
      deleteSuccess: "Conjunto de herramientas eliminado exitosamente",
      deleteFailed: "Error al eliminar conjunto de herramientas",
      presetTag: "Predefinida",
      scopeUser: "Conjuntos de usuario",
      scopeAll: "Todos los conjuntos",
      presetDisabledEdit: "Los conjuntos integrados no se pueden editar.",
      presetDisabledDelete: "Los conjuntos integrados no se pueden eliminar.",
      testSuccess: "Prueba de conexión del conjunto de herramientas exitosa",
      testFailed: "Prueba de conexión del conjunto de herramientas fallida",
      testFailedDetail: "Prueba de conexión del conjunto de herramientas fallida: {{error}}",
      statusUpdateSuccess: "Estado actualizado correctamente",
      statusUpdateFailed: "No se pudo actualizar el estado",
      tooltipEnableToolSet: "Habilitar este conjunto de herramientas",
      tooltipDisableToolSet: "Deshabilitar este conjunto de herramientas",
      deleteConfirm: "¿Está seguro de que desea eliminar este conjunto de herramientas?",
      parameters: "Parámetros",
      fetchToolsFailed: "Error al obtener herramientas",
      debug: "Depurar herramienta",
      backToList: "Volver",
      debugTitle: "Depuración de herramienta",
      selectTool: "Seleccionar herramienta",
      selectToolPlaceholder: "Seleccione una herramienta para depurar",
      switchToCodeEditor: "Cambiar al editor JSON",
      switchToFormEditor: "Cambiar al editor de formulario",
      noParameters: "Esta herramienta no tiene parámetros",
      callTool: "Ejecutar",
      callToolFailed: "Error al llamar a la herramienta",
      result: "Resultado",
      selectToolFirst: "Por favor seleccione primero una herramienta",
      mcp: {
        form: {
          endpoint: {
            label: "Punto final",
            description: "El punto final del servidor MCP"
          },
          protocol: {
            label: "Protocolo",
            description: "El protocolo del servidor MCP"
          },
          auth_type: {
            label: "Tipo de autenticación",
            description: "El tipo de autenticación"
          },
          username: {
            label: "Nombre de usuario",
            description: "El nombre de usuario del servidor MCP"
          },
          password: {
            label: "Contraseña",
            description: "La contraseña del servidor MCP"
          },
          args: {
            label: "Argumentos",
            description: "Opciones opcionales del cliente MCP. Claves admitidas: headers (o header) como un objeto de pares nombre/valor de cabeceras HTTP; proxy como una URL http/https/socks5/socks5h."
          },
          token: {
            label: "Token Bearer",
            description: "El token Bearer del servidor MCP"
          },
          approval_tools: {
            label: "Herramientas de aprobación",
            description: "Herramientas MCP que requieren una tarjeta de aprobación antes de ejecutarse"
          },
          audit_tools: {
            label: "Herramientas de auditoría",
            description: "Herramientas MCP que escriben un registro de auditoría al ejecutarse. Una lista vacía usa las herramientas de aprobación."
          }
        }
      }
    },
    organizations: {
      title: "Gestión de organizaciones",
      create: "Crear organización",
      edit: "Editar organización",
      deleteConfirm: "Eliminar organización",
      deleteConfirmContent: "¿Está seguro de que desea eliminar esta organización? Esta acción no se puede deshacer.",
      fetchFailed: "Error al obtener organizaciones",
      createSuccess: "Organización creada exitosamente",
      createFailed: "Error al crear organización",
      updateSuccess: "Organización actualizada exitosamente",
      updateFailed: "Error al actualizar organización",
      deleteSuccess: "Organización eliminada exitosamente",
      deleteFailed: "Error al eliminar organización",
      name: "Nombre",
      nameRequired: "Por favor ingrese el nombre de la organización",
      slug: "Slug",
      slugTooltip: "Identificador único opcional. Solo se permiten letras, dígitos, guiones, guiones bajos y puntos.",
      slugInvalid: "El slug solo puede contener letras, dígitos, guiones, guiones bajos y puntos",
      description: "Descripción",
      status: "Estado",
      active: "Activo",
      disabled: "Inactivo",
      searchPlaceholder: "Buscar organizaciones...",
      createdAt: "Fecha de creación",
      detail: "Detalles de la organización",
      users: {
        title: "Usuarios de la organización",
        add: "Agregar usuario",
        addSuccess: "Usuario agregado a la organización exitosamente",
        addFailed: "Error al agregar usuario a la organización",
        updateRolesSuccess: "Roles de usuario actualizados exitosamente",
        updateRolesFailed: "Error al actualizar roles de usuario",
        removeSuccess: "Usuario eliminado de la organización exitosamente",
        removeFailed: "Error al eliminar usuario de la organización",
        fetchFailed: "Error al obtener usuarios de la organización",
        username: "Nombre de usuario",
        email: "Correo electrónico",
        fullName: "Nombre completo",
        status: "Estado",
        roles: "Roles",
        editRoles: "Editar roles",
        remove: "Eliminar",
        searchPlaceholder: "Buscar usuarios...",
        user: "Usuario",
        userRequired: "Por favor, selecciona un usuario",
        selectUser: "Seleccionar un usuario",
        selectRoles: "Seleccionar roles",
        removeConfirm: "Eliminar usuario",
        removeConfirmContent: "¿Estás seguro de que quieres eliminar este usuario de esta organización? Esto también eliminará todos sus roles en esta organización."
      }
    }
  },
  audit: {
    title: "Registros de auditoría",
    filter: {
      username: "Nombre de usuario",
      action: "Acción",
      status: "Estado",
      dateRange: "Rango de fechas",
      search: "Buscar",
      reset: "Restablecer"
    },
    columns: {
      username: "Nombre de usuario"
    }
  },
  menu: {
    system: "Gestión del sistema",
    settings: "Ajustes del sistema",
    audit: "Registros de auditoría"
  }
};
export {
  e as default
};
