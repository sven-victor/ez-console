const e = {
  title: "Systemhantering",
  settings: {
    title: "Systeminställningar",
    tabs: {
      security: "Säkerhetsinställningar",
      oauth: "OAuth2.0-autentisering",
      ldap: "LDAP-autentisering",
      smtp: "SMTP-inställningar",
      base: "Grundinställningar",
      toolSets: "Verktygssättinställningar",
      skills: "Färdigheter",
      aiModels: "AI-modellinställningar",
      organizations: "Organisationshantering",
      task: "Uppgiftsinställningar",
      rateLimit: "Hastighetsbegränsning"
    },
    rateLimit: {
      enabled: "Aktivera hastighetsbegränsning",
      enabledHint: "Av: den här regeln ignoreras och nästa lager gäller.",
      storeLabel: "Lagring",
      failOpen: "Öppna vid fel",
      defaults: "Standarddelade hinkar",
      anonymous: "Anonym (IP)",
      user: "Användare",
      serviceAccount: "Tjänstekonto",
      routeRules: "Ruttregler",
      createRule: "Skapa regel",
      editRule: "Redigera regel",
      deleteConfirm: "Ta bort den här regeln?",
      subjectType: "Subjekt",
      subjectId: "Subjekt-ID",
      subjectIdHint: "Tomt = alla subjekt av den här typen",
      subjectName: "Subjekt",
      subjectAll: "Alla",
      selectUser: "Välj användare",
      selectServiceAccount: "Välj tjänstekonto",
      method: "Metod",
      path: "Sökväg",
      pathHint: "Gin-fullständig sökväg, t.ex. /api/ai/chat/sessions/:sessionId. Tomt = delad hink.",
      rate: "Hastighet",
      period: "Period",
      burst: "Burst",
      quota: "Dagskvot",
      quotaPeriod: "Kvotperiod",
      memoryWarn: "Klusterläge med minneslagring: gränserna gäller per nod. Använd rate_limit.store=redis för klusteromfattande gränser.",
      resetAll: "Återställ alla räknare",
      resetAllConfirm: "Återställ alla hastighets- och kvot-räknare? Blockerade klienter tillåts omedelbart.",
      resetSubject: "Återställ räknare",
      resetSubjectConfirm: "Återställ den delade hinkens räknare för den här subjekttypen?",
      resetRule: "Återställ räknare",
      resetRuleConfirm: "Återställ räknare för den här regeln?",
      resetSuccess: "Räknare återställda",
      resetFailed: "Kunde inte återställa räknare"
    },
    task: {
      maxConcurrent: "Max antal samtidiga uppgifter",
      maxConcurrentTooltip: "Maximalt antal uppgifter som kan köras samtidigt.",
      aiChatRetentionDays: "Bevaring av AI-chatt (dagar)",
      aiChatRetentionDaysTooltip: "Bevarandetid för AI-chattsessioner baserat på tiden för den senaste konversationen.",
      taskLogRetentionDays: "Bevaring av uppgiftsloggar (dagar)",
      taskLogRetentionDaysTooltip: "Bevarandetid för uppgiftskörningsloggar och historik över tidigare körningar.",
      auditLogRetentionDays: "Bevaring av granskningsloggar (dagar)",
      auditLogRetentionDaysTooltip: "Bevarandetid för granskningsloggar.",
      logStorageBackend: "Logglagring",
      logStorageBackendTooltip: "Var körningsloggar lagras. Databas lagrar loggar i programmets databas.",
      logStoragePlaceholder: "Välj backend",
      logStorageDatabase: "Databas",
      logStorage: {
        database: "Databas"
      },
      fields: {
        task_max_concurrent: "Max samtidiga uppgifter",
        task_ai_chat_retention_days: "AI-chatt-kvarhållning (dagar)",
        task_log_retention_days: "Kvarhållning av uppgiftsloggar (dagar)",
        task_audit_log_retention_days: "Kvarhållning av granskningsloggar (dagar)"
      }
    },
    skills: {
      title: "AI Agent-färdigheter",
      name: "Namn",
      description: "Beskrivning",
      category: "Kategori",
      domain: "Domän",
      create: "Skapa färdighet",
      createSkill: "Skapa färdighet",
      editSkill: "Redigera färdighet",
      upload: "Ladda upp",
      editFiles: "Redigera filer",
      cloneSkill: "Klona färdighet",
      cloneNameDefault: "{{name}} (kopia)",
      cloneSuccess: "Färdighet klonad",
      cloneFailed: "Det gick inte att klona färdigheten",
      actionManageFiles: "Hantera filer",
      actionPreview: "Förhandsvisa",
      actionEditMetadata: "Redigera metadata",
      actionClone: "Klona",
      actionDelete: "Ta bort",
      deleteSkillConfirm: "Ta bort denna färdighet?",
      deleteSkillConfirmDescription: "Färdigheten och alla filer tas bort. Detta kan inte ångras.",
      fetchFailed: "Kunde inte hämta färdigheter",
      createSuccess: "Färdighet skapad",
      createFailed: "Kunde inte skapa färdighet",
      updateSuccess: "Färdighet uppdaterad",
      updateFailed: "Kunde inte uppdatera färdighet",
      deleteSuccess: "Färdighet borttagen",
      deleteFailed: "Kunde inte ta bort färdighet",
      presetTag: "Förinställd",
      presetDisabledManageFiles: "Inbyggda färdigheter kan inte redigera filer.",
      presetDisabledEditMetadata: "Inbyggda färdigheter kan inte ändra metadata.",
      presetDisabledDelete: "Inbyggda färdigheter kan inte tas bort.",
      statusForAi: "AI-chatt",
      scopeUser: "Användarfärdigheter",
      scopeAll: "Alla färdigheter",
      statusUpdateSuccess: "Färdighetsstatus uppdaterad",
      statusUpdateFailed: "Kunde inte uppdatera färdighetsstatus",
      tooltipEnableSkillForAi: "Aktivera denna färdighet för AI-chatt",
      tooltipDisableSkillForAi: "Inaktivera denna färdighet för AI-chatt",
      uploadSuccess: "Färdighet uppladdad",
      uploadFailed: "Uppladdning misslyckades",
      previewFailed: "Kunde inte ladda förhandsgranskning",
      selectFile: "Välj en fil",
      file: "Fil (.md eller .zip)",
      initialContent: "Initialt SKILL.md-innehåll (valfritt)",
      aiToolsLoadFailed: "Kunde inte ladda AI-verktygsbindningar",
      aiToolsOrgHint: "Bindningar sparas per organisation. Använd organisationsväljaren eller X-Scope-OrgID.",
      aiToolsNoOrg: "Välj en organisation för att konfigurera bindningar.",
      aiToolsetNoTools: "Inga verktyg i detta verktygspaket.",
      aiToolsetsEmpty: "Inga AI-verktygspaket för denna organisation.",
      wildcardPatterns: "Jokertecken (valfritt)",
      wildcardPatternsHelp: "Använd * för toolset_id eller tool_name (t.ex. *:sleep, uuid:*).",
      addWildcardRow: "Lägg till mönsterrad",
      patternToolsetAll: "* (alla verktygspaket)",
      patternToolsetPlaceholder: "Verktygspaket-ID",
      patternToolNameAll: "* (alla verktyg)",
      patternToolNamePlaceholder: "Verktygsnamn",
      editor: {
        backToSkills: "Tillbaka till färdigheter",
        skill: "Färdighet",
        file: "Fil",
        folder: "Mapp",
        save: "Spara",
        saved: "Sparad",
        delete: "Ta bort",
        deleted: "Borttagen",
        rename: "Byt namn",
        renamed: "Omdöpt",
        open: "Öppna",
        newFile: "Ny fil",
        newFolder: "Ny mapp",
        loading: "Laddar...",
        selectFileToEdit: "Välj en fil att redigera",
        failedToLoadFile: "Kunde inte ladda filen",
        failedToSave: "Kunde inte spara",
        failedToDelete: "Kunde inte ta bort",
        failedToRename: "Kunde inte byta namn",
        failedToMove: "Kunde inte flytta",
        moved: "Flyttad",
        nameRequired: "Namn krävs",
        fileNameExtension: "Filnamnet måste sluta med .md eller .txt",
        onlyMdTxtAllowed: "Endast .md- och .txt-filer är tillåtna",
        fileCreated: "Fil skapad",
        folderCreated: "Mapp skapad",
        failedToCreateFile: "Kunde inte skapa fil",
        failedToCreateFolder: "Kunde inte skapa mapp",
        deleteConfirm: "Ta bort?",
        deleteConfirmContent: "Ta bort {{path}}?",
        deleteConfirmContentDir: "Ta bort {{path}}? Mappen och allt innehåll kommer att tas bort.",
        newFileTitle: "Ny fil",
        newFolderTitle: "Ny mapp",
        folderName: "Mappnamn",
        fileName: "Filnamn",
        create: "Skapa",
        renameTitle: "Byt namn",
        previewTitle: "Förhandsgranskning av färdighet",
        placeholderNewFile: "filename.md eller filename.txt",
        placeholderFolder: "folder-name",
        placeholderFileName: "name.md",
        presetReadOnly: "Detta är en inbyggd färdighet. Filer är skrivskyddade; använd förhandsgranskning."
      }
    },
    days: "dagar",
    minutes: "minuter",
    fetchFailed: "Det gick inte att hämta systeminställningar",
    updateSuccess: "Systeminställningarna har uppdaterats",
    updateFailed: "Det gick inte att uppdatera systeminställningarna",
    base: {
      name: "Namn",
      logo: "Logotyp",
      homePage: "Hem",
      disableLocalUserLogin: "Inaktivera lokal användare",
      disableLocalUserLoginTooltip: "Inaktivera lokal användare, endast gällande när andra autentiseringsmetoder är aktiverade",
      enableMultiOrg: "Aktivera multiorganisation",
      enableMultiOrgTooltip: "Aktivera multiorganisationsfunktionen. När den är aktiverad kan organisationer hanteras i fliken Organisationshantering.",
      enableSkillToolBinding: "Koppla AI-verktyg till färdigheter",
      enableSkillToolBindingTooltip: "När det är aktiverat begränsar AI-chatten verktyg enligt färdighetsbindningar (inom rollbehörigheter).",
      showToolCalls: "Visa verktygsanrop",
      showToolCallsTooltip: "När det är aktiverat visar AI-chatten serververktygsanrop under varje assistentmeddelande. Klientverktyg och bekräftelsekort ändras inte.",
      clearSiteCache: "Töm webbplatsens cache",
      clearSiteCacheConfirm: "Tömma alla programcacher på servern? Aktiva sessioner kan behöva logga in igen.",
      clearSiteCacheSuccess: "Webbplatsens cache har tömts",
      clearSiteCacheFailed: "Det gick inte att tömma webbplatsens cache"
    },
    security: {
      mfa: {
        label: "Tvinga multifaktorautentisering (MFA)",
        tooltip: "När detta är aktiverat måste alla användare ställa in och använda multifaktorautentisering för att logga in"
      },
      passwordComplexity: {
        label: "Lösenordskomplexitet",
        tooltip: "Ange komplexitetskraven för användarlösenord",
        options: {
          low: "Osäkert: Kan vara vilka tecken som helst",
          medium: "Medium: Måste innehålla minst två typer av versaler, gemener och siffror",
          high: "Säkert: Måste innehålla versaler, gemener och siffror",
          veryHigh: "Mycket säkert: Måste innehålla versaler, gemener, siffror och specialtecken"
        }
      },
      passwordMinLength: {
        label: "Minsta lösenordslängd",
        tooltip: "Ange minimilängdskravet för lösenord"
      },
      passwordExpiry: {
        label: "Lösenordets giltighetstid",
        tooltip: "Ange giltighetstiden för användarlösenord, 0 betyder att det aldrig går ut"
      },
      passwordExpiryNotify: {
        label: "Notis innan lösenord går ut",
        tooltip: "Antal dagar innan utgång för att skicka påminnelse via e-post. 0 inaktiverar notisen"
      },
      loginFailureLock: {
        label: "Automatisk kontolåsning efter inloggningsfel",
        tooltip: "När detta är aktiverat låses konton tillfälligt efter upprepade inloggningsfel"
      },
      loginFailureAttempts: {
        label: "Antal inloggningsförsök",
        tooltip: "Ange antalet misslyckade inloggningsförsök innan ett konto låses"
      },
      loginFailureLockoutMinutes: {
        label: "Inloggningsfel lockout (minuter)",
        tooltip: "Ange antalet minuter ett konto ska låsas efter ett angivet antal misslyckade inloggningsförsök"
      },
      historyPasswordCheck: {
        label: "Kontrollpolicy för lösenordshistorik",
        tooltip: "När detta är aktiverat kan användare inte återanvända nyligen använda lösenord"
      },
      historyPasswordCount: {
        label: "Antal lösenord i historiken",
        tooltip: "Ange antalet senaste lösenord att kontrollera"
      },
      inactiveAccountLock: {
        label: "Låsning av inaktivt konto",
        tooltip: "Ange antalet dagar efter vilka inaktiva konton låses, 0 betyder ingen låsning"
      },
      sessionTimeout: {
        label: "Sessionstimeout",
        tooltip: "Ange den automatiska timeoutperioden för användarsessioner"
      },
      sessionIdleTimeout: {
        label: "Sessionstid utan aktivitet",
        tooltip: "Ange den automatiska timeoutperioden för användarsessioner efter inaktivitet"
      }
    },
    oauth: {
      testConnection: {
        button: "Testa anslutning",
        failed: "Testa anslutning misslyckades: {{error}}",
        success: "Testa anslutning lyckades",
        callbackFailed: "Testa anslutning misslyckades",
        missingRequiredParameters: "Vänligen ange de obligatoriska parametrarna",
        responseUserInfoIsNull: "Användarinformationen är null",
        responseUserIsNull: "Användaren är null",
        oauthUserInfo: "OAuth-användarinformation",
        loginUserInfo: "Inloggningsanvändarinformation"
      },
      enabled: {
        label: "Aktivera OAuth2.0-autentisering",
        tooltip: "När detta är aktiverat kan användare logga in med tredjeparts OAuth-tjänster"
      },
      provider: {
        label: "OAuth-leverantör",
        tooltip: "Välj OAuth2.0-autentiseringstjänstleverantör",
        options: {
          github: "GitHub",
          google: "Google",
          dingtalk: "DingTalk",
          wechat: "WeChat",
          autoDiscover: "Auto Discover",
          custom: "Anpassad"
        },
        required: "Vänligen välj en OAuth-leverantör"
      },
      clientId: {
        label: "Klient-ID",
        tooltip: "Klient-ID för OAuth-applikationen",
        required: "Vänligen ange klient-ID"
      },
      clientSecret: {
        label: "Klienthemlighet",
        tooltip: "Klienthemlighet för OAuth-applikationen",
        required: "Vänligen ange klienthemligheten",
        unchanged: "Lämna oförändrad"
      },
      wellknownEndpoint: {
        label: "Wellknown-slutpunkt",
        tooltip: "Wellknown-slutpunkts-URL för OAuth-tjänsten",
        required: "Vänligen ange wellknown-slutpunkts-URL",
        invalidUrl: "Vänligen ange en giltig URL"
      },
      authEndpoint: {
        label: "Auktoriseringsslutpunkt",
        tooltip: "Auktoriseringsslutpunkts-URL för OAuth-tjänsten",
        required: "Vänligen ange auktoriseringsslutpunkts-URL",
        invalidUrl: "Vänligen ange en giltig URL"
      },
      tokenEndpoint: {
        label: "Tokenslutpunkt",
        tooltip: "Tokenslutpunkts-URL för OAuth-tjänsten",
        required: "Vänligen ange tokenslutpunkts-URL",
        invalidUrl: "Vänligen ange en giltig URL"
      },
      userInfoEndpoint: {
        label: "Användarinfo-slutpunkt",
        tooltip: "Användarinformationsslutpunkts-URL för OAuth-tjänsten",
        required: "Vänligen ange användarinformationsslutpunkts-URL",
        invalidUrl: "Vänligen ange en giltig URL"
      },
      scope: {
        label: "Omfattning",
        tooltip: "Auktoriseringsomfattning för OAuth-förfrågningar, flera värden åtskilda med mellanslag",
        required: "Vänligen ange auktoriseringsomfattningen"
      },
      redirectUri: {
        label: "Omdirigerings-URI",
        tooltip: "Omdirigerings-URI efter att OAuth2.0-autentisering har slutförts",
        required: "Vänligen ange omdirigerings-URI",
        invalidUrl: "Vänligen ange en giltig URL"
      },
      autoCreateUser: {
        label: "Skapa användare automatiskt",
        tooltip: "När detta är aktiverat skapar systemet automatiskt konton för användare som loggar in via OAuth för första gången"
      },
      defaultRole: {
        label: "Standardroll",
        tooltip: "Standardrollen som tilldelas användare som registrerats via OAuth",
        required: "Vänligen ange en standardroll när automatisk användarskapande är aktiverat"
      },
      iconUrl: {
        label: "Ikon-URL",
        tooltip: "Ikon-URL:en för OAuth-leverantören som visas på inloggningssidan",
        required: "Vänligen ange ikon-URL",
        invalidUrl: "Vänligen ange en giltig URL"
      },
      displayName: {
        label: "Visningsnamn",
        tooltip: "Visningsnamnet för OAuth-leverantören som visas på inloggningssidan",
        required: "Vänligen ange visningsnamnet"
      },
      mfaEnabled: {
        label: "Aktivera MFA",
        tooltip: "Aktivera MFA för OAuth-inloggning (endast gällande när MFA är aktiverat av användaren)"
      },
      fieldMapping: {
        title: "Fältmappning",
        presetDescription: 'Använder för närvarande förinställd fältmappningskonfiguration. För att anpassa, välj "Anpassad" leverantör',
        autoDetectHint: "Fältmappning är valfritt. Om det inte anges kommer systemet automatiskt att upptäcka lämpliga fält",
        emailField: {
          label: "E-postfält",
          tooltip: "Fältnamn för e-post i OAuth-användarinformation",
          required: "Vänligen ange e-postfältets namn"
        },
        usernameField: {
          label: "Användarnamnsfält",
          tooltip: "Fältnamn för användarnamn i OAuth-användarinformation",
          required: "Vänligen ange användarnamnsfältets namn"
        },
        fullNameField: {
          label: "Fullständigt namnfält",
          tooltip: "Fältnamn för fullständigt namn i OAuth-användarinformation"
        },
        avatarField: {
          label: "Avatarfält",
          tooltip: "Fältnamn för avatar-URL i OAuth-användarinformation"
        },
        roleField: {
          label: "Rollfält",
          tooltip: "Fältnamn för roll i OAuth-användarinformation (om leverantören returnerar rollinformation)"
        }
      },
      roleMappingMode: {
        label: "Rollmappningsläge",
        tooltip: "Styr hur användarroller synkroniseras från OAuth2-leverantören",
        infoTitle: "Information om rollmappningsläge",
        options: {
          disabled: {
            label: "Inaktiverad",
            description: "Ignorerar rollinformation från OAuth2-leverantören. Nya användare tilldelas standardrollen och befintliga användare behåller sina nuvarande roller."
          },
          new_user_only: {
            label: "Endast nya användare",
            description: "Använder OAuth2-roller endast för nyligen skapade användare. Befintliga användare behåller alltid sina nuvarande rolltilldelningar."
          },
          temporary: {
            label: "Tillfällig (endast session)",
            description: "Tillämpar OAuth2-roller endast för den aktuella sessionen utan att spara dem i databasen. Om användaren loggar in via en annan metod används de i databasen lagrade rollerna."
          },
          enforce: {
            label: "Tvinga",
            description: "Skriver alltid över användarroller med OAuth2-roller när de är tillgängliga och sparar dem i databasen. Använd detta när OAuth2-leverantören är den auktoritativa källan för roller."
          }
        }
      }
    },
    ldap: {
      enabled: "Aktivera LDAP-autentisering",
      serverUrl: "LDAP-server-URL",
      bindDn: "Bind DN",
      bindPassword: "Bind-lösenord",
      baseDn: "Base DN",
      userFilter: "Användarfilter",
      userAttr: "Användarattribut",
      emailAttr: "E-postattribut",
      displayNameAttr: "Visningsnamnsattribut",
      autoCreateUser: "Skapa användare automatiskt",
      defaultRole: "Standardroll",
      importUsers: "Importera LDAP-användare",
      testConnection: "Testa anslutning",
      import: "Importera användare",
      save: "Spara inställningar",
      loadError: "Det gick inte att ladda LDAP-inställningar: {{error}}",
      saveSuccess: "LDAP-inställningarna har uppdaterats",
      saveError: "Det gick inte att uppdatera LDAP-inställningarna",
      testError: "Det gick inte att testa LDAP-anslutningen: {{error}}",
      importSuccess: "LDAP-användare har importerats",
      importError: "Det gick inte att importera LDAP-användare",
      serverUrlRequired: "Vänligen ange LDAP-server-URL",
      bindDnRequired: "Vänligen ange bind DN",
      bindPasswordRequired: "Vänligen ange bind-lösenord",
      baseDnRequired: "Vänligen ange base DN",
      userFilterRequired: "Vänligen ange användarfilter",
      userAttrRequired: "Vänligen ange användarattribut",
      emailAttrRequired: "Vänligen ange e-postattribut",
      displayNameAttrRequired: "Vänligen ange visningsnamnsattribut",
      defaultRoleRequired: "Vänligen ange standardroll",
      test: {
        title: "Testa LDAP-anslutning",
        username: "Användarnamn",
        password: "Lösenord",
        test: "Testa",
        cancel: "Avbryt",
        usernameRequired: "Vänligen ange användarnamn",
        passwordRequired: "Vänligen ange lösenord"
      },
      tlsDivider: "TLS-konfiguration",
      startTls: "Aktivera TLS",
      insecure: "Kontrollera inte certifikat",
      caCert: "CA-certifikat",
      caCertPlaceholder: `-----BEGIN CERTIFICATE-----
...`,
      clientCert: "Klientcertifikat",
      clientCertPlaceholder: "Vänligen ange klientcertifikatet",
      clientKey: "Klientnyckel",
      clientKeyPlaceholder: "Ändra inte",
      importTitle: "Importera LDAP-användare",
      username: "Användarnamn",
      email: "E-post",
      fullName: "Fullständigt namn",
      importStatus: "Importstatus",
      importTypeBound: "Bunden",
      checkAll: "Markera alla",
      timeout: "Timeout",
      timeoutTooltip: "LDAP-anslutningstid (sekunder)"
    },
    smtp: {
      enabled: "Aktivera SMTP",
      host: "SMTP-värd",
      port: "SMTP-port",
      username: "SMTP-användarnamn",
      password: "SMTP-lösenord",
      encryption: "Kryptering",
      encryptionNone: "Ingen",
      encryptionRequired: "Kryptering krävs.",
      encryptionSslTls: "SSL/TLS",
      encryptionStartTls: "STARTTLS",
      fromAddress: "Från-adress",
      fromAddressInvalid: "Ogiltig e-postadress.",
      fromAddressRequired: "Från-adress krävs.",
      fromName: "Från-namn",
      fromNamePlaceholder: "Systemmeddelanden",
      adminEmails: "Admin-e-postadresser",
      adminEmailsTooltip: "E-postadresser som tar emot adminmeddelanden.",
      adminEmailsPlaceholder: "Ange e-postadresser",
      hostRequired: "SMTP-värd krävs.",
      portRequired: "SMTP-port krävs.",
      sendTestEmail: "Skicka test-e-post",
      testConnection: "Testa anslutning",
      testConnectionTitle: "Testa SMTP-anslutning",
      testEmailRecipient: "Mottagarens e-postadress",
      testEmailRecipientInvalid: "Ogiltig e-postadress.",
      testEmailRecipientRequired: "Mottagarens e-postadress krävs.",
      usernameRequired: "Användarnamn krävs.",
      templateDivider: "Mallinställningar",
      resetPasswordTemplate: "Mall för återställning av lösenord",
      userLockedTemplate: "Mall för låst användare",
      mfaCodeTemplate: "Mall för MFA-kod",
      mfaDisabledTemplate: "Mall för avisering om inaktiverad MFA",
      emailChangeCodeTemplate: "Mall för kod vid e-poständring",
      emailChangeNoticeTemplate: "Mall för avisering vid e-poständring",
      activationTemplate: "E-postmall för kontoaktivering",
      activationTemplateTooltip: "E-post som skickas till nya användare utan lösenord.",
      passwordExpiryTemplate: "Mall för lösenordsutgångspåminnelse",
      loginFailureLockTemplate: "Mall för låsning vid misslyckad inloggning",
      inactiveLockTemplate: "Mall för låsning av inaktivt konto",
      templateReference: "Mallreferens",
      templateRef: {
        title: "Mallreferens",
        variables: "Variabler",
        syntaxTab: "Syntax",
        focusHint: "Fokusera en malleditor för att visa dess variabler här.",
        otherTemplates: "Andra mallar",
        allTemplates: "Alla mallar",
        syntaxIntro: "Mallar använder Go html/template. HTML i fältvärden escapeas automatiskt. Egna funktioner som upper eller trim finns inte.",
        copied: "Kopierat.",
        copyFailed: "Det gick inte att kopiera.",
        groups: {
          action: "Åtgärder",
          comparison: "Jämförelser",
          logic: "Logik",
          function: "Funktioner"
        },
        vars: {
          Username: "Användarnamn",
          FullName: "Fullständigt namn",
          Email: "Kontots e-postadress",
          UserID: "Användar-ID",
          Avatar: "Avatar-URL",
          Password: "Tillfälligt lösenord",
          Code: "Verifieringskod",
          ActivationURL: "Länk för kontoaktivering",
          Expires: "Utgångstid",
          DaysLeft: "Dagar tills lösenordet går ut",
          PasswordExpiresAt: "Lösenordets utgångstid",
          OldEmail: "E-postadress före bytet",
          NewEmail: "E-postadress efter bytet"
        },
        syntax: {
          field: "Infoga ett fältvärde.",
          if: "Visa en gren när villkoret är sant.",
          with: "Använd fältet som aktuellt värde i blocket.",
          comment: "Den här texten tas inte med i mejlet.",
          eq: "Sant när de två värdena är lika.",
          ne: "Sant när de två värdena skiljer sig.",
          lt: "Sant när det första värdet är mindre än det andra.",
          le: "Sant när det första värdet är mindre än eller lika med det andra.",
          gt: "Sant när det första värdet är större än det andra.",
          ge: "Sant när det första värdet är större än eller lika med det andra.",
          and: "Sant när varje värde är icke-tomt.",
          or: "Sant när något värde är icke-tomt.",
          not: "Negera ett villkor.",
          len: "Värdets längd.",
          printf: "Formatera ett värde.",
          urlquery: "Escapa ett värde för en URL-fråga."
        }
      },
      loadError: "Det gick inte att läsa SMTP-inställningar: {{error}}",
      saveSuccess: "SMTP-inställningarna har sparats.",
      saveError: "Det gick inte att spara SMTP-inställningarna: {{error}}",
      testError: "SMTP-anslutningstest misslyckades: {{error}}",
      testResult: "Testresultat",
      testSuccess: "Anslutningen lyckades!",
      testFailed: "Anslutningen misslyckades: {{error}}"
    },
    toolsets: {
      name: "Namn",
      type: "Typ",
      status: "Status",
      description: "Beskrivning",
      configuration: "Konfiguration",
      create: "Skapa verktygsset",
      edit: "Redigera verktygsset",
      test: "Testa anslutning",
      viewTools: "Visa verktyg",
      viewConfig: "Visa konfiguration",
      tools: "Verktyg",
      noTools: "Inga verktyg tillgängliga",
      searchPlaceholder: "Sök verktygsset...",
      namePlaceholder: "Ange verktygsset-namn",
      descriptionPlaceholder: "Ange verktygsset-beskrivning",
      typePlaceholder: "Välj typ",
      nameRequired: "Vänligen ange verktygsset-namn",
      typeRequired: "Vänligen välj typ",
      fieldRequired: "Vänligen ange {{field}}",
      invalidJSON: "Ogiltigt JSON-format",
      fetchFailed: "Misslyckades med att hämta verktygsset",
      fetchTypeDefinitionsFailed: "Misslyckades med att hämta verktygsset-typdefinitioner",
      createSuccess: "Verktygsset skapat framgångsrikt",
      createFailed: "Misslyckades med att skapa verktygsset",
      updateSuccess: "Verktygsset uppdaterat framgångsrikt",
      updateFailed: "Misslyckades med att uppdatera verktygsset",
      deleteSuccess: "Verktygsset borttaget framgångsrikt",
      deleteFailed: "Misslyckades med att ta bort verktygsset",
      presetTag: "Förinställd",
      scopeUser: "Användarverktygsset",
      scopeAll: "Alla verktygsset",
      presetDisabledEdit: "Inbyggda verktygsset kan inte redigeras.",
      presetDisabledDelete: "Inbyggda verktygsset kan inte tas bort.",
      testSuccess: "Verktygsset-anslutningstest lyckades",
      testFailed: "Verktygsset-anslutningstest misslyckades",
      testFailedDetail: "Verktygsset-anslutningstest misslyckades: {{error}}",
      statusUpdateSuccess: "Status uppdaterad",
      statusUpdateFailed: "Det gick inte att uppdatera status",
      tooltipEnableToolSet: "Aktivera detta verktygsset",
      tooltipDisableToolSet: "Inaktivera detta verktygsset",
      deleteConfirm: "Är du säker på att du vill ta bort detta verktygsset?",
      parameters: "Parametrar",
      fetchToolsFailed: "Misslyckades med att hämta verktyg",
      debug: "Felsök verktyg",
      backToList: "Tillbaka",
      debugTitle: "Verktygsfelsökning",
      selectTool: "Välj verktyg",
      selectToolPlaceholder: "Välj ett verktyg att felsöka",
      switchToCodeEditor: "Byt till JSON-redigeraren",
      switchToFormEditor: "Byt till formulärredigeraren",
      noParameters: "Det här verktyget har inga parametrar",
      callTool: "Kör",
      callToolFailed: "Verktygsanropet misslyckades",
      result: "Resultat",
      selectToolFirst: "Vänligen välj ett verktyg först",
      mcp: {
        form: {
          endpoint: {
            label: "Slutpunkt",
            description: "MCP-serverns slutpunkt"
          },
          protocol: {
            label: "Protokoll",
            description: "MCP-serverns protokoll"
          },
          auth_type: {
            label: "Autentiseringstyp",
            description: "Autentiseringstypen"
          },
          username: {
            label: "Användarnamn",
            description: "Användarnamnet för MCP-servern"
          },
          password: {
            label: "Lösenord",
            description: "Lösenordet för MCP-servern"
          },
          args: {
            label: "Argument",
            description: "Valfria MCP-klientalternativ. Stödda nycklar: headers (eller header) som ett objekt med HTTP-huvudnamn och värden; proxy som en http/https/socks5/socks5h-URL."
          },
          token: {
            label: "Bearer-token",
            description: "Bearer-token för MCP-servern"
          },
          approval_tools: {
            label: "Godkännandeverktyg",
            description: "MCP-verktyg som kräver godkännande innan de körs"
          },
          audit_tools: {
            label: "Granskningsverktyg",
            description: "MCP-verktyg som skriver en granskningslogg när de körs. En tom lista faller tillbaka till godkännandeverktyg."
          }
        }
      }
    },
    organizations: {
      title: "Organisationshantering",
      create: "Skapa organisation",
      edit: "Redigera organisation",
      deleteConfirm: "Ta bort organisation",
      deleteConfirmContent: "Är du säker på att du vill ta bort denna organisation?",
      fetchFailed: "Misslyckades med att hämta organisationer",
      createSuccess: "Organisation skapad framgångsrikt",
      createFailed: "Misslyckades med att skapa organisation",
      updateSuccess: "Organisation uppdaterad framgångsrikt",
      updateFailed: "Misslyckades med att uppdatera organisation",
      deleteSuccess: "Organisation borttaget framgångsrikt",
      deleteFailed: "Misslyckades med att ta bort organisation",
      name: "Namn",
      nameRequired: "Vänligen ange organisationens namn",
      slug: "Slug",
      slugTooltip: "Valfri unik identifierare. Endast bokstäver, siffror, bindestreck, understreck och punkter tillåtna.",
      slugInvalid: "Slug får bara innehålla bokstäver, siffror, bindestreck, understreck och punkter",
      description: "Beskrivning",
      status: "Status",
      active: "Aktiv",
      disabled: "Inaktiv",
      searchPlaceholder: "Sök organisationer...",
      createdAt: "Skapad",
      detail: "Organisationens detaljer",
      users: {
        title: "Organisationens användare",
        add: "Lägg till användare",
        addSuccess: "Användare tillagd till organisationen framgångsrikt",
        addFailed: "Misslyckades med att lägga till användare till organisationen",
        updateRolesSuccess: "Användarroller uppdaterade framgångsrikt",
        updateRolesFailed: "Misslyckades med att uppdatera användarroller",
        removeSuccess: "Användare borttagen från organisationen framgångsrikt",
        removeFailed: "Misslyckades med att ta bort användare från organisationen",
        fetchFailed: "Misslyckades med att hämta organisationsanvändare",
        username: "Användarnamn",
        email: "E-post",
        fullName: "Fullständigt namn",
        status: "Status",
        roles: "Roller",
        editRoles: "Redigera roller",
        remove: "Ta bort",
        searchPlaceholder: "Sök användare...",
        user: "Användare",
        userRequired: "Vänligen välj en användare",
        selectUser: "Välj en användare",
        selectRoles: "Välj roller",
        removeConfirm: "Ta bort användare",
        removeConfirmContent: "Är du säker på att du vill ta bort denna användare från organisationen? Detta kommer också att ta bort alla deras roller i denna organisation."
      }
    }
  },
  audit: {
    title: "Granskningsloggar",
    filter: {
      username: "Användarnamn",
      action: "Åtgärd",
      status: "Status",
      dateRange: "Datumintervall",
      search: "Sök",
      reset: "Återställ"
    },
    columns: {
      username: "Användarnamn"
    }
  },
  menu: {
    system: "Systemhantering",
    settings: "Systeminställningar",
    audit: "Granskningsloggar"
  }
};
export {
  e as default
};
