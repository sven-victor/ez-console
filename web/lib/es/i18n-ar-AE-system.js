const e = {
  title: "إدارة النظام",
  settings: {
    title: "إعدادات النظام",
    tabs: {
      security: "إعدادات الأمان",
      oauth: "مصادقة OAuth2.0",
      ldap: "مصادقة LDAP",
      smtp: "إعدادات SMTP",
      base: "إعدادات الأساسية",
      toolSets: "إعدادات مجموعات الأدوات",
      skills: "المهارات",
      aiModels: "إعدادات مودلات AI",
      organizations: "إدارة المنظمات",
      task: "إعدادات المهام",
      rateLimit: "تحديد المعدل"
    },
    rateLimit: {
      enabled: "تمكين تحديد المعدل",
      enabledHint: "إيقاف: يتم تجاهل هذه القاعدة ويُطبَّق المستوى التالي.",
      storeLabel: "التخزين",
      failOpen: "السماح عند الفشل",
      defaults: "الحصص المشتركة الافتراضية",
      anonymous: "مجهول (IP)",
      user: "مستخدم",
      serviceAccount: "حساب الخدمة",
      routeRules: "قواعد المسار",
      createRule: "إنشاء قاعدة",
      editRule: "تعديل القاعدة",
      deleteConfirm: "حذف هذه القاعدة؟",
      subjectType: "النوع",
      subjectId: "معرّف الموضوع",
      subjectIdHint: "فارغ = جميع المواضيع من هذا النوع",
      subjectName: "الموضوع",
      subjectAll: "الكل",
      selectUser: "اختر مستخدمًا",
      selectServiceAccount: "اختر حساب خدمة",
      method: "الطريقة",
      path: "المسار",
      pathHint: "المسار الكامل في Gin، مثل /api/ai/chat/sessions/:sessionId. فارغ = الحصة المشتركة.",
      rate: "المعدل",
      period: "الفترة",
      burst: "الاندفاع",
      quota: "الحصة اليومية",
      quotaPeriod: "فترة الحصة",
      memoryWarn: "وضع الكتلة مع تخزين الذاكرة: الحدود لكل عقدة. استخدم rate_limit.store=redis لحدود على مستوى الكتلة.",
      resetAll: "إعادة تعيين جميع العدادات",
      resetAllConfirm: "إعادة تعيين جميع عدادات المعدل والحصة؟ سيُسمح للعملاء المحظورين فورًا.",
      resetSubject: "إعادة تعيين العدادات",
      resetSubjectConfirm: "إعادة تعيين عدادات الحصة المشتركة لهذا النوع؟",
      resetRule: "إعادة تعيين العدادات",
      resetRuleConfirm: "إعادة تعيين عدادات هذه القاعدة؟",
      resetSuccess: "تم إعادة تعيين العدادات",
      resetFailed: "فشل إعادة تعيين العدادات"
    },
    task: {
      maxConcurrent: "الحد الأقصى للمهام المتزامنة",
      maxConcurrentTooltip: "الحد الأقصى لعدد المهام التي يمكن تشغيلها في نفس الوقت.",
      aiChatRetentionDays: "الاحتفاظ بمحادثات الذكاء الاصطناعي (بالأيام)",
      aiChatRetentionDaysTooltip: "فترة الاحتفاظ لجلسات محادثات الذكاء الاصطناعي، بناءً على وقت آخر محادثة.",
      taskLogRetentionDays: "الاحتفاظ بسجلات المهام (بالأيام)",
      taskLogRetentionDaysTooltip: "فترة الاحتفاظ لسجلات تنفيذ المهام وسجلات تشغيل المهام التاريخية.",
      auditLogRetentionDays: "الاحتفاظ بسجلات التدقيق (بالأيام)",
      auditLogRetentionDaysTooltip: "فترة الاحتفاظ لسجلات التدقيق.",
      logStorageBackend: "تخزين السجلات",
      logStorageBackendTooltip: "مكان تخزين سجلات تنفيذ المهام. قاعدة البيانات تخزن السجلات في قاعدة بيانات التطبيق.",
      logStoragePlaceholder: "اختر الواجهة الخلفية",
      logStorageDatabase: "قاعدة البيانات",
      logStorage: {
        database: "قاعدة البيانات"
      },
      fields: {
        task_max_concurrent: "الحد الأقصى للمهام المتزامنة",
        task_ai_chat_retention_days: "مدة الاحتفاظ بمحادثات الذكاء الاصطناعي (أيام)",
        task_log_retention_days: "مدة الاحتفاظ بسجلات المهام (أيام)",
        task_audit_log_retention_days: "مدة الاحتفاظ بسجلات التدقيق (أيام)"
      }
    },
    skills: {
      title: "مهارات وكيل AI",
      name: "الاسم",
      description: "الوصف",
      category: "الفئة",
      domain: "المجال",
      create: "إنشاء مهارة",
      createSkill: "إنشاء مهارة",
      editSkill: "تحرير المهارة",
      upload: "رفع",
      editFiles: "تحرير الملفات",
      cloneSkill: "استنساخ المهارة",
      cloneNameDefault: "{{name}} (نسخة)",
      cloneSuccess: "تم استنساخ المهارة",
      cloneFailed: "فشل استنساخ المهارة",
      actionManageFiles: "إدارة الملفات",
      actionPreview: "معاينة",
      actionEditMetadata: "تعديل البيانات الوصفية",
      actionClone: "استنساخ",
      actionDelete: "حذف",
      deleteSkillConfirm: "حذف هذه المهارة؟",
      deleteSkillConfirmDescription: "ستُزال المهارة وجميع ملفاتها. لا يمكن التراجع عن هذا الإجراء.",
      fetchFailed: "فشل جلب المهارات",
      createSuccess: "تم إنشاء المهارة",
      createFailed: "فشل إنشاء المهارة",
      updateSuccess: "تم تحديث المهارة",
      updateFailed: "فشل تحديث المهارة",
      deleteSuccess: "تم حذف المهارة",
      deleteFailed: "فشل حذف المهارة",
      presetTag: "مدمجة",
      presetDisabledManageFiles: "لا يمكن تعديل ملفات المهارات المدمجة.",
      presetDisabledEditMetadata: "لا يمكن تغيير بيانات المهارات المدمجة.",
      presetDisabledDelete: "لا يمكن حذف المهارات المدمجة.",
      statusForAi: "محادثة الذكاء الاصطناعي",
      scopeUser: "مهارات المستخدم",
      scopeAll: "جميع المهارات",
      statusUpdateSuccess: "تم تحديث حالة المهارة",
      statusUpdateFailed: "فشل تحديث حالة المهارة",
      tooltipEnableSkillForAi: "تفعيل هذه المهارة لمحادثة الذكاء الاصطناعي",
      tooltipDisableSkillForAi: "تعطيل هذه المهارة لمحادثة الذكاء الاصطناعي",
      uploadSuccess: "تم رفع المهارة",
      uploadFailed: "فشل الرفع",
      previewFailed: "فشل تحميل المعاينة",
      selectFile: "يرجى اختيار ملف",
      file: "ملف (.md أو .zip)",
      initialContent: "محتوى SKILL.md الأولي (اختياري)",
      aiToolsLoadFailed: "فشل تحميل ارتباطات أدوات الذكاء الاصطناعي",
      aiToolsOrgHint: "تُخزَّن الارتباطات لكل منظمة. استخدم مبدّل المنظمة أو X-Scope-OrgID.",
      aiToolsNoOrg: "اختر منظمة لضبط ارتباطات الأدوات.",
      aiToolsetNoTools: "لا توجد أدوات في مجموعة الأدوات هذه.",
      aiToolsetsEmpty: "لا توجد مجموعات أدوات ذكاء اصطناعي لهذه المنظمة.",
      wildcardPatterns: "أنمطة بدل (اختياري)",
      wildcardPatternsHelp: "استخدم * لـ toolset_id أو tool_name (مثل *:sleep أو uuid:*).",
      addWildcardRow: "إضافة صف نمط",
      patternToolsetAll: "* (كل مجموعات الأدوات)",
      patternToolsetPlaceholder: "معرف مجموعة الأدوات",
      patternToolNameAll: "* (كل الأدوات)",
      patternToolNamePlaceholder: "اسم الأداة",
      editor: {
        backToSkills: "العودة إلى المهارات",
        skill: "مهارة",
        file: "ملف",
        folder: "مجلد",
        save: "حفظ",
        saved: "تم الحفظ",
        delete: "حذف",
        deleted: "تم الحذف",
        rename: "إعادة تسمية",
        renamed: "تمت إعادة التسمية",
        open: "فتح",
        newFile: "ملف جديد",
        newFolder: "مجلد جديد",
        loading: "جار التحميل...",
        selectFileToEdit: "اختر ملفاً للتحرير",
        failedToLoadFile: "فشل تحميل الملف",
        failedToSave: "فشل الحفظ",
        failedToDelete: "فشل الحذف",
        failedToRename: "فشل إعادة التسمية",
        failedToMove: "فشل النقل",
        moved: "تم النقل",
        nameRequired: "الاسم مطلوب",
        fileNameExtension: "يجب أن ينتهي اسم الملف بـ .md أو .txt",
        onlyMdTxtAllowed: "الملفات المسموح بها فقط .md و .txt",
        fileCreated: "تم إنشاء الملف",
        folderCreated: "تم إنشاء المجلد",
        failedToCreateFile: "فشل إنشاء الملف",
        failedToCreateFolder: "فشل إنشاء المجلد",
        deleteConfirm: "حذف؟",
        deleteConfirmContent: "حذف {{path}}؟",
        deleteConfirmContentDir: "حذف {{path}}؟ سيتم إزالة المجلد وجميع محتوياته.",
        newFileTitle: "ملف جديد",
        newFolderTitle: "مجلد جديد",
        folderName: "اسم المجلد",
        fileName: "اسم الملف",
        create: "إنشاء",
        renameTitle: "إعادة تسمية",
        previewTitle: "معاينة المهارة",
        placeholderNewFile: "filename.md أو filename.txt",
        placeholderFolder: "folder-name",
        placeholderFileName: "name.md",
        presetReadOnly: "مهارة مدمجة: الملفات للقراءة فقط؛ استخدم المعاينة لعرض المحتوى."
      }
    },
    days: "أيام",
    minutes: "دقائق",
    fetchFailed: "فشل جلب إعدادات النظام",
    updateSuccess: "تم تحديث إعدادات النظام بنجاح",
    updateFailed: "فشل تحديث إعدادات النظام",
    base: {
      name: "الاسم",
      logo: "الشعار",
      homePage: "الصفحة الرئيسية",
      disableLocalUserLogin: "إلغاء تسجيل الدخول المحلي",
      disableLocalUserLoginTooltip: "إلغاء تسجيل الدخول المحلي، يعمل فقط عندما يكون هناك طريقة تحقق أخرى مفعلة",
      enableMultiOrg: "تمكين التنظيم المتعدد",
      enableMultiOrgTooltip: "تمكين ميزة التنظيم المتعدد. عند التمكين، يمكن إدارة المنظمات في علامة تبويب إدارة المنظمات.",
      enableSkillToolBinding: "ربط أدوات الذكاء الاصطناعي بالمهارات",
      enableSkillToolBindingTooltip: "عند التمكين، يحد محادثة الذكاء الاصطناعي الأدوات حسب ارتباطات المهارة (ضمن أذونات الأدوات للدور).",
      showToolCalls: "إظهار استدعاءات الأدوات",
      showToolCallsTooltip: "عند التمكين، تعرض محادثة الذكاء الاصطناعي استدعاءات أدوات الخادم أسفل كل رسالة مساعد. أدوات العميل وبطاقات التأكيد لا تتغير.",
      clearSiteCache: "مسح ذاكرة التخزين المؤقت للموقع",
      clearSiteCacheConfirm: "مسح جميع ذاكرات التخزين المؤقت للتطبيق على الخادم؟ قد تحتاج الجلسات النشطة إلى تسجيل الدخول مرة أخرى.",
      clearSiteCacheSuccess: "تم مسح ذاكرة التخزين المؤقت للموقع بنجاح",
      clearSiteCacheFailed: "فشل مسح ذاكرة التخزين المؤقت للموقع"
    },
    security: {
      mfa: {
        label: "فرض المصادقة متعددة العوامل (MFA)",
        tooltip: "عند التمكين ، يجب على جميع المستخدمين إعداد واستخدام المصادقة متعددة العوامل لتسجيل الدخول"
      },
      passwordComplexity: {
        label: "تعقيد كلمة المرور",
        tooltip: "تعيين متطلبات التعقيد لكلمات مرور المستخدمين",
        options: {
          low: "غير آمن: يمكن أن يكون أي أحرف",
          medium: "متوسط: يجب أن يحتوي على نوعين على الأقل من الأحرف الكبيرة والأحرف الصغيرة والأرقام",
          high: "آمن: يجب أن يحتوي على أحرف كبيرة وأحرف صغيرة وأرقام",
          veryHigh: "آمن جدًا: يجب أن يحتوي على أحرف كبيرة وأحرف صغيرة وأرقام وأحرف خاصة"
        }
      },
      passwordMinLength: {
        label: "الحد الأدنى لطول كلمة المرور",
        tooltip: "تعيين متطلب الحد الأدنى لطول كلمات المرور"
      },
      passwordExpiry: {
        label: "وقت انتهاء صلاحية كلمة المرور",
        tooltip: "تعيين وقت انتهاء صلاحية كلمات مرور المستخدمين ، 0 يعني عدم انتهاء الصلاحية أبدًا"
      },
      passwordExpiryNotify: {
        label: "إشعار قبل انتهاء صلاحية كلمة المرور",
        tooltip: "عدد الأيام قبل الانتهاء لإرسال تذكير بالبريد الإلكتروني. 0 يعني تعطيل الإشعار"
      },
      loginFailureLock: {
        label: "قفل الحساب التلقائي بعد فشل تسجيل الدخول",
        tooltip: "عند التمكين ، سيتم قفل الحسابات مؤقتًا بعد فشل تسجيل الدخول المتتالي"
      },
      loginFailureAttempts: {
        label: "محاولات تسجيل الدخول الفاشلة",
        tooltip: "تعيين عدد محاولات تسجيل الدخول الفاشلة قبل قفل الحساب"
      },
      loginFailureLockoutMinutes: {
        label: "مدة قفل فشل تسجيل الدخول (بالدقائق)",
        tooltip: "تعيين عدد الدقائق لقفل الحساب بعد عدد محدد من محاولات تسجيل الدخول الفاشلة"
      },
      historyPasswordCheck: {
        label: "سياسة التحقق من سجل كلمات المرور",
        tooltip: "عند التمكين ، لا يمكن للمستخدمين إعادة استخدام كلمات المرور المستخدمة مؤخرًا"
      },
      historyPasswordCount: {
        label: "عدد سجل كلمات المرور",
        tooltip: "تعيين عدد كلمات المرور الحديثة للتحقق منها"
      },
      inactiveAccountLock: {
        label: "قفل الحساب غير النشط",
        tooltip: "تعيين عدد الأيام التي سيتم بعدها قفل الحسابات غير النشطة ، 0 يعني عدم القفل"
      },
      sessionTimeout: {
        label: "مهلة الجلسة",
        tooltip: "تعيين فترة المهلة التلقائية لجلسات المستخدم"
      },
      sessionIdleTimeout: {
        label: "مهلة الجلسة غير النشطة",
        tooltip: "تعيين فترة المهلة التلقائية لجلسات المستخدم بعد الفوتر"
      }
    },
    oauth: {
      testConnection: {
        button: "اختبار الاتصال",
        failed: "اختبار الاتصال فشل: {{error}}",
        success: "اختبار الاتصال ناجح",
        callbackFailed: "اختبار الاتصال فشل",
        missingRequiredParameters: "من فضلك أدخل المعلمات المطلوبة",
        responseUserInfoIsNull: "الاستجابة المستخدم المعلومات هي فارغة",
        responseUserIsNull: "الاستجابة المستخدم هي فارغة",
        oauthUserInfo: "معلومات المستخدم OAuth",
        loginUserInfo: "معلومات المستخدم الدخول"
      },
      enabled: {
        label: "تمكين مصادقة OAuth2.0",
        tooltip: "عند التمكين ، يمكن للمستخدمين تسجيل الدخول باستخدام خدمات OAuth التابعة لجهات خارجية"
      },
      provider: {
        label: "مزود OAuth",
        tooltip: "تحديد مزود خدمة مصادقة OAuth2.0",
        options: {
          github: "GitHub",
          google: "Google",
          dingtalk: "DingTalk",
          wechat: "WeChat",
          autoDiscover: "تلقائيا",
          custom: "مخصص"
        },
        required: "الرجاء تحديد مزود OAuth"
      },
      clientId: {
        label: "معرف العميل",
        tooltip: "معرف العميل لتطبيق OAuth",
        required: "الرجاء إدخال معرف العميل"
      },
      clientSecret: {
        label: "سر العميل",
        tooltip: "سر العميل لتطبيق OAuth",
        required: "الرجاء إدخال سر العميل",
        unchanged: "الرجاء إدخال سر العميل"
      },
      wellknownEndpoint: {
        label: "نقطة نهاية المعرف",
        tooltip: "عنوان URL لنقطة نهاية المعرف لخدمة OAuth",
        required: "الرجاء إدخال عنوان URL لنقطة نهاية المعرف",
        invalidUrl: "الرجاء إدخال عنوان URL صالح"
      },
      authEndpoint: {
        label: "نقطة نهاية التفويض",
        tooltip: "عنوان URL لنقطة نهاية التفويض لخدمة OAuth",
        required: "الرجاء إدخال عنوان URL لنقطة نهاية التفويض",
        invalidUrl: "الرجاء إدخال عنوان URL صالح"
      },
      tokenEndpoint: {
        label: "نقطة نهاية الرمز",
        tooltip: "عنوان URL لنقطة نهاية الرمز لخدمة OAuth",
        required: "الرجاء إدخال عنوان URL لنقطة نهاية الرمز",
        invalidUrl: "الرجاء إدخال عنوان URL صالح"
      },
      userInfoEndpoint: {
        label: "نقطة نهاية معلومات المستخدم",
        tooltip: "عنوان URL لنقطة نهاية معلومات المستخدم لخدمة OAuth",
        required: "الرجاء إدخال عنوان URL لنقطة نهاية معلومات المستخدم",
        invalidUrl: "الرجاء إدخال عنوان URL صالح"
      },
      scope: {
        label: "النطاق",
        tooltip: "نطاق التفويض لطلبات OAuth ، قيم متعددة مفصولة بمسافات",
        required: "الرجاء إدخال نطاق التفويض"
      },
      redirectUri: {
        label: "عنوان URI لإعادة التوجيه",
        tooltip: "عنوان URI لإعادة التوجيه بعد اكتمال مصادقة OAuth2.0",
        required: "الرجاء إدخال عنوان URI لإعادة التوجيه",
        invalidUrl: "الرجاء إدخال عنوان URL صالح"
      },
      autoCreateUser: {
        label: "إنشاء مستخدم تلقائي",
        tooltip: "عند التمكين ، سيقوم النظام تلقائيًا بإنشاء حسابات للمستخدمين الذين يقومون بتسجيل الدخول عبر OAuth لأول مرة"
      },
      defaultRole: {
        label: "الدور الافتراضي",
        tooltip: "الدور الافتراضي المعين للمستخدمين المسجلين عبر OAuth",
        required: "الرجاء إدخال دور افتراضي عند تمكين إنشاء المستخدم التلقائي"
      },
      iconUrl: {
        label: "عنوان URL للرمز",
        tooltip: "عنوان URL للرمز لمزود OAuth المعروض على صفحة تسجيل الدخول",
        required: "الرجاء إدخال عنوان URL للرمز",
        invalidUrl: "الرجاء إدخال عنوان URL صالح"
      },
      displayName: {
        label: "اسم العرض",
        tooltip: "اسم العرض لمزود OAuth المعروض على صفحة تسجيل الدخول",
        required: "الرجاء إدخال اسم العرض"
      },
      mfaEnabled: {
        label: "تمكين المصادقة متعددة العوامل (MFA)",
        tooltip: "عند التمكين ، يجب على المستخدمين إعداد واستخدام المصادقة متعددة العوامل لتسجيل الدخول"
      },
      fieldMapping: {
        title: "تعيين الحقول",
        presetDescription: 'يستخدم حاليًا تكوين تعيين الحقول المحدد مسبقًا. للتخصيص ، يرجى تحديد مزود "مخصص"',
        autoDetectHint: "تعيين الحقول اختياري. إذا لم يتم تحديده ، فسيقوم النظام تلقائيًا بالكشف عن الحقول المناسبة",
        emailField: {
          label: "حقل البريد الإلكتروني",
          tooltip: "اسم حقل البريد الإلكتروني في معلومات مستخدم OAuth",
          required: "الرجاء إدخال اسم حقل البريد الإلكتروني"
        },
        usernameField: {
          label: "حقل اسم المستخدم",
          tooltip: "اسم حقل اسم المستخدم في معلومات مستخدم OAuth",
          required: "الرجاء إدخال اسم حقل اسم المستخدم"
        },
        fullNameField: {
          label: "حقل الاسم الكامل",
          tooltip: "اسم حقل الاسم الكامل في معلومات مستخدم OAuth"
        },
        avatarField: {
          label: "حقل الصورة الرمزية",
          tooltip: "اسم حقل عنوان URL للصورة الرمزية في معلومات مستخدم OAuth"
        },
        roleField: {
          label: "حقل الدور",
          tooltip: "اسم حقل الدور في معلومات مستخدم OAuth (إذا كان المزود يعيد معلومات الدور)"
        }
      },
      roleMappingMode: {
        label: "وضع تعيين الدور",
        tooltip: "يتحكم في كيفية مزامنة أدوار المستخدمين من مزود OAuth2",
        infoTitle: "معلومات وضع تعيين الدور",
        options: {
          disabled: {
            label: "معطل",
            description: "يتجاهل معلومات الدور من مزود OAuth2. يتم تعيين الدور الافتراضي للمستخدمين الجدد، ويحتفظ المستخدمون الحاليون بأدوارهم الحالية."
          },
          new_user_only: {
            label: "المستخدمون الجدد فقط",
            description: "يستخدم أدوار OAuth2 فقط للمستخدمين المنشأين حديثًا. يحتفظ المستخدمون الحاليون دائمًا بتعيينات أدوارهم الحالية."
          },
          temporary: {
            label: "مؤقت (الجلسة فقط)",
            description: "يطبق أدوار OAuth2 للجلسة الحالية فقط دون حفظها في قاعدة البيانات. إذا سجل المستخدم الدخول بطريقة أخرى، يتم استخدام الأدوار المخزنة في قاعدة البيانات."
          },
          enforce: {
            label: "فرض",
            description: "يستبدل دائمًا أدوار المستخدمين بأدوار OAuth2 عند توفرها ويحفظها في قاعدة البيانات. استخدم هذا عندما يكون مزود OAuth2 هو المصدر الموثوق للأدوار."
          }
        }
      }
    },
    ldap: {
      enabled: "تمكين مصادقة LDAP",
      serverUrl: "عنوان URL لخادم LDAP",
      bindDn: "DN للربط",
      bindPassword: "كلمة مرور الربط",
      baseDn: "DN الأساسي",
      userFilter: "مرشح المستخدم",
      userAttr: "سمة المستخدم",
      emailAttr: "سمة البريد الإلكتروني",
      displayNameAttr: "سمة اسم العرض",
      autoCreateUser: "إنشاء مستخدم تلقائي",
      defaultRole: "الدور الافتراضي",
      importUsers: "استيراد مستخدمي LDAP",
      testConnection: "اختبار الاتصال",
      import: "استيراد المستخدمين",
      save: "حفظ الإعدادات",
      loadError: "فشل تحميل إعدادات LDAP: {{error}}",
      saveSuccess: "تم تحديث إعدادات LDAP بنجاح",
      saveError: "فشل تحديث إعدادات LDAP",
      testError: "فشل اختبار اتصال LDAP: {{error}}",
      importSuccess: "تم استيراد مستخدمي LDAP بنجاح",
      importError: "فشل استيراد مستخدمي LDAP",
      serverUrlRequired: "الرجاء إدخال عنوان URL لخادم LDAP",
      bindDnRequired: "الرجاء إدخال DN للربط",
      bindPasswordRequired: "الرجاء إدخال كلمة مرور الربط",
      baseDnRequired: "الرجاء إدخال DN الأساسي",
      userFilterRequired: "الرجاء إدخال مرشح المستخدم",
      userAttrRequired: "الرجاء إدخال سمة المستخدم",
      emailAttrRequired: "الرجاء إدخال سمة البريد الإلكتروني",
      displayNameAttrRequired: "الرجاء إدخال سمة اسم العرض",
      defaultRoleRequired: "الرجاء إدخال الدور الافتراضي",
      test: {
        title: "اختبار اتصال LDAP",
        username: "اسم المستخدم",
        password: "كلمة المرور",
        test: "اختبار",
        cancel: "إلغاء",
        usernameRequired: "الرجاء إدخال اسم المستخدم",
        passwordRequired: "الرجاء إدخال كلمة المرور"
      },
      tlsDivider: "تكوين TLS",
      startTls: "تمكين TLS",
      insecure: "عدم التحقق من الشهادة",
      caCert: "شهادة CA",
      caCertPlaceholder: `-----BEGIN CERTIFICATE-----
...`,
      clientCert: "شهادة العميل",
      clientCertPlaceholder: "الرجاء إدخال شهادة العميل",
      clientKey: "مفتاح العميل",
      clientKeyPlaceholder: "لا تقم بالتعديل",
      importTitle: "استيراد مستخدمي LDAP",
      username: "اسم المستخدم",
      email: "البريد الإلكتروني",
      fullName: "الاسم الكامل",
      importStatus: "حالة الاستيراد",
      importTypeBound: "مرتبط",
      checkAll: "تحديد الكل",
      timeout: "وقت الإنتظار",
      timeoutTooltip: "وقت الإنتظار للاتصال LDAP (ثوان)"
    },
    smtp: {
      enabled: "تمكين SMTP",
      host: "مضيف SMTP",
      port: "منفذ SMTP",
      username: "اسم مستخدم SMTP",
      password: "كلمة مرور SMTP",
      encryption: "التشفير",
      encryptionNone: "لا شيء",
      encryptionRequired: "التشفير مطلوب.",
      encryptionSslTls: "SSL/TLS",
      encryptionStartTls: "STARTTLS",
      fromAddress: "عنوان المرسل",
      fromAddressInvalid: "عنوان بريد إلكتروني غير صالح.",
      fromAddressRequired: "عنوان المرسل مطلوب.",
      fromName: "اسم المرسل",
      fromNamePlaceholder: "إشعارات النظام",
      adminEmails: "بريد المسؤولين",
      adminEmailsTooltip: "عناوين البريد الإلكتروني التي تتلقى إشعارات المسؤول.",
      adminEmailsPlaceholder: "أدخل عناوين البريد الإلكتروني",
      hostRequired: "مضيف SMTP مطلوب.",
      portRequired: "منفذ SMTP مطلوب.",
      sendTestEmail: "إرسال بريد إلكتروني اختباري",
      testConnection: "اختبار الاتصال",
      testConnectionTitle: "اختبار اتصال SMTP",
      testEmailRecipient: "عنوان البريد الإلكتروني للمستلم",
      testEmailRecipientInvalid: "عنوان بريد إلكتروني غير صالح.",
      testEmailRecipientRequired: "عنوان البريد الإلكتروني للمستلم مطلوب.",
      usernameRequired: "اسم المستخدم مطلوب.",
      templateDivider: "إعدادات القالب",
      resetPasswordTemplate: "قالب إعادة تعيين كلمة المرور",
      userLockedTemplate: "قالب المستخدم المقفل",
      mfaCodeTemplate: "قالب رمز MFA",
      mfaDisabledTemplate: "قالب إشعار تعطيل MFA",
      emailChangeCodeTemplate: "قالب رمز تغيير البريد",
      emailChangeNoticeTemplate: "قالب إشعار تغيير البريد",
      activationTemplate: "قالب بريد تفعيل الحساب",
      activationTemplateTooltip: "البريد المرسل للمستخدمين الجدد عند عدم تعيين كلمة مرور.",
      passwordExpiryTemplate: "قالب تذكير انتهاء صلاحية كلمة المرور",
      loginFailureLockTemplate: "قالب قفل الحساب بعد فشل تسجيل الدخول",
      inactiveLockTemplate: "قالب قفل الحساب غير النشط",
      templateReference: "مرجع القوالب",
      templateRef: {
        title: "مرجع القوالب",
        variables: "المتغيرات",
        syntaxTab: "الصيغة",
        focusHint: "ضع المؤشر في محرر قالب لعرض متغيراته هنا.",
        otherTemplates: "قوالب أخرى",
        allTemplates: "كل القوالب",
        syntaxIntro: "تستخدم القوالب صيغة Go html/template. يتم تهريب HTML في قيم الحقول تلقائيًا. الدوال المخصصة مثل upper أو trim غير متاحة.",
        copied: "تم النسخ.",
        copyFailed: "فشل النسخ.",
        groups: {
          action: "الإجراءات",
          comparison: "المقارنات",
          logic: "المنطق",
          function: "الدوال"
        },
        vars: {
          Username: "اسم المستخدم",
          FullName: "الاسم الكامل",
          Email: "البريد الإلكتروني للحساب",
          UserID: "معرّف المستخدم",
          Avatar: "رابط الصورة الرمزية",
          Password: "كلمة المرور المؤقتة",
          Code: "رمز التحقق",
          ActivationURL: "رابط تفعيل الحساب",
          Expires: "وقت انتهاء الصلاحية",
          DaysLeft: "الأيام المتبقية حتى انتهاء كلمة المرور",
          PasswordExpiresAt: "وقت انتهاء كلمة المرور",
          OldEmail: "البريد الإلكتروني قبل التغيير",
          NewEmail: "البريد الإلكتروني بعد التغيير"
        },
        syntax: {
          field: "إدراج قيمة حقل.",
          if: "عرض فرع عندما يكون الشرط صحيحًا.",
          with: "استخدام الحقل كقيمة حالية داخل الكتلة.",
          comment: "يُحذف هذا النص من الرسالة.",
          eq: "صحيح عندما تتساوى القيمتان.",
          ne: "صحيح عندما تختلف القيمتان.",
          lt: "صحيح عندما تكون القيمة الأولى أصغر من الثانية.",
          le: "صحيح عندما تكون القيمة الأولى أصغر من الثانية أو تساويها.",
          gt: "صحيح عندما تكون القيمة الأولى أكبر من الثانية.",
          ge: "صحيح عندما تكون القيمة الأولى أكبر من الثانية أو تساويها.",
          and: "صحيح عندما تكون كل القيم غير فارغة.",
          or: "صحيح عندما تكون أي قيمة غير فارغة.",
          not: "عكس الشرط.",
          len: "طول القيمة.",
          printf: "تنسيق قيمة.",
          urlquery: "تهريب قيمة لاستخدامها في استعلام URL."
        }
      },
      loadError: "فشل تحميل إعدادات SMTP: {{error}}",
      saveSuccess: "تم حفظ إعدادات SMTP بنجاح.",
      saveError: "فشل حفظ إعدادات SMTP: {{error}}",
      testError: "فشل اختبار اتصال SMTP: {{error}}",
      testResult: "نتيجة الاختبار",
      testSuccess: "تم الاتصال بنجاح!",
      testFailed: "فشل الاتصال: {{error}}"
    },
    toolsets: {
      name: "الاسم",
      type: "النوع",
      status: "الحالة",
      description: "الوصف",
      configuration: "التكوين",
      create: "إنشاء مجموعة أدوات",
      edit: "تحرير مجموعة الأدوات",
      test: "اختبار الاتصال",
      viewTools: "عرض الأدوات",
      viewConfig: "عرض التكوين",
      tools: "الأدوات",
      noTools: "لا توجد أدوات متاحة",
      searchPlaceholder: "البحث في مجموعات الأدوات...",
      namePlaceholder: "أدخل اسم مجموعة الأدوات",
      descriptionPlaceholder: "أدخل وصف مجموعة الأدوات",
      typePlaceholder: "اختر النوع",
      nameRequired: "يرجى إدخال اسم مجموعة الأدوات",
      typeRequired: "يرجى اختيار النوع",
      fieldRequired: "يرجى إدخال {{field}}",
      invalidJSON: "تنسيق JSON غير صالح",
      fetchFailed: "فشل في جلب مجموعات الأدوات",
      fetchTypeDefinitionsFailed: "فشل في جلب تعريفات أنواع مجموعات الأدوات",
      createSuccess: "تم إنشاء مجموعة الأدوات بنجاح",
      createFailed: "فشل في إنشاء مجموعة الأدوات",
      updateSuccess: "تم تحديث مجموعة الأدوات بنجاح",
      updateFailed: "فشل في تحديث مجموعة الأدوات",
      deleteSuccess: "تم حذف مجموعة الأدوات بنجاح",
      deleteFailed: "فشل في حذف مجموعة الأدوات",
      presetTag: "مدمجة",
      scopeUser: "مجموعات المستخدم",
      scopeAll: "جميع المجموعات",
      presetDisabledEdit: "لا يمكن تحرير مجموعات الأدوات المدمجة.",
      presetDisabledDelete: "لا يمكن حذف مجموعات الأدوات المدمجة.",
      testSuccess: "نجح اختبار اتصال مجموعة الأدوات",
      testFailed: "فشل اختبار اتصال مجموعة الأدوات",
      testFailedDetail: "فشل اختبار اتصال مجموعة الأدوات: {{error}}",
      statusUpdateSuccess: "تم تحديث الحالة بنجاح",
      statusUpdateFailed: "فشل تحديث الحالة",
      tooltipEnableToolSet: "تفعيل مجموعة الأدوات هذه",
      tooltipDisableToolSet: "تعطيل مجموعة الأدوات هذه",
      deleteConfirm: "هل أنت متأكد من أنك تريد حذف مجموعة الأدوات هذه؟",
      parameters: "المعلمات",
      fetchToolsFailed: "فشل في جلب الأدوات",
      debug: "تصحيح الأداة",
      backToList: "رجوع",
      debugTitle: "تصحيح الأداة",
      selectTool: "اختر أداة",
      selectToolPlaceholder: "اختر أداة للتصحيح",
      switchToCodeEditor: "التبديل إلى محرر JSON",
      switchToFormEditor: "التبديل إلى محرر النموذج",
      noParameters: "هذه الأداة لا تحتوي على معلمات",
      callTool: "تشغيل",
      callToolFailed: "فشل استدعاء الأداة",
      result: "النتيجة",
      selectToolFirst: "يرجى اختيار أداة أولاً",
      mcp: {
        form: {
          endpoint: {
            label: "النقطة النهائية",
            description: "النقطة النهائية لخادم MCP"
          },
          protocol: {
            label: "البروتوكول",
            description: "بروتوكول خادم MCP"
          },
          auth_type: {
            label: "نوع المصادقة",
            description: "نوع المصادقة"
          },
          username: {
            label: "اسم المستخدم",
            description: "اسم المستخدم لخادم MCP"
          },
          password: {
            label: "كلمة المرور",
            description: "كلمة المرور لخادم MCP"
          },
          args: {
            label: "الوسائط",
            description: "خيارات اختيارية لعميل MCP. المفاتيح المدعومة: headers (أو header) ككائن من أزواج اسم/قيمة لترويسات HTTP؛ و proxy كعنوان URL من نوع http/https/socks5/socks5h."
          },
          token: {
            label: "رمز Bearer",
            description: "رمز Bearer لخادم MCP"
          },
          approval_tools: {
            label: "أدوات الموافقة",
            description: "أدوات MCP التي تتطلب بطاقة موافقة قبل التنفيذ"
          },
          audit_tools: {
            label: "أدوات التدقيق",
            description: "أدوات MCP التي تكتب سجل تدقيق عند التنفيذ. القائمة الفارغة تعود إلى أدوات الموافقة."
          }
        }
      }
    },
    organizations: {
      title: "إدارة المنظمات",
      create: "إنشاء منظمة",
      edit: "تحرير منظمة",
      deleteConfirm: "حذف منظمة",
      deleteConfirmContent: "هل أنت متأكد من أنك تريد حذف هذه المنظمة؟",
      fetchFailed: "فشل في جلب المنظمات",
      createSuccess: "تم إنشاء المنظمة بنجاح",
      createFailed: "فشل في إنشاء المنظمة",
      updateSuccess: "تم تحديث المنظمة بنجاح",
      updateFailed: "فشل في تحديث المنظمة",
      deleteSuccess: "تم حذف المنظمة بنجاح",
      deleteFailed: "فشل في حذف المنظمة",
      name: "الاسم",
      nameRequired: "يرجى إدخال اسم المنظمة",
      slug: "المعرّف",
      slugTooltip: "معرّف فريد اختياري. يُسمح فقط بالأحرف والأرقام والشرطات والشرطات السفلية والنقاط.",
      slugInvalid: "يمكن أن يحتوي المعرّف فقط على أحرف وأرقام وشرطات وشرطات سفلية ونقاط",
      description: "الوصف",
      status: "الحالة",
      active: "مفعل",
      disabled: "معطل",
      searchPlaceholder: "بحث في المنظمات...",
      createdAt: "تاريخ الإنشاء",
      detail: "تفاصيل المنظمة",
      users: {
        title: "مستخدمي المنظمة",
        add: "إضافة مستخدم",
        addSuccess: "تم إضافة المستخدم إلى المنظمة بنجاح",
        addFailed: "فشل في إضافة المستخدم إلى المنظمة",
        updateRolesSuccess: "تم تحديث أدوار المستخدم بنجاح",
        updateRolesFailed: "فشل في تحديث أدوار المستخدم",
        removeSuccess: "تمت إزالة المستخدم من المنظمة بنجاح",
        removeFailed: "فشل في إزالة المستخدم من المنظمة",
        fetchFailed: "فشل في جلب مستخدمي المنظمة",
        username: "اسم المستخدم",
        email: "البريد الإلكتروني",
        fullName: "الاسم الكامل",
        status: "الحالة",
        roles: "الأدوار",
        editRoles: "تعديل الأدوار",
        remove: "إزالة",
        searchPlaceholder: "بحث عن المستخدمين...",
        user: "المستخدم",
        userRequired: "الرجاء تحديد مستخدم",
        selectUser: "اختر مستخدم",
        selectRoles: "اختر الأدوار",
        removeConfirm: "إزالة المستخدم",
        removeConfirmContent: "هل أنت متأكد أنك تريد إزالة هذا المستخدم من هذه المنظمة؟ سيؤدي ذلك أيضًا إلى إزالة جميع أدواره في هذه المنظمة."
      }
    }
  },
  audit: {
    title: "سجلات التدقيق",
    filter: {
      username: "اسم المستخدم",
      action: "الإجراء",
      status: "الحالة",
      dateRange: "نطاق التاريخ",
      search: "بحث",
      reset: "إعادة تعيين"
    },
    columns: {
      username: "اسم المستخدم"
    }
  },
  menu: {
    system: "إدارة النظام",
    settings: "إعدادات النظام",
    audit: "سجلات التدقيق"
  }
};
export {
  e as default
};
