const e = {
  title: "Systemverwaltung",
  settings: {
    title: "Systemeinstellungen",
    tabs: {
      security: "Sicherheitseinstellungen",
      oauth: "OAuth2.0-Authentifizierung",
      ldap: "LDAP-Authentifizierung",
      smtp: "SMTP-Einstellungen",
      base: "Grundinställningar",
      toolSets: "Tool Sets Einstellungen",
      skills: "Fähigkeiten",
      aiModels: "AI Models Einstellungen",
      organizations: "Organisationsverwaltung",
      task: "Aufgabeneinstellungen",
      rateLimit: "Ratenbegrenzung"
    },
    rateLimit: {
      enabled: "Ratenbegrenzung aktivieren",
      enabledHint: "Aus: Diese Regel wird ignoriert und die nächste Ebene gilt.",
      storeLabel: "Speicher",
      failOpen: "Bei Fehler durchlassen",
      defaults: "Standard-Gemeinschaftskontingente",
      anonymous: "Anonym (IP)",
      user: "Benutzer",
      serviceAccount: "Dienstkonto",
      routeRules: "Routenregeln",
      createRule: "Regel erstellen",
      editRule: "Regel bearbeiten",
      deleteConfirm: "Diese Regel löschen?",
      subjectType: "Subjekt",
      subjectId: "Subjekt-ID",
      subjectIdHint: "Leer = alle Subjekte dieses Typs",
      subjectName: "Subjekt",
      subjectAll: "Alle",
      selectUser: "Benutzer auswählen",
      selectServiceAccount: "Dienstkonto auswählen",
      method: "Methode",
      path: "Pfad",
      pathHint: "Gin-Vollpfad, z. B. /api/ai/chat/sessions/:sessionId. Leer = gemeinsamer Bucket.",
      rate: "Rate",
      period: "Zeitraum",
      burst: "Burst",
      quota: "Tageskontingent",
      quotaPeriod: "Kontingentzeitraum",
      memoryWarn: "Cluster-Modus mit In-Memory-Store: Limits gelten pro Knoten. Verwenden Sie rate_limit.store=redis für clusterweite Limits.",
      resetAll: "Alle Zähler zurücksetzen",
      resetAllConfirm: "Alle Raten- und Kontingentzähler zurücksetzen? Derzeit blockierte Clients werden sofort zugelassen.",
      resetSubject: "Zähler zurücksetzen",
      resetSubjectConfirm: "Gemeinsame Bucket-Zähler für diesen Subjekttyp zurücksetzen?",
      resetRule: "Zähler zurücksetzen",
      resetRuleConfirm: "Zähler für diese Regel zurücksetzen?",
      resetSuccess: "Zähler zurückgesetzt",
      resetFailed: "Zähler konnten nicht zurückgesetzt werden"
    },
    task: {
      maxConcurrent: "Max. gleichzeitige Aufgaben",
      maxConcurrentTooltip: "Maximale Anzahl der gleichzeitig ausgeführten Aufgaben.",
      aiChatRetentionDays: "AI-Chat-Aufbewahrungszeit (Tage)",
      aiChatRetentionDaysTooltip: "Aufbewahrungszeit für AI-Chat-Sitzungen, basierend auf der letzten Konversationszeit.",
      taskLogRetentionDays: "Aufbewahrung von Task-Logs (Tage)",
      taskLogRetentionDaysTooltip: "Aufbewahrungszeit für Task-Ausführungsprotokolle und historische Task-Ausführungsaufzeichnungen.",
      auditLogRetentionDays: "Aufbewahrung von Audit-Logs (Tage)",
      auditLogRetentionDaysTooltip: "Aufbewahrungszeit für Audit-Logs.",
      logStorageBackend: "Protokollspeicher",
      logStorageBackendTooltip: "Wo Ausführungsprotokolle gespeichert werden. Datenbank speichert Protokolle in der Anwendungsdatenbank.",
      logStoragePlaceholder: "Backend auswählen",
      logStorageDatabase: "Datenbank",
      logStorage: {
        database: "Datenbank"
      },
      fields: {
        task_max_concurrent: "Maximale gleichzeitige Aufgaben",
        task_ai_chat_retention_days: "KI-Chat-Aufbewahrung (Tage)",
        task_log_retention_days: "Aufgabenprotokoll-Aufbewahrung (Tage)",
        task_audit_log_retention_days: "Audit-Log-Aufbewahrung (Tage)"
      }
    },
    skills: {
      title: "AI Agent Fähigkeiten",
      name: "Name",
      description: "Beschreibung",
      category: "Kategorie",
      domain: "Bereich",
      create: "Fähigkeit erstellen",
      createSkill: "Fähigkeit erstellen",
      editSkill: "Fähigkeit bearbeiten",
      upload: "Hochladen",
      editFiles: "Dateien bearbeiten",
      cloneSkill: "Fähigkeit klonen",
      cloneNameDefault: "{{name}} (Kopie)",
      cloneSuccess: "Fähigkeit geklont",
      cloneFailed: "Fähigkeit konnte nicht geklont werden",
      actionManageFiles: "Dateien verwalten",
      actionPreview: "Vorschau",
      actionEditMetadata: "Metadaten bearbeiten",
      actionClone: "Klonen",
      actionDelete: "Löschen",
      deleteSkillConfirm: "Diese Fähigkeit löschen?",
      deleteSkillConfirmDescription: "Die Fähigkeit und alle Dateien werden entfernt. Dies kann nicht rückgängig gemacht werden.",
      fetchFailed: "Fähigkeiten konnten nicht geladen werden",
      createSuccess: "Fähigkeit erstellt",
      createFailed: "Fähigkeit konnte nicht erstellt werden",
      updateSuccess: "Fähigkeit aktualisiert",
      updateFailed: "Fähigkeit konnte nicht aktualisiert werden",
      deleteSuccess: "Fähigkeit gelöscht",
      deleteFailed: "Fähigkeit konnte nicht gelöscht werden",
      presetTag: "Voreinstellung",
      presetDisabledManageFiles: "Integrierte Fähigkeiten können keine Dateien bearbeiten.",
      presetDisabledEditMetadata: "Metadaten integrierter Fähigkeiten können nicht geändert werden.",
      presetDisabledDelete: "Integrierte Fähigkeiten können nicht gelöscht werden.",
      statusForAi: "KI-Chat",
      scopeUser: "Benutzerfähigkeiten",
      scopeAll: "Alle Fähigkeiten",
      statusUpdateSuccess: "Fähigkeitsstatus aktualisiert",
      statusUpdateFailed: "Fähigkeitsstatus konnte nicht aktualisiert werden",
      tooltipEnableSkillForAi: "Diese Fähigkeit für den KI-Chat aktivieren",
      tooltipDisableSkillForAi: "Diese Fähigkeit für den KI-Chat deaktivieren",
      uploadSuccess: "Fähigkeit hochgeladen",
      uploadFailed: "Hochladen fehlgeschlagen",
      previewFailed: "Vorschau konnte nicht geladen werden",
      selectFile: "Bitte wählen Sie eine Datei",
      file: "Datei (.md oder .zip)",
      initialContent: "Initialer SKILL.md-Inhalt (optional)",
      aiToolsLoadFailed: "Laden der KI-Tool-Bindings fehlgeschlagen",
      aiToolsOrgHint: "Bindings werden pro Organisation gespeichert. Organisations-Umschalter oder X-Scope-OrgID verwenden.",
      aiToolsNoOrg: "Organisation wählen, um KI-Tool-Bindings zu konfigurieren.",
      aiToolsetNoTools: "Keine Tools in diesem Toolset.",
      aiToolsetsEmpty: "Keine KI-Toolsets für diese Organisation.",
      wildcardPatterns: "Wildcard-Muster (optional)",
      wildcardPatternsHelp: "* für toolset_id oder tool_name (z. B. *:sleep, uuid:*).",
      addWildcardRow: "Musterzeile hinzufügen",
      patternToolsetAll: "* (alle Toolsets)",
      patternToolsetPlaceholder: "Toolset-ID",
      patternToolNameAll: "* (alle Tools)",
      patternToolNamePlaceholder: "Tool-Name",
      editor: {
        backToSkills: "Zurück zu Fähigkeiten",
        skill: "Fähigkeit",
        file: "Datei",
        folder: "Ordner",
        save: "Speichern",
        saved: "Gespeichert",
        delete: "Löschen",
        deleted: "Gelöscht",
        rename: "Umbenennen",
        renamed: "Umbenannt",
        open: "Öffnen",
        newFile: "Neue Datei",
        newFolder: "Neuer Ordner",
        loading: "Wird geladen...",
        selectFileToEdit: "Wählen Sie eine Datei zum Bearbeiten",
        failedToLoadFile: "Datei konnte nicht geladen werden",
        failedToSave: "Speichern fehlgeschlagen",
        failedToDelete: "Löschen fehlgeschlagen",
        failedToRename: "Umbenennen fehlgeschlagen",
        failedToMove: "Verschieben fehlgeschlagen",
        moved: "Verschoben",
        nameRequired: "Name ist erforderlich",
        fileNameExtension: "Dateiname muss mit .md oder .txt enden",
        onlyMdTxtAllowed: "Nur .md- und .txt-Dateien sind erlaubt",
        fileCreated: "Datei erstellt",
        folderCreated: "Ordner erstellt",
        failedToCreateFile: "Datei konnte nicht erstellt werden",
        failedToCreateFolder: "Ordner konnte nicht erstellt werden",
        deleteConfirm: "Löschen?",
        deleteConfirmContent: "{{path}} löschen?",
        deleteConfirmContentDir: "{{path}} löschen? Der Ordner und alle Inhalte werden entfernt.",
        newFileTitle: "Neue Datei",
        newFolderTitle: "Neuer Ordner",
        folderName: "Ordnername",
        fileName: "Dateiname",
        create: "Erstellen",
        renameTitle: "Umbenennen",
        previewTitle: "Fähigkeitsvorschau",
        placeholderNewFile: "filename.md oder filename.txt",
        placeholderFolder: "ordner-name",
        placeholderFileName: "name.md",
        presetReadOnly: "Dies ist eine eingebaute Fähigkeit. Dateien sind schreibgeschützt; nutzen Sie die Vorschau."
      }
    },
    days: "Tage",
    minutes: "Minuten",
    fetchFailed: "Systemeinstellungen konnten nicht abgerufen werden",
    updateSuccess: "Systemeinstellungen erfolgreich aktualisiert",
    updateFailed: "Systemeinstellungen konnten nicht aktualisiert werden",
    base: {
      name: "Name",
      logo: "Logo",
      homePage: "Startseite",
      disableLocalUserLogin: "Lokale Benutzeranmeldung deaktivieren",
      disableLocalUserLoginTooltip: "Lokale Benutzeranmeldung deaktivieren, nur gültig, wenn andere Authentifizierungsmethoden aktiviert sind",
      enableMultiOrg: "Multi-Organisation aktivieren",
      enableMultiOrgTooltip: "Multi-Organisations-Funktion aktivieren. Wenn aktiviert, können Organisationen im Tab Organisationsverwaltung verwaltet werden.",
      enableSkillToolBinding: "KI-Tools mit Skills verknüpfen",
      enableSkillToolBindingTooltip: "Wenn aktiviert, schränkt der KI-Chat die Tools nach Skill-Bindings ein (weiterhin innerhalb der Rollen-KI-Tool-Berechtigungen).",
      showToolCalls: "Tool-Aufrufe anzeigen",
      showToolCallsTooltip: "Wenn aktiviert, zeigt der KI-Chat Server-Tool-Aufrufe unter jeder Assistentennachricht. Client-Tools und Bestätigungskarten bleiben unverändert.",
      clearSiteCache: "Website-Cache leeren",
      clearSiteCacheConfirm: "Alle serverseitigen Anwendungs-Caches leeren? Aktive Sitzungen müssen sich ggf. erneut anmelden.",
      clearSiteCacheSuccess: "Website-Cache erfolgreich geleert",
      clearSiteCacheFailed: "Website-Cache konnte nicht geleert werden"
    },
    security: {
      mfa: {
        label: "Multi-Faktor-Authentifizierung (MFA) erzwingen",
        tooltip: "Wenn aktiviert, müssen alle Benutzer die Multi-Faktor-Authentifizierung einrichten und verwenden, um sich anzumelden"
      },
      passwordComplexity: {
        label: "Passwortkomplexität",
        tooltip: "Legen Sie die Komplexitätsanforderungen für Benutzerpasswörter fest",
        options: {
          low: "Unsicher: Kann beliebige Zeichen enthalten",
          medium: "Mittel: Muss mindestens zwei Arten von Großbuchstaben, Kleinbuchstaben und Zahlen enthalten",
          high: "Sicher: Muss Großbuchstaben, Kleinbuchstaben und Zahlen enthalten",
          veryHigh: "Sehr sicher: Muss Großbuchstaben, Kleinbuchstaben, Zahlen und Sonderzeichen enthalten"
        }
      },
      passwordMinLength: {
        label: "Minimale Passwortlänge",
        tooltip: "Legen Sie die Mindestlängenanforderung für Passwörter fest"
      },
      passwordExpiry: {
        label: "Passwortablaufzeit",
        tooltip: "Legen Sie die Ablaufzeit für Benutzerpasswörter fest. 0 bedeutet, dass sie nie ablaufen"
      },
      passwordExpiryNotify: {
        label: "Passwortablauf-Benachrichtigung",
        tooltip: "Anzahl der Tage vor dem Ablauf, an denen eine Erinnerungs-E-Mail gesendet wird. 0 deaktiviert die Benachrichtigung"
      },
      loginFailureLock: {
        label: "Automatische Kontosperrung nach Anmeldefehlern",
        tooltip: "Wenn aktiviert, werden Konten nach aufeinanderfolgenden Anmeldefehlern vorübergehend gesperrt"
      },
      loginFailureAttempts: {
        label: "Anmeldefehlerversuche",
        tooltip: "Legen Sie die Anzahl der fehlgeschlagenen Anmeldeversuche fest, bevor ein Konto gesperrt wird"
      },
      loginFailureLockoutMinutes: {
        label: "Sperrdauer bei Anmeldefehler (Minuten)",
        tooltip: "Legen Sie die Anzahl der Minuten fest, für die ein Konto nach einer bestimmten Anzahl fehlgeschlagener Anmeldeversuche gesperrt wird"
      },
      historyPasswordCheck: {
        label: "Richtlinie zur Überprüfung des Passwortverlaufs",
        tooltip: "Wenn aktiviert, können Benutzer kürzlich verwendete Passwörter nicht wiederverwenden"
      },
      historyPasswordCount: {
        label: "Anzahl der Passwörter im Verlauf",
        tooltip: "Legen Sie die Anzahl der letzten Passwörter fest, die überprüft werden sollen"
      },
      inactiveAccountLock: {
        label: "Sperrung inaktiver Konten",
        tooltip: "Legen Sie die Anzahl der Tage fest, nach denen inaktive Konten gesperrt werden. 0 bedeutet keine Sperrung"
      },
      sessionTimeout: {
        label: "Sitzungs-Timeout",
        tooltip: "Legen Sie die automatische Timeout-Periode für Benutzersitzungen fest"
      },
      sessionIdleTimeout: {
        label: "Sitzungs-Inaktivitäts-Timeout",
        tooltip: "Legen Sie die automatische Timeout-Periode für Benutzersitzungen nach Inaktivität fest"
      }
    },
    oauth: {
      testConnection: {
        button: "Verbindung testen",
        failed: "Verbindungstest fehlgeschlagen: {{error}}",
        success: "Verbindungstest erfolgreich",
        callbackFailed: "Verbindungstest fehlgeschlagen",
        missingRequiredParameters: "Bitte geben Sie die erforderlichen Parameter ein",
        responseUserInfoIsNull: "Die Benutzerinformationen sind null",
        responseUserIsNull: "Der Benutzer ist null",
        oauthUserInfo: "OAuth-Benutzerinformationen",
        loginUserInfo: "Login-Benutzerinformationen"
      },
      enabled: {
        label: "OAuth2.0-Authentifizierung aktivieren",
        tooltip: "Wenn aktiviert, können sich Benutzer mit OAuth-Diensten von Drittanbietern anmelden"
      },
      provider: {
        label: "OAuth-Anbieter",
        tooltip: "Wählen Sie den OAuth2.0-Authentifizierungsdienstanbieter aus",
        options: {
          github: "GitHub",
          google: "Google",
          dingtalk: "DingTalk",
          wechat: "WeChat",
          autoDiscover: "Auto Discover",
          custom: "Benutzerdefiniert"
        },
        required: "Bitte wählen Sie einen OAuth-Anbieter aus"
      },
      clientId: {
        label: "Client-ID",
        tooltip: "Client-ID der OAuth-Anwendung",
        required: "Bitte geben Sie die Client-ID ein"
      },
      clientSecret: {
        label: "Client-Geheimnis",
        tooltip: "Client-Geheimnis der OAuth-Anwendung",
        required: "Bitte geben Sie das Client-Geheimnis ein",
        unchanged: "Bitte geben Sie das Client-Geheimnis ein"
      },
      wellknownEndpoint: {
        label: "Wellknown-Endpunkt",
        tooltip: "Wellknown-Endpunkt-URL des OAuth-Dienstes",
        required: "Bitte geben Sie die URL des Wellknown-Endpunkts ein",
        invalidUrl: "Bitte geben Sie eine gültige URL ein"
      },
      authEndpoint: {
        label: "Autorisierungsendpunkt",
        tooltip: "Autorisierungsendpunkt-URL des OAuth-Dienstes",
        required: "Bitte geben Sie die URL des Autorisierungsendpunkts ein",
        invalidUrl: "Bitte geben Sie eine gültige URL ein"
      },
      tokenEndpoint: {
        label: "Token-Endpunkt",
        tooltip: "Token-Endpunkt-URL des OAuth-Dienstes",
        required: "Bitte geben Sie die URL des Token-Endpunkts ein",
        invalidUrl: "Bitte geben Sie eine gültige URL ein"
      },
      userInfoEndpoint: {
        label: "Benutzerinfo-Endpunkt",
        tooltip: "Benutzerinformationsendpunkt-URL des OAuth-Dienstes",
        required: "Bitte geben Sie die URL des Benutzerinfo-Endpunkts ein",
        invalidUrl: "Bitte geben Sie eine gültige URL ein"
      },
      scope: {
        label: "Bereich",
        tooltip: "Autorisierungsbereich für OAuth-Anfragen, mehrere Werte durch Leerzeichen getrennt",
        required: "Bitte geben Sie den Autorisierungsbereich ein"
      },
      redirectUri: {
        label: "Weiterleitungs-URI",
        tooltip: "Weiterleitungs-URI nach Abschluss der OAuth2.0-Authentifizierung",
        required: "Bitte geben Sie die Weiterleitungs-URI ein",
        invalidUrl: "Bitte geben Sie eine gültige URL ein"
      },
      autoCreateUser: {
        label: "Benutzer automatisch erstellen",
        tooltip: "Wenn aktiviert, erstellt das System automatisch Konten für Benutzer, die sich zum ersten Mal über OAuth anmelden"
      },
      defaultRole: {
        label: "Standardrolle",
        tooltip: "Die Standardrolle, die Benutzern zugewiesen wird, die sich über OAuth registrieren",
        required: "Bitte geben Sie eine Standardrolle ein, wenn die automatische Benutzererstellung aktiviert ist"
      },
      iconUrl: {
        label: "Symbol-URL",
        tooltip: "Die Symbol-URL des OAuth-Anbieters, die auf der Anmeldeseite angezeigt wird",
        required: "Bitte geben Sie die Symbol-URL ein",
        invalidUrl: "Bitte geben Sie eine gültige URL ein"
      },
      displayName: {
        label: "Anzeigename",
        tooltip: "Der Anzeigename des OAuth-Anbieters, der auf der Anmeldeseite angezeigt wird",
        required: "Bitte geben Sie den Anzeigenamen ein"
      },
      mfaEnabled: {
        label: "MFA aktivieren",
        tooltip: "Wenn aktiviert, wird die MFA-Authentifizierung für OAuth-Anmeldungen erzwungen"
      },
      fieldMapping: {
        title: "Feldzuordnung",
        presetDescription: 'Derzeit wird eine voreingestellte Feldzuordnungskonfiguration verwendet. Um sie anzupassen, wählen Sie bitte den Anbieter "Benutzerdefiniert" aus',
        autoDetectHint: "Die Feldzuordnung ist optional. Wenn nicht angegeben, erkennt das System automatisch die entsprechenden Felder",
        emailField: {
          label: "E-Mail-Feld",
          tooltip: "Feldname für E-Mail in OAuth-Benutzerinformationen",
          required: "Bitte geben Sie den E-Mail-Feldnamen ein"
        },
        usernameField: {
          label: "Benutzernamenfeld",
          tooltip: "Feldname für Benutzername in OAuth-Benutzerinformationen",
          required: "Bitte geben Sie den Benutzernamen-Feldnamen ein"
        },
        fullNameField: {
          label: "Vollständiger Name-Feld",
          tooltip: "Feldname für den vollständigen Namen in OAuth-Benutzerinformationen"
        },
        avatarField: {
          label: "Avatar-Feld",
          tooltip: "Feldname für Avatar-URL in OAuth-Benutzerinformationen"
        },
        roleField: {
          label: "Rollenfeld",
          tooltip: "Feldname für Rolle in OAuth-Benutzerinformationen (wenn der Anbieter Rolleninformationen zurückgibt)"
        }
      },
      roleMappingMode: {
        label: "Rollenzuordnungsmodus",
        tooltip: "Steuert, wie Benutzerrollen vom OAuth2-Anbieter synchronisiert werden",
        infoTitle: "Informationen zum Rollenzuordnungsmodus",
        options: {
          disabled: {
            label: "Deaktiviert",
            description: "Ignoriert Rolleninformationen vom OAuth2-Anbieter. Neue Benutzer erhalten die Standardrolle und bestehende Benutzer behalten ihre aktuellen Rollen."
          },
          new_user_only: {
            label: "Nur neue Benutzer",
            description: "Verwendet OAuth2-Rollen nur für neu erstellte Benutzer. Bestehende Benutzer behalten immer ihre aktuellen Rollenzuweisungen."
          },
          temporary: {
            label: "Temporär (nur Sitzung)",
            description: "Wendet OAuth2-Rollen nur für die aktuelle Sitzung an, ohne sie in der Datenbank zu speichern. Bei Anmeldung über andere Methoden werden die in der Datenbank gespeicherten Rollen verwendet."
          },
          enforce: {
            label: "Erzwingen",
            description: "Überschreibt Benutzerrollen immer mit OAuth2-Rollen, wenn verfügbar, und speichert sie in der Datenbank. Verwenden Sie dies, wenn der OAuth2-Anbieter die maßgebliche Quelle für Rollen ist."
          }
        }
      }
    },
    ldap: {
      enabled: "LDAP-Authentifizierung aktivieren",
      serverUrl: "LDAP-Server-URL",
      bindDn: "Bind-DN",
      bindPassword: "Bind-Passwort",
      baseDn: "Basis-DN",
      userFilter: "Benutzerfilter",
      userAttr: "Benutzerattribut",
      emailAttr: "E-Mail-Attribut",
      displayNameAttr: "Anzeigenamenattribut",
      autoCreateUser: "Benutzer automatisch erstellen",
      defaultRole: "Standardrolle",
      importUsers: "LDAP-Benutzer importieren",
      testConnection: "Verbindung testen",
      import: "Benutzer importieren",
      save: "Einstellungen speichern",
      loadError: "LDAP-Einstellungen konnten nicht geladen werden: {{error}}",
      saveSuccess: "LDAP-Einstellungen erfolgreich aktualisiert",
      saveError: "LDAP-Einstellungen konnten nicht aktualisiert werden",
      testError: "LDAP-Verbindungstest fehlgeschlagen: {{error}}",
      importSuccess: "LDAP-Benutzer erfolgreich importiert",
      importError: "LDAP-Benutzer konnten nicht importiert werden",
      serverUrlRequired: "Bitte geben Sie die LDAP-Server-URL ein",
      bindDnRequired: "Bitte geben Sie den Bind-DN ein",
      bindPasswordRequired: "Bitte geben Sie das Bind-Passwort ein",
      baseDnRequired: "Bitte geben Sie den Basis-DN ein",
      userFilterRequired: "Bitte geben Sie den Benutzerfilter ein",
      userAttrRequired: "Bitte geben Sie das Benutzerattribut ein",
      emailAttrRequired: "Bitte geben Sie das E-Mail-Attribut ein",
      displayNameAttrRequired: "Bitte geben Sie das Anzeigenamenattribut ein",
      defaultRoleRequired: "Bitte geben Sie die Standardrolle ein",
      test: {
        title: "LDAP-Verbindung testen",
        username: "Benutzername",
        password: "Passwort",
        test: "Testen",
        cancel: "Abbrechen",
        usernameRequired: "Bitte geben Sie den Benutzernamen ein",
        passwordRequired: "Bitte geben Sie das Passwort ein"
      },
      tlsDivider: "TLS-Konfiguration",
      startTls: "TLS aktivieren",
      insecure: "Zertifikat nicht überprüfen",
      caCert: "CA-Zertifikat",
      caCertPlaceholder: `-----BEGIN CERTIFICATE-----
...`,
      clientCert: "Client-Zertifikat",
      clientCertPlaceholder: "Bitte geben Sie das Client-Zertifikat ein",
      clientKey: "Client-Schlüssel",
      clientKeyPlaceholder: "Nicht ändern",
      importTitle: "LDAP-Benutzer importieren",
      username: "Benutzername",
      email: "E-Mail",
      fullName: "Vollständiger Name",
      importStatus: "Importstatus",
      importTypeBound: "Gebunden",
      checkAll: "Alle auswählen",
      timeout: "Timeout",
      timeoutTooltip: "LDAP-Verbindungstimeout (Sekunden)"
    },
    smtp: {
      enabled: "SMTP aktivieren",
      host: "SMTP-Host",
      port: "SMTP-Port",
      username: "SMTP-Benutzername",
      password: "SMTP-Passwort",
      encryption: "Verschlüsselung",
      encryptionNone: "Keine",
      encryptionRequired: "Verschlüsselung ist erforderlich.",
      encryptionSslTls: "SSL/TLS",
      encryptionStartTls: "STARTTLS",
      fromAddress: "Absenderadresse",
      fromAddressInvalid: "Ungültige E-Mail-Adresse.",
      fromAddressRequired: "Absenderadresse ist erforderlich.",
      fromName: "Absendername",
      fromNamePlaceholder: "Systembenachrichtigungen",
      adminEmails: "Admin-E-Mails",
      adminEmailsTooltip: "E-Mail-Adressen, die Admin-Benachrichtigungen erhalten.",
      adminEmailsPlaceholder: "E-Mail-Adressen eingeben",
      hostRequired: "SMTP-Host ist erforderlich.",
      portRequired: "SMTP-Port ist erforderlich.",
      sendTestEmail: "Test-E-Mail senden",
      testConnection: "Verbindung testen",
      testConnectionTitle: "SMTP-Verbindung testen",
      testEmailRecipient: "Empfänger-E-Mail-Adresse",
      testEmailRecipientInvalid: "Ungültige E-Mail-Adresse.",
      testEmailRecipientRequired: "Empfänger-E-Mail-Adresse ist erforderlich.",
      usernameRequired: "Benutzername ist erforderlich.",
      templateDivider: "Vorlageneinstellungen",
      resetPasswordTemplate: "Vorlage zum Zurücksetzen des Passworts",
      userLockedTemplate: "Vorlage für gesperrte Benutzer",
      mfaCodeTemplate: "MFA-Code-Vorlage",
      mfaDisabledTemplate: "Vorlage für MFA-Deaktivierungsbenachrichtigung",
      emailChangeCodeTemplate: "Vorlage für den E-Mail-Änderungscode",
      emailChangeNoticeTemplate: "Vorlage für die E-Mail-Änderungsbenachrichtigung",
      activationTemplate: "Kontoaktivierungs-E-Mail-Vorlage",
      activationTemplateTooltip: "E-Mail, die an neue Benutzer gesendet wird, wenn kein Passwort gesetzt ist.",
      passwordExpiryTemplate: "Vorlage für Passwortablauf-Erinnerung",
      loginFailureLockTemplate: "Vorlage für Sperre nach Login-Fehlern",
      inactiveLockTemplate: "Vorlage für Sperre bei Inaktivität",
      templateReference: "Vorlagenreferenz",
      templateRef: {
        title: "Vorlagenreferenz",
        variables: "Variablen",
        syntaxTab: "Syntax",
        focusHint: "Fokussieren Sie einen Vorlageneditor, um dessen Variablen hier zu sehen.",
        otherTemplates: "Andere Vorlagen",
        allTemplates: "Alle Vorlagen",
        syntaxIntro: "Vorlagen verwenden Go html/template. HTML in Feldwerten wird automatisch maskiert. Eigene Funktionen wie upper oder trim sind nicht verfügbar.",
        copied: "Kopiert.",
        copyFailed: "Kopieren fehlgeschlagen.",
        groups: {
          action: "Aktionen",
          comparison: "Vergleiche",
          logic: "Logik",
          function: "Funktionen"
        },
        vars: {
          Username: "Benutzername",
          FullName: "Vollständiger Name",
          Email: "E-Mail-Adresse des Kontos",
          UserID: "Benutzer-ID",
          Avatar: "Avatar-URL",
          Password: "Temporäres Passwort",
          Code: "Bestätigungscode",
          ActivationURL: "Link zur Kontoaktivierung",
          Expires: "Ablaufzeit",
          DaysLeft: "Tage bis zum Ablauf des Passworts",
          PasswordExpiresAt: "Ablaufzeit des Passworts",
          OldEmail: "E-Mail-Adresse vor der Änderung",
          NewEmail: "E-Mail-Adresse nach der Änderung"
        },
        syntax: {
          field: "Einen Feldwert einfügen.",
          if: "Einen Zweig anzeigen, wenn die Bedingung wahr ist.",
          with: "Das Feld innerhalb des Blocks als aktuellen Wert verwenden.",
          comment: "Dieser Text erscheint nicht in der E-Mail.",
          eq: "Wahr, wenn die beiden Werte gleich sind.",
          ne: "Wahr, wenn sich die beiden Werte unterscheiden.",
          lt: "Wahr, wenn der erste Wert kleiner als der zweite ist.",
          le: "Wahr, wenn der erste Wert kleiner oder gleich dem zweiten ist.",
          gt: "Wahr, wenn der erste Wert größer als der zweite ist.",
          ge: "Wahr, wenn der erste Wert größer oder gleich dem zweiten ist.",
          and: "Wahr, wenn jeder Wert nicht leer ist.",
          or: "Wahr, wenn ein Wert nicht leer ist.",
          not: "Bedingung negieren.",
          len: "Länge des Werts.",
          printf: "Einen Wert formatieren.",
          urlquery: "Einen Wert für eine URL-Abfrage maskieren."
        }
      },
      loadError: "SMTP-Einstellungen konnten nicht geladen werden: {{error}}",
      saveSuccess: "SMTP-Einstellungen wurden erfolgreich gespeichert.",
      saveError: "SMTP-Einstellungen konnten nicht gespeichert werden: {{error}}",
      testError: "SMTP-Verbindungstest fehlgeschlagen: {{error}}",
      testResult: "Testergebnis",
      testSuccess: "Verbindung erfolgreich!",
      testFailed: "Verbindung fehlgeschlagen: {{error}}"
    },
    toolsets: {
      name: "Name",
      type: "Typ",
      status: "Status",
      description: "Beschreibung",
      configuration: "Konfiguration",
      create: "Toolset erstellen",
      edit: "Toolset bearbeiten",
      test: "Verbindung testen",
      viewTools: "Werkzeuge anzeigen",
      viewConfig: "Konfiguration anzeigen",
      tools: "Werkzeuge",
      noTools: "Keine Werkzeuge verfügbar",
      searchPlaceholder: "Toolsets suchen...",
      namePlaceholder: "Toolset-Name eingeben",
      descriptionPlaceholder: "Toolset-Beschreibung eingeben",
      typePlaceholder: "Typ auswählen",
      nameRequired: "Bitte geben Sie den Toolset-Namen ein",
      typeRequired: "Bitte wählen Sie einen Typ aus",
      fieldRequired: "Bitte geben Sie {{field}} ein",
      invalidJSON: "Ungültiges JSON-Format",
      fetchFailed: "Toolsets konnten nicht abgerufen werden",
      fetchTypeDefinitionsFailed: "Toolset-Typdefinitionen konnten nicht abgerufen werden",
      createSuccess: "Toolset erfolgreich erstellt",
      createFailed: "Toolset konnte nicht erstellt werden",
      updateSuccess: "Toolset erfolgreich aktualisiert",
      updateFailed: "Toolset konnte nicht aktualisiert werden",
      deleteSuccess: "Toolset erfolgreich gelöscht",
      deleteFailed: "Toolset konnte nicht gelöscht werden",
      presetTag: "Voreinstellung",
      scopeUser: "Benutzer-Toolsets",
      scopeAll: "Alle Toolsets",
      presetDisabledEdit: "Integrierte Toolsets können nicht bearbeitet werden.",
      presetDisabledDelete: "Integrierte Toolsets können nicht gelöscht werden.",
      testSuccess: "Toolset-Verbindungstest erfolgreich",
      testFailed: "Toolset-Verbindungstest fehlgeschlagen",
      testFailedDetail: "Toolset-Verbindungstest fehlgeschlagen: {{error}}",
      statusUpdateSuccess: "Status erfolgreich aktualisiert",
      statusUpdateFailed: "Status konnte nicht aktualisiert werden",
      tooltipEnableToolSet: "Dieses Toolset aktivieren",
      tooltipDisableToolSet: "Dieses Toolset deaktivieren",
      deleteConfirm: "Sind Sie sicher, dass Sie dieses Toolset löschen möchten?",
      parameters: "Parameter",
      fetchToolsFailed: "Werkzeuge konnten nicht abgerufen werden",
      debug: "Werkzeug debuggen",
      backToList: "Zurück",
      debugTitle: "Werkzeug-Debug",
      selectTool: "Werkzeug auswählen",
      selectToolPlaceholder: "Wählen Sie ein Werkzeug zum Debuggen aus",
      switchToCodeEditor: "Zum JSON-Editor wechseln",
      switchToFormEditor: "Zum Formular-Editor wechseln",
      noParameters: "Dieses Werkzeug hat keine Parameter",
      callTool: "Ausführen",
      callToolFailed: "Werkzeugaufruf fehlgeschlagen",
      result: "Ergebnis",
      selectToolFirst: "Bitte wählen Sie zuerst ein Werkzeug aus",
      mcp: {
        form: {
          endpoint: {
            label: "Endpunkt",
            description: "Der Endpunkt des MCP-Servers"
          },
          protocol: {
            label: "Protokoll",
            description: "Das Protokoll des MCP-Servers"
          },
          auth_type: {
            label: "Authentifizierungstyp",
            description: "Der Authentifizierungstyp"
          },
          username: {
            label: "Benutzername",
            description: "Der Benutzername für den MCP-Server"
          },
          password: {
            label: "Passwort",
            description: "Das Passwort für den MCP-Server"
          },
          args: {
            label: "Argumente",
            description: "Optionale MCP-Client-Optionen. Unterstützte Schlüssel: headers (oder header) als Objekt aus HTTP-Header-Namen und -Werten; proxy als http/https/socks5/socks5h-URL."
          },
          token: {
            label: "Bearer-Token",
            description: "Das Bearer-Token für den MCP-Server"
          },
          approval_tools: {
            label: "Genehmigungswerkzeuge",
            description: "MCP-Tools, die vor der Ausführung eine Genehmigung erfordern"
          },
          audit_tools: {
            label: "Audit-Werkzeuge",
            description: "MCP-Tools, die bei der Ausführung ein Audit-Protokoll schreiben. Eine leere Liste fällt auf Genehmigungswerkzeuge zurück."
          }
        }
      }
    },
    organizations: {
      title: "Organisationen verwalten",
      create: "Organisation erstellen",
      edit: "Organisation bearbeiten",
      deleteConfirm: "Organisation löschen",
      deleteConfirmContent: "Sind Sie sicher, dass Sie diese Organisation löschen möchten?",
      fetchFailed: "Organisationen konnten nicht abgerufen werden",
      createSuccess: "Organisation erfolgreich erstellt",
      createFailed: "Organisation konnte nicht erstellt werden",
      updateSuccess: "Organisation erfolgreich aktualisiert",
      updateFailed: "Organisation konnte nicht aktualisiert werden",
      deleteSuccess: "Organisation erfolgreich gelöscht",
      deleteFailed: "Organisation konnte nicht gelöscht werden",
      name: "Name",
      nameRequired: "Bitte geben Sie den Namen der Organisation ein",
      slug: "Slug",
      slugTooltip: "Optionaler eindeutiger Bezeichner. Nur Buchstaben, Ziffern, Bindestriche, Unterstriche und Punkte erlaubt.",
      slugInvalid: "Slug darf nur Buchstaben, Ziffern, Bindestriche, Unterstriche und Punkte enthalten",
      description: "Beschreibung",
      status: "Status",
      active: "Aktiv",
      disabled: "Inaktiv",
      searchPlaceholder: "Organisationen suchen...",
      createdAt: "Erstellt am",
      detail: "Organisation Details",
      users: {
        title: "Organisation Benutzer",
        add: "Benutzer hinzufügen",
        addSuccess: "Benutzer erfolgreich zur Organisation hinzugefügt",
        addFailed: "Benutzer konnte nicht zur Organisation hinzugefügt werden",
        updateRolesSuccess: "Benutzerrollen erfolgreich aktualisiert",
        updateRolesFailed: "Benutzerrollen konnten nicht aktualisiert werden",
        removeSuccess: "Benutzer erfolgreich aus der Organisation entfernt",
        removeFailed: "Benutzer konnte nicht aus der Organisation entfernt werden",
        fetchFailed: "Organisationsbenutzer konnten nicht abgerufen werden",
        username: "Benutzername",
        email: "E-Mail",
        fullName: "Vollständiger Name",
        status: "Status",
        roles: "Rollen",
        editRoles: "Rollen bearbeiten",
        remove: "Entfernen",
        searchPlaceholder: "Benutzer suchen...",
        user: "Benutzer",
        userRequired: "Bitte wählen Sie einen Benutzer",
        selectUser: "Benutzer auswählen",
        selectRoles: "Rollen auswählen",
        removeConfirm: "Benutzer entfernen",
        removeConfirmContent: "Sind Sie sicher, dass Sie diesen Benutzer aus der Organisation entfernen möchten? Dies entfernt auch alle Rollen in dieser Organisation."
      }
    }
  },
  audit: {
    title: "Prüfprotokolle",
    filter: {
      username: "Benutzername",
      action: "Aktion",
      status: "Status",
      dateRange: "Datumsbereich",
      search: "Suchen",
      reset: "Zurücksetzen"
    },
    columns: {
      username: "Benutzername"
    }
  },
  menu: {
    system: "Systemverwaltung",
    settings: "Systemeinstellungen",
    audit: "Prüfprotokolle"
  }
};
export {
  e as default
};
