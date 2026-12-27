const e = {
  title: "Gestion du système",
  settings: {
    title: "Paramètres système",
    tabs: {
      security: "Paramètres de sécurité",
      oauth: "Authentification OAuth2.0",
      ldap: "Authentification LDAP",
      smtp: "Paramètres SMTP",
      base: "Paramètres de base",
      toolSets: "Paramètres d'ensembles d'outils",
      skills: "Compétences",
      aiModels: "Paramètres de modèles AI",
      organizations: "Gestion des organisations",
      task: "Paramètres des tâches",
      rateLimit: "Limitation de débit"
    },
    rateLimit: {
      enabled: "Activer la limitation de débit",
      enabledHint: "Désactivé : cette règle est ignorée et la couche suivante s'applique.",
      storeLabel: "Stockage",
      failOpen: "Laisser passer en cas d’échec",
      defaults: "Seaux partagés par défaut",
      anonymous: "Anonyme (IP)",
      user: "Utilisateur",
      serviceAccount: "Compte de service",
      routeRules: "Règles de route",
      createRule: "Créer une règle",
      editRule: "Modifier la règle",
      deleteConfirm: "Supprimer cette règle ?",
      subjectType: "Sujet",
      subjectId: "ID du sujet",
      subjectIdHint: "Vide = tous les sujets de ce type",
      subjectName: "Sujet",
      subjectAll: "Tous",
      selectUser: "Sélectionner un utilisateur",
      selectServiceAccount: "Sélectionner un compte de service",
      method: "Méthode",
      path: "Chemin",
      pathHint: "Chemin Gin complet, ex. /api/ai/chat/sessions/:sessionId. Vide = seau partagé.",
      rate: "Débit",
      period: "Période",
      burst: "Rafale",
      quota: "Quota journalier",
      quotaPeriod: "Période de quota",
      memoryWarn: "Mode cluster avec stockage mémoire : les limites sont par nœud. Utilisez rate_limit.store=redis pour des limites à l’échelle du cluster.",
      resetAll: "Réinitialiser tous les compteurs",
      resetAllConfirm: "Réinitialiser tous les compteurs de débit et de quota ? Les clients actuellement bloqués seront autorisés immédiatement.",
      resetSubject: "Réinitialiser les compteurs",
      resetSubjectConfirm: "Réinitialiser les compteurs du seau partagé pour ce type de sujet ?",
      resetRule: "Réinitialiser les compteurs",
      resetRuleConfirm: "Réinitialiser les compteurs de cette règle ?",
      resetSuccess: "Compteurs réinitialisés",
      resetFailed: "Échec de la réinitialisation des compteurs"
    },
    task: {
      maxConcurrent: "Tâches simultanées max.",
      maxConcurrentTooltip: "Nombre maximum de tâches pouvant s'exécuter en même temps.",
      aiChatRetentionDays: "Conservation des chats IA (jours)",
      aiChatRetentionDaysTooltip: "Période de conservation des sessions de chat IA, basée sur l'heure de la dernière conversation.",
      taskLogRetentionDays: "Conservation des journaux des tâches (jours)",
      taskLogRetentionDaysTooltip: "Période de conservation des journaux d'exécution des tâches et des enregistrements historiques des exécutions.",
      auditLogRetentionDays: "Conservation des journaux d'audit (jours)",
      auditLogRetentionDaysTooltip: "Période de conservation des journaux d'audit.",
      logStorageBackend: "Stockage des journaux",
      logStorageBackendTooltip: "Où sont stockés les journaux d'exécution. Base de données stocke les journaux dans la base de données de l'application.",
      logStoragePlaceholder: "Sélectionner le backend",
      logStorageDatabase: "Base de données",
      logStorage: {
        database: "Base de données"
      },
      fields: {
        task_max_concurrent: "Tâches simultanées max",
        task_ai_chat_retention_days: "Rétention chat IA (jours)",
        task_log_retention_days: "Rétention journaux tâches (jours)",
        task_audit_log_retention_days: "Rétention journaux audit (jours)"
      }
    },
    skills: {
      title: "Compétences d'agent AI",
      name: "Nom",
      description: "Description",
      category: "Catégorie",
      domain: "Domaine",
      create: "Créer une compétence",
      createSkill: "Créer une compétence",
      editSkill: "Modifier la compétence",
      upload: "Téléverser",
      editFiles: "Modifier les fichiers",
      cloneSkill: "Dupliquer la compétence",
      cloneNameDefault: "{{name}} (copie)",
      cloneSuccess: "Compétence dupliquée",
      cloneFailed: "Échec de la duplication de la compétence",
      actionManageFiles: "Gérer les fichiers",
      actionPreview: "Aperçu",
      actionEditMetadata: "Modifier les métadonnées",
      actionClone: "Dupliquer",
      actionDelete: "Supprimer",
      deleteSkillConfirm: "Supprimer cette compétence ?",
      deleteSkillConfirmDescription: "La compétence et tous ses fichiers seront supprimés. Cette action est irréversible.",
      fetchFailed: "Échec de la récupération des compétences",
      createSuccess: "Compétence créée",
      createFailed: "Échec de la création de la compétence",
      updateSuccess: "Compétence mise à jour",
      updateFailed: "Échec de la mise à jour de la compétence",
      deleteSuccess: "Compétence supprimée",
      deleteFailed: "Échec de la suppression de la compétence",
      presetTag: "Préréglage",
      presetDisabledManageFiles: "Les compétences intégrées ne permettent pas de modifier les fichiers.",
      presetDisabledEditMetadata: "Les métadonnées des compétences intégrées ne peuvent pas être modifiées.",
      presetDisabledDelete: "Les compétences intégrées ne peuvent pas être supprimées.",
      statusForAi: "Chat IA",
      scopeUser: "Compétences utilisateur",
      scopeAll: "Toutes les compétences",
      statusUpdateSuccess: "Statut de la compétence mis à jour",
      statusUpdateFailed: "Échec de la mise à jour du statut",
      tooltipEnableSkillForAi: "Activer cette compétence pour le chat IA",
      tooltipDisableSkillForAi: "Désactiver cette compétence pour le chat IA",
      uploadSuccess: "Compétence téléversée",
      uploadFailed: "Échec du téléversement",
      previewFailed: "Échec du chargement de l'aperçu",
      selectFile: "Veuillez sélectionner un fichier",
      file: "Fichier (.md ou .zip)",
      initialContent: "Contenu initial SKILL.md (optionnel)",
      aiToolsLoadFailed: "Échec du chargement des liaisons d'outils IA",
      aiToolsOrgHint: "Les liaisons sont stockées par organisation. Utilisez le sélecteur d'organisation ou l'en-tête X-Scope-OrgID.",
      aiToolsNoOrg: "Sélectionnez une organisation pour configurer les liaisons d'outils IA.",
      aiToolsetNoTools: "Aucun outil dans ce jeu d'outils.",
      aiToolsetsEmpty: "Aucun jeu d'outils IA pour cette organisation.",
      wildcardPatterns: "Motifs génériques (optionnel)",
      wildcardPatternsHelp: "Utilisez * pour toolset_id ou tool_name (ex. *:sleep, uuid:*).",
      addWildcardRow: "Ajouter une ligne de motif",
      patternToolsetAll: "* (tous les jeux d'outils)",
      patternToolsetPlaceholder: "ID du jeu d'outils",
      patternToolNameAll: "* (tous les outils)",
      patternToolNamePlaceholder: "Nom de l'outil",
      editor: {
        backToSkills: "Retour aux compétences",
        skill: "Compétence",
        file: "Fichier",
        folder: "Dossier",
        save: "Enregistrer",
        saved: "Enregistré",
        delete: "Supprimer",
        deleted: "Supprimé",
        rename: "Renommer",
        renamed: "Renommé",
        open: "Ouvrir",
        newFile: "Nouveau fichier",
        newFolder: "Nouveau dossier",
        loading: "Chargement...",
        selectFileToEdit: "Sélectionnez un fichier à modifier",
        failedToLoadFile: "Échec du chargement du fichier",
        failedToSave: "Échec de l'enregistrement",
        failedToDelete: "Échec de la suppression",
        failedToRename: "Échec du renommage",
        failedToMove: "Échec du déplacement",
        moved: "Déplacé",
        nameRequired: "Le nom est requis",
        fileNameExtension: "Le nom du fichier doit se terminer par .md ou .txt",
        onlyMdTxtAllowed: "Seuls les fichiers .md et .txt sont autorisés",
        fileCreated: "Fichier créé",
        folderCreated: "Dossier créé",
        failedToCreateFile: "Échec de la création du fichier",
        failedToCreateFolder: "Échec de la création du dossier",
        deleteConfirm: "Supprimer ?",
        deleteConfirmContent: "Supprimer {{path}} ?",
        deleteConfirmContentDir: "Supprimer {{path}} ? Le dossier et tout son contenu seront supprimés.",
        newFileTitle: "Nouveau fichier",
        newFolderTitle: "Nouveau dossier",
        folderName: "Nom du dossier",
        fileName: "Nom du fichier",
        create: "Créer",
        renameTitle: "Renommer",
        previewTitle: "Aperçu de la compétence",
        placeholderNewFile: "filename.md ou filename.txt",
        placeholderFolder: "folder-name",
        placeholderFileName: "name.md",
        presetReadOnly: "Compétence intégrée : les fichiers sont en lecture seule ; utilisez Aperçu."
      }
    },
    days: "jours",
    minutes: "minutes",
    fetchFailed: "Échec de la récupération des paramètres système",
    updateSuccess: "Paramètres système mis à jour avec succès",
    updateFailed: "Échec de la mise à jour des paramètres système",
    base: {
      name: "Nom",
      logo: "Logo",
      homePage: "Page d'accueil",
      disableLocalUserLogin: "Désactiver le login local",
      disableLocalUserLoginTooltip: "Désactiver le login local, valide uniquement lorsque d'autres méthodes d'authentification sont activées",
      enableMultiOrg: "Activer la multi-organisation",
      enableMultiOrgTooltip: "Activer la fonctionnalité multi-organisation. Lorsque activé, les organisations peuvent être gérées dans l'onglet Gestion des organisations.",
      enableSkillToolBinding: "Lier les outils IA aux compétences",
      enableSkillToolBindingTooltip: "Si activé, le chat IA restreint les outils selon les liaisons par compétence lorsque des compétences sont dans le périmètre (toujours dans les permissions des rôles).",
      showToolCalls: "Afficher les appels d'outils",
      showToolCallsTooltip: "Si activé, le chat IA affiche les appels d'outils serveur sous chaque message de l'assistant. Les outils client et les cartes de confirmation restent inchangés.",
      clearSiteCache: "Vider le cache du site",
      clearSiteCacheConfirm: "Vider tous les caches applicatifs côté serveur ? Les sessions actives devront peut-être se reconnecter.",
      clearSiteCacheSuccess: "Cache du site vidé avec succès",
      clearSiteCacheFailed: "Échec du vidage du cache du site"
    },
    security: {
      mfa: {
        label: "Forcer l'authentification multifacteur (AMF)",
        tooltip: "Lorsque cette option est activée, tous les utilisateurs doivent configurer et utiliser l'authentification multifacteur pour se connecter"
      },
      passwordComplexity: {
        label: "Complexité du mot de passe",
        tooltip: "Définir les exigences de complexité pour les mots de passe des utilisateurs",
        options: {
          low: "Non sécurisé : peut contenir n'importe quels caractères",
          medium: "Moyen : doit contenir au moins deux types de lettres majuscules, de lettres minuscules et de chiffres",
          high: "Sécurisé : doit contenir des lettres majuscules, des lettres minuscules et des chiffres",
          veryHigh: "Très sécurisé : doit contenir des lettres majuscules, des lettres minuscules, des chiffres et des caractères spéciaux"
        }
      },
      passwordMinLength: {
        label: "Longueur minimale du mot de passe",
        tooltip: "Définir l'exigence de longueur minimale pour les mots de passe"
      },
      passwordExpiry: {
        label: "Délai d'expiration du mot de passe",
        tooltip: "Définir le délai d'expiration des mots de passe des utilisateurs, 0 signifie qu'ils n'expirent jamais"
      },
      passwordExpiryNotify: {
        label: "Notification avant expiration du mot de passe",
        tooltip: "Nombre de jours avant expiration pour envoyer un e-mail de rappel. 0 desactive la notification"
      },
      loginFailureLock: {
        label: "Verrouillage automatique du compte après des échecs de connexion",
        tooltip: "Lorsque cette option est activée, les comptes seront temporairement verrouillés après des échecs de connexion consécutifs"
      },
      loginFailureAttempts: {
        label: "Tentatives de connexion échouées",
        tooltip: "Définir le nombre de tentatives de connexion échouées avant de verrouiller un compte"
      },
      loginFailureLockoutMinutes: {
        label: "Verrouillage pour échec de connexion (minutes)",
        tooltip: "Définir le nombre de minutes de verrouillage d'un compte après un nombre spécifié de tentatives de connexion échouées"
      },
      historyPasswordCheck: {
        label: "Politique de vérification de l'historique des mots de passe",
        tooltip: "Lorsque cette option est activée, les utilisateurs ne peuvent pas réutiliser les mots de passe récemment utilisés"
      },
      historyPasswordCount: {
        label: "Nombre de mots de passe dans l'historique",
        tooltip: "Définir le nombre de mots de passe récents à vérifier"
      },
      inactiveAccountLock: {
        label: "Verrouillage de compte inactif",
        tooltip: "Définir le nombre de jours après lesquels les comptes inactifs seront verrouillés, 0 signifie pas de verrouillage"
      },
      sessionTimeout: {
        label: "Délai d'expiration de la session",
        tooltip: "Définir la période d'expiration automatique pour les sessions utilisateur"
      },
      sessionIdleTimeout: {
        label: "Délai d'expiration de la session inactive",
        tooltip: "Définir la période d'expiration automatique pour les sessions inactivées"
      }
    },
    oauth: {
      testConnection: {
        button: "Tester la connexion",
        failed: "Test de connexion échoué: {{error}}",
        success: "Test de connexion réussi",
        callbackFailed: "Test de connexion échoué",
        missingRequiredParameters: "Veuillez entrer les paramètres requis",
        responseUserInfoIsNull: "Les informations utilisateur sont nulles",
        responseUserIsNull: "L'utilisateur est nul",
        oauthUserInfo: "Informations utilisateur OAuth",
        loginUserInfo: "Informations utilisateur de connexion"
      },
      enabled: {
        label: "Activer l'authentification OAuth2.0",
        tooltip: "Lorsque cette option est activée, les utilisateurs peuvent se connecter à l'aide de services OAuth tiers"
      },
      provider: {
        label: "Fournisseur OAuth",
        tooltip: "Sélectionner le fournisseur de services d'authentification OAuth2.0",
        options: {
          github: "GitHub",
          google: "Google",
          dingtalk: "DingTalk",
          wechat: "WeChat",
          autoDiscover: "Auto Discover",
          custom: "Personnalisé"
        },
        required: "Veuillez sélectionner un fournisseur OAuth"
      },
      clientId: {
        label: "ID client",
        tooltip: "ID client de l'application OAuth",
        required: "Veuillez saisir l'ID client"
      },
      clientSecret: {
        label: "Secret client",
        tooltip: "Secret client de l'application OAuth",
        required: "Veuillez saisir le secret client",
        unchanged: "Ne pas modifier"
      },
      wellknownEndpoint: {
        label: "Point de terminaison Wellknown",
        tooltip: "URL du point de terminaison Wellknown du service OAuth",
        required: "Veuillez saisir l'URL du point de terminaison Wellknown",
        invalidUrl: "Veuillez saisir une URL valide"
      },
      authEndpoint: {
        label: "Point de terminaison d'autorisation",
        tooltip: "URL du point de terminaison d'autorisation du service OAuth",
        required: "Veuillez saisir l'URL du point de terminaison d'autorisation",
        invalidUrl: "Veuillez saisir une URL valide"
      },
      tokenEndpoint: {
        label: "Point de terminaison de jeton",
        tooltip: "URL du point de terminaison de jeton du service OAuth",
        required: "Veuillez saisir l'URL du point de terminaison de jeton",
        invalidUrl: "Veuillez saisir une URL valide"
      },
      userInfoEndpoint: {
        label: "Point de terminaison d'informations utilisateur",
        tooltip: "URL du point de terminaison d'informations utilisateur du service OAuth",
        required: "Veuillez saisir l'URL du point de terminaison d'informations utilisateur",
        invalidUrl: "Veuillez saisir une URL valide"
      },
      scope: {
        label: "Portée",
        tooltip: "Portée d'autorisation pour les demandes OAuth, plusieurs valeurs séparées par des espaces",
        required: "Veuillez saisir la portée d'autorisation"
      },
      redirectUri: {
        label: "URI de redirection",
        tooltip: "URI de redirection une fois l'authentification OAuth2.0 terminée",
        required: "Veuillez saisir l'URI de redirection",
        invalidUrl: "Veuillez saisir une URL valide"
      },
      autoCreateUser: {
        label: "Créer automatiquement un utilisateur",
        tooltip: "Lorsque cette option est activée, le système créera automatiquement des comptes pour les utilisateurs se connectant via OAuth pour la première fois"
      },
      defaultRole: {
        label: "Rôle par défaut",
        tooltip: "Le rôle par défaut attribué aux utilisateurs enregistrés via OAuth",
        required: "Veuillez saisir un rôle par défaut lorsque la création automatique d'utilisateurs est activée"
      },
      iconUrl: {
        label: "URL de l'icône",
        tooltip: "L'URL de l'icône du fournisseur OAuth affichée sur la page de connexion",
        required: "Veuillez saisir l'URL de l'icône",
        invalidUrl: "Veuillez saisir une URL valide"
      },
      displayName: {
        label: "Nom d'affichage",
        tooltip: "Le nom d'affichage du fournisseur OAuth affiché sur la page de connexion",
        required: "Veuillez saisir le nom d'affichage"
      },
      mfaEnabled: {
        label: "Activer l'authentification multifacteur (MFA)",
        tooltip: "Lorsque cette option est activée, les utilisateurs peuvent se connecter à l'aide de l'authentification multifacteur (MFA)"
      },
      fieldMapping: {
        title: "Mappage de champs",
        presetDescription: 'Utilise actuellement la configuration de mappage de champs prédéfinie. Pour personnaliser, veuillez sélectionner le fournisseur "Personnalisé"',
        autoDetectHint: "Le mappage de champs est facultatif. S'il n'est pas spécifié, le système détectera automatiquement les champs appropriés",
        emailField: {
          label: "Champ d'e-mail",
          tooltip: "Nom du champ pour l'e-mail dans les informations utilisateur OAuth",
          required: "Veuillez saisir le nom du champ d'e-mail"
        },
        usernameField: {
          label: "Champ de nom d'utilisateur",
          tooltip: "Nom du champ pour le nom d'utilisateur dans les informations utilisateur OAuth",
          required: "Veuillez saisir le nom du champ de nom d'utilisateur"
        },
        fullNameField: {
          label: "Champ de nom complet",
          tooltip: "Nom du champ pour le nom complet dans les informations utilisateur OAuth"
        },
        avatarField: {
          label: "Champ d'avatar",
          tooltip: "Nom du champ pour l'URL de l'avatar dans les informations utilisateur OAuth"
        },
        roleField: {
          label: "Champ de rôle",
          tooltip: "Nom du champ pour le rôle dans les informations utilisateur OAuth (si le fournisseur renvoie des informations de rôle)"
        }
      },
      roleMappingMode: {
        label: "Mode de mappage des rôles",
        tooltip: "Contrôle la manière dont les rôles des utilisateurs sont synchronisés depuis le fournisseur OAuth2",
        infoTitle: "Informations sur le mode de mappage des rôles",
        options: {
          disabled: {
            label: "Désactivé",
            description: "Ignore les informations de rôle du fournisseur OAuth2. Les nouveaux utilisateurs reçoivent le rôle par défaut et les utilisateurs existants conservent leurs rôles actuels."
          },
          new_user_only: {
            label: "Nouveaux utilisateurs uniquement",
            description: "Utilise les rôles OAuth2 uniquement pour les utilisateurs nouvellement créés. Les utilisateurs existants conservent toujours leurs attributions de rôles actuelles."
          },
          temporary: {
            label: "Temporaire (session uniquement)",
            description: "Applique les rôles OAuth2 uniquement pour la session en cours, sans les enregistrer dans la base de données. Si l'utilisateur se connecte via une autre méthode, les rôles stockés en base de données sont utilisés."
          },
          enforce: {
            label: "Forcer",
            description: "Remplace toujours les rôles des utilisateurs par les rôles OAuth2 lorsqu'ils sont disponibles et les enregistre dans la base de données. Utilisez ceci lorsque le fournisseur OAuth2 est la source faisant autorité pour les rôles."
          }
        }
      }
    },
    ldap: {
      enabled: "Activer l'authentification LDAP",
      serverUrl: "URL du serveur LDAP",
      bindDn: "DN de liaison",
      bindPassword: "Mot de passe de liaison",
      baseDn: "DN de base",
      userFilter: "Filtre utilisateur",
      userAttr: "Attribut utilisateur",
      emailAttr: "Attribut d'e-mail",
      displayNameAttr: "Attribut de nom d'affichage",
      autoCreateUser: "Créer automatiquement un utilisateur",
      defaultRole: "Rôle par défaut",
      importUsers: "Importer des utilisateurs LDAP",
      testConnection: "Tester la connexion",
      import: "Importer des utilisateurs",
      save: "Enregistrer les paramètres",
      loadError: "Échec du chargement des paramètres LDAP : {{error}}",
      saveSuccess: "Paramètres LDAP mis à jour avec succès",
      saveError: "Échec de la mise à jour des paramètres LDAP",
      testError: "Échec du test de la connexion LDAP : {{error}}",
      importSuccess: "Utilisateurs LDAP importés avec succès",
      importError: "Échec de l'importation des utilisateurs LDAP",
      serverUrlRequired: "Veuillez saisir l'URL du serveur LDAP",
      bindDnRequired: "Veuillez saisir le DN de liaison",
      bindPasswordRequired: "Veuillez saisir le mot de passe de liaison",
      baseDnRequired: "Veuillez saisir le DN de base",
      userFilterRequired: "Veuillez saisir le filtre utilisateur",
      userAttrRequired: "Veuillez saisir l'attribut utilisateur",
      emailAttrRequired: "Veuillez saisir l'attribut d'e-mail",
      displayNameAttrRequired: "Veuillez saisir l'attribut de nom d'affichage",
      defaultRoleRequired: "Veuillez saisir le rôle par défaut",
      test: {
        title: "Tester la connexion LDAP",
        username: "Nom d'utilisateur",
        password: "Mot de passe",
        test: "Tester",
        cancel: "Annuler",
        usernameRequired: "Veuillez saisir le nom d'utilisateur",
        passwordRequired: "Veuillez saisir le mot de passe"
      },
      tlsDivider: "Configuration TLS",
      startTls: "Activer TLS",
      insecure: "Ne pas vérifier le certificat",
      caCert: "Certificat de l'autorité de certification",
      caCertPlaceholder: `-----BEGIN CERTIFICATE-----
...`,
      clientCert: "Certificat client",
      clientCertPlaceholder: "Veuillez saisir le certificat client",
      clientKey: "Clé client",
      clientKeyPlaceholder: "Ne pas modifier",
      importTitle: "Importer des utilisateurs LDAP",
      username: "Nom d'utilisateur",
      email: "E-mail",
      fullName: "Nom complet",
      importStatus: "Statut d'importation",
      importTypeBound: "Lié",
      checkAll: "Tout cocher",
      timeout: "Timeout",
      timeoutTooltip: "Temps d'attente pour la connexion LDAP (secondes)"
    },
    smtp: {
      enabled: "Activer SMTP",
      host: "Hôte SMTP",
      port: "Port SMTP",
      username: "Nom d'utilisateur SMTP",
      password: "Mot de passe SMTP",
      encryption: "Chiffrement",
      encryptionNone: "Aucun",
      encryptionRequired: "Le chiffrement est requis.",
      encryptionSslTls: "SSL/TLS",
      encryptionStartTls: "STARTTLS",
      fromAddress: "Adresse de l'expéditeur",
      fromAddressInvalid: "Adresse e-mail non valide.",
      fromAddressRequired: "L'adresse de l'expéditeur est requise.",
      fromName: "Nom de l'expéditeur",
      fromNamePlaceholder: "Notifications système",
      adminEmails: "E-mails administrateurs",
      adminEmailsTooltip: "Adresses e-mail recevant les notifications administrateur.",
      adminEmailsPlaceholder: "Saisir des adresses e-mail",
      hostRequired: "L'hôte SMTP est requis.",
      portRequired: "Le port SMTP est requis.",
      sendTestEmail: "Envoyer un e-mail de test",
      testConnection: "Tester la connexion",
      testConnectionTitle: "Tester la connexion SMTP",
      testEmailRecipient: "Adresse e-mail du destinataire",
      testEmailRecipientInvalid: "Adresse e-mail non valide.",
      testEmailRecipientRequired: "L'adresse e-mail du destinataire est requise.",
      usernameRequired: "Le nom d'utilisateur est requis.",
      templateDivider: "Paramètres du modèle",
      resetPasswordTemplate: "Modèle de réinitialisation de mot de passe",
      userLockedTemplate: "Modèle d'utilisateur verrouillé",
      mfaCodeTemplate: "Modèle de code AMF",
      mfaDisabledTemplate: "Modèle de notification de désactivation de l'AMF",
      emailChangeCodeTemplate: "Modèle de code de changement d'e-mail",
      emailChangeNoticeTemplate: "Modèle de notification de changement d'e-mail",
      activationTemplate: "Modèle d'e-mail d'activation de compte",
      activationTemplateTooltip: "E-mail envoyé aux nouveaux utilisateurs sans mot de passe.",
      passwordExpiryTemplate: "Modele de rappel d'expiration du mot de passe",
      loginFailureLockTemplate: "Modele de verrouillage apres echecs de connexion",
      inactiveLockTemplate: "Modele de verrouillage pour inactivite",
      templateReference: "Référence des modèles",
      templateRef: {
        title: "Référence des modèles",
        variables: "Variables",
        syntaxTab: "Syntaxe",
        focusHint: "Placez le curseur dans un éditeur de modèle pour afficher ses variables ici.",
        otherTemplates: "Autres modèles",
        allTemplates: "Tous les modèles",
        syntaxIntro: "Les modèles utilisent la syntaxe Go html/template. Le HTML dans les valeurs est échappé automatiquement. Les fonctions personnalisées comme upper ou trim ne sont pas disponibles.",
        copied: "Copié.",
        copyFailed: "Échec de la copie.",
        groups: {
          action: "Actions",
          comparison: "Comparaisons",
          logic: "Logique",
          function: "Fonctions"
        },
        vars: {
          Username: "Nom d'utilisateur",
          FullName: "Nom complet",
          Email: "Adresse e-mail du compte",
          UserID: "ID utilisateur",
          Avatar: "URL de l'avatar",
          Password: "Mot de passe temporaire",
          Code: "Code de vérification",
          ActivationURL: "Lien d'activation du compte",
          Expires: "Date d'expiration",
          DaysLeft: "Jours avant l'expiration du mot de passe",
          PasswordExpiresAt: "Date d'expiration du mot de passe",
          OldEmail: "Adresse e-mail avant le changement",
          NewEmail: "Adresse e-mail après le changement"
        },
        syntax: {
          field: "Insérer la valeur d'un champ.",
          if: "Afficher une branche lorsque la condition est vraie.",
          with: "Utiliser le champ comme valeur courante dans le bloc.",
          comment: "Ce texte est omis du message.",
          eq: "Vrai lorsque les deux valeurs sont égales.",
          ne: "Vrai lorsque les deux valeurs diffèrent.",
          lt: "Vrai lorsque la première valeur est inférieure à la seconde.",
          le: "Vrai lorsque la première valeur est inférieure ou égale à la seconde.",
          gt: "Vrai lorsque la première valeur est supérieure à la seconde.",
          ge: "Vrai lorsque la première valeur est supérieure ou égale à la seconde.",
          and: "Vrai lorsque chaque valeur est non vide.",
          or: "Vrai lorsqu'une valeur est non vide.",
          not: "Inverser une condition.",
          len: "Longueur de la valeur.",
          printf: "Mettre une valeur en forme.",
          urlquery: "Échapper une valeur pour une requête d'URL."
        }
      },
      loadError: "Echec du chargement des parametres SMTP : {{error}}",
      saveSuccess: "Parametres SMTP enregistres avec succes.",
      saveError: "Echec de l'enregistrement des parametres SMTP : {{error}}",
      testError: "Echec du test de connexion SMTP : {{error}}",
      testResult: "Resultat du test",
      testSuccess: "Connexion reussie !",
      testFailed: "Connexion echouee : {{error}}"
    },
    toolsets: {
      name: "Nom",
      type: "Type",
      status: "Statut",
      description: "Description",
      configuration: "Configuration",
      create: "Créer un ensemble d'outils",
      edit: "Modifier l'ensemble d'outils",
      test: "Tester la connexion",
      viewTools: "Voir les outils",
      viewConfig: "Voir la configuration",
      tools: "Outils",
      noTools: "Aucun outil disponible",
      searchPlaceholder: "Rechercher des ensembles d'outils...",
      namePlaceholder: "Entrez le nom de l'ensemble d'outils",
      descriptionPlaceholder: "Entrez la description de l'ensemble d'outils",
      typePlaceholder: "Sélectionnez le type",
      nameRequired: "Veuillez entrer le nom de l'ensemble d'outils",
      typeRequired: "Veuillez sélectionner le type",
      fieldRequired: "Veuillez entrer {{field}}",
      invalidJSON: "Format JSON invalide",
      fetchFailed: "Échec de la récupération des ensembles d'outils",
      fetchTypeDefinitionsFailed: "Échec de la récupération des définitions de types d'ensembles d'outils",
      createSuccess: "Ensemble d'outils créé avec succès",
      createFailed: "Échec de la création de l'ensemble d'outils",
      updateSuccess: "Ensemble d'outils mis à jour avec succès",
      updateFailed: "Échec de la mise à jour de l'ensemble d'outils",
      deleteSuccess: "Ensemble d'outils supprimé avec succès",
      deleteFailed: "Échec de la suppression de l'ensemble d'outils",
      presetTag: "Préréglage",
      scopeUser: "Ensembles utilisateur",
      scopeAll: "Tous les ensembles",
      presetDisabledEdit: "Les ensembles d'outils intégrés ne peuvent pas être modifiés.",
      presetDisabledDelete: "Les ensembles d'outils intégrés ne peuvent pas être supprimés.",
      testSuccess: "Test de connexion de l'ensemble d'outils réussi",
      testFailed: "Test de connexion de l'ensemble d'outils échoué",
      testFailedDetail: "Test de connexion de l'ensemble d'outils échoué : {{error}}",
      statusUpdateSuccess: "Statut mis à jour avec succès",
      statusUpdateFailed: "Échec de la mise à jour du statut",
      tooltipEnableToolSet: "Activer cet ensemble d'outils",
      tooltipDisableToolSet: "Désactiver cet ensemble d'outils",
      deleteConfirm: "Êtes-vous sûr de vouloir supprimer cet ensemble d'outils ?",
      parameters: "Paramètres",
      fetchToolsFailed: "Échec de la récupération des outils",
      debug: "Déboguer l'outil",
      backToList: "Retour",
      debugTitle: "Débogage d'outil",
      selectTool: "Sélectionner un outil",
      selectToolPlaceholder: "Sélectionnez un outil à déboguer",
      switchToCodeEditor: "Passer à l'éditeur JSON",
      switchToFormEditor: "Passer à l'éditeur de formulaire",
      noParameters: "Cet outil n'a pas de paramètres",
      callTool: "Exécuter",
      callToolFailed: "Échec de l'appel d'outil",
      result: "Résultat",
      selectToolFirst: "Veuillez d'abord sélectionner un outil",
      mcp: {
        form: {
          endpoint: {
            label: "Point de terminaison",
            description: "Le point de terminaison du serveur MCP"
          },
          protocol: {
            label: "Protocole",
            description: "Le protocole du serveur MCP"
          },
          auth_type: {
            label: "Type d'authentification",
            description: "Le type d'authentification"
          },
          username: {
            label: "Nom d'utilisateur",
            description: "Le nom d'utilisateur du serveur MCP"
          },
          password: {
            label: "Mot de passe",
            description: "Le mot de passe du serveur MCP"
          },
          args: {
            label: "Arguments",
            description: "Options facultatives du client MCP. Clés prises en charge : headers (ou header) comme objet de paires nom/valeur d'en-têtes HTTP ; proxy comme URL http/https/socks5/socks5h."
          },
          token: {
            label: "Jeton Bearer",
            description: "Le jeton Bearer du serveur MCP"
          },
          approval_tools: {
            label: "Outils d'approbation",
            description: "Outils MCP qui exigent une approbation avant exécution"
          },
          audit_tools: {
            label: "Outils d'audit",
            description: "Outils MCP qui écrivent un journal d'audit à l'exécution. Une liste vide reprend les outils d'approbation."
          }
        }
      }
    },
    organizations: {
      title: "Gestion des organisations",
      create: "Créer une organisation",
      edit: "Modifier une organisation",
      deleteConfirm: "Supprimer une organisation",
      deleteConfirmContent: "Êtes-vous sûr de vouloir supprimer cette organisation ?",
      fetchFailed: "Échec de la récupération des organisations",
      createSuccess: "Organisation créée avec succès",
      createFailed: "Échec de la création de l'organisation",
      updateSuccess: "Organisation mise à jour avec succès",
      updateFailed: "Échec de la mise à jour de l'organisation",
      deleteSuccess: "Organisation supprimée avec succès",
      deleteFailed: "Échec de la suppression de l'organisation",
      name: "Nom",
      nameRequired: "Veuillez entrer le nom de l'organisation",
      slug: "Slug",
      slugTooltip: "Identifiant unique optionnel. Seuls les lettres, chiffres, tirets, underscores et points sont autorisés.",
      slugInvalid: "Le slug ne peut contenir que des lettres, chiffres, tirets, underscores et points",
      description: "Description",
      status: "Statut",
      active: "Actif",
      disabled: "Inactif",
      searchPlaceholder: "Rechercher des organisations...",
      createdAt: "Date de création",
      detail: "Détails de l'organisation",
      users: {
        title: "Utilisateurs de l'organisation",
        add: "Ajouter un utilisateur",
        addSuccess: "Utilisateur ajouté à l'organisation avec succès",
        addFailed: "Échec de l'ajout de l'utilisateur à l'organisation",
        updateRolesSuccess: "Rôles de l'utilisateur mis à jour avec succès",
        updateRolesFailed: "Échec de la mise à jour des rôles de l'utilisateur",
        removeSuccess: "Utilisateur retiré de l'organisation avec succès",
        removeFailed: "Échec du retrait de l'utilisateur de l'organisation",
        fetchFailed: "Échec de la récupération des utilisateurs de l'organisation",
        username: "Nom d'utilisateur",
        email: "E-mail",
        fullName: "Nom complet",
        status: "Statut",
        roles: "Rôles",
        editRoles: "Modifier les rôles",
        remove: "Retirer",
        searchPlaceholder: "Rechercher des utilisateurs...",
        user: "Utilisateur",
        userRequired: "Veuillez sélectionner un utilisateur",
        selectUser: "Sélectionner un utilisateur",
        selectRoles: "Sélectionner les rôles",
        removeConfirm: "Retirer l'utilisateur",
        removeConfirmContent: "Êtes-vous sûr de vouloir retirer cet utilisateur de cette organisation ? Cela supprimera également tous ses rôles dans cette organisation."
      }
    }
  },
  audit: {
    title: "Journaux d'audit",
    filter: {
      username: "Nom d'utilisateur",
      action: "Action",
      status: "Statut",
      dateRange: "Plage de dates",
      search: "Rechercher",
      reset: "Réinitialiser"
    },
    columns: {
      username: "Nom d'utilisateur"
    }
  },
  menu: {
    system: "Gestion du système",
    settings: "Paramètres système",
    audit: "Journaux d'audit"
  }
};
export {
  e as default
};
