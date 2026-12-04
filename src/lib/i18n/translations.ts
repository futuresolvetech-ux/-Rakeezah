export type Locale = "ar" | "en";

export interface TranslationSchema {
  meta: {
    siteName: string;
    tagline: string;
  };
  nav: {
    home: string;
    services: string;
    portfolio: string;
    contact: string;
    cta: string;
    menuLabel: string;
  };
  hero: {
    statusBadge: string;
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: {
      value: string;
      label: string;
    }[];
    slides: {
      id: "erp" | "ai" | "mobile" | "gis";
      badge: string;
      title: string;
      description: string;
      image: string;
      metric: string;
    }[];
    preview: {
      clusterLabel: string;
      liveTag: string;
      tabs: {
        id: "erp" | "ai" | "gis";
        label: string;
        code: string;
      }[];
      latencyLabel: string;
      uptimeLabel: string;
      regionLabel: string;
      throughputLabel: string;
      consoleTitle: string;
    };
  };
  techStack: {
    eyebrow: string;
    subtitle: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      id: "apps" | "erp" | "ai" | "gis";
      code: string;
      title: string;
      description: string;
      highlights: string[];
    }[];
  };
  methodology: {
    eyebrow: string;
    title: string;
    subtitle: string;
    deliverablesLabel: string;
    durationLabel: string;
    steps: {
      number: string;
      code: string;
      title: string;
      summary: string;
      details: string;
      duration: string;
      deliverables: string[];
    }[];
  };
  featuredPortfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAll: string;
    inspectCase: string;
  };
  ctaBanner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    whatsappCta: string;
    slaNote: string;
  };
  portfolioPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      id: "all" | "erp" | "mobile" | "ai" | "commerce";
      label: string;
    }[];
    challengeTitle: string;
    solutionTitle: string;
    architectureTitle: string;
    stackTitle: string;
    resultsTitle: string;
    viewCaseStudy: string;
    discussSimilar: string;
    closeLabel: string;
    clientLabel: string;
    yearLabel: string;
    emptyState: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    form: {
      title: string;
      subtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      serviceLabel: string;
      services: { id: string; label: string }[];
      budgetLabel: string;
      budgets: { id: string; label: string }[];
      briefLabel: string;
      briefPlaceholder: string;
      submitBtn: string;
      submittingBtn: string;
      requiredNote: string;
      errors: {
        name: string;
        company: string;
        phone: string;
        service: string;
        budget: string;
        brief: string;
      };
      success: {
        badge: string;
        title: string;
        description: string;
        referenceLabel: string;
        newInquiryBtn: string;
        whatsappFollowup: string;
      };
    };
    channels: {
      whatsappTitle: string;
      whatsappDesc: string;
      whatsappBadge: string;
      whatsappBtn: string;
      emailTitle: string;
      emailDesc: string;
      copyBtn: string;
      copiedBtn: string;
      hoursTitle: string;
      hoursValue: string;
      hoursSub: string;
      statusOpen: string;
      statusClosed: string;
      locationTitle: string;
      locationCountry: string;
      locationAddress: string;
      coordsLabel: string;
    };
  };
  footer: {
    summary: string;
    quickLinksTitle: string;
    capabilitiesTitle: string;
    capabilities: string[];
    contactTitle: string;
    location: string;
    systemStatus: string;
    copyright: string;
    legal: {
      privacy: string;
      terms: string;
      security: string;
    };
  };
}

export const translations: Record<Locale, TranslationSchema> = {
  ar: {
    meta: {
      siteName: "ركيزة للحلول الرقمية",
      tagline: "هندسة البرمجيات والأنظمة المؤسسية والذكاء الاصطناعي في المملكة",
    },
    nav: {
      home: "الرئيسية",
      services: "خدماتنا",
      portfolio: "أعمالنا",
      contact: "تواصل معنا",
      cta: "ابدأ مشروعك",
      menuLabel: "القائمة الرئيسية",
    },
    hero: {
      statusBadge: "هندسة برمجيات سعودية · متوافقة مع متطلبات المنشآت",
      headlineLine1: "نبني الأنظمة البرمجية التي",
      headlineLine2: "ترتكز عليها أعمالك بثقة.",
      subheadline:
        "شريكك الهندسي في المملكة لتصميم وتطوير الأنظمة المؤسسية، المنصات السحابية عالية الاعتمادية، ووكلاء الذكاء الاصطناعي — بدقة معمارية قابلة للتوسع من اليوم الأول.",
      primaryCta: "احجز استشارة تقنية",
      secondaryCta: "استكشف أعمالنا",
      metrics: [
        { value: "99.98%", label: "متوسط جاهزية الأنظمة" },
        { value: "< 25ms", label: "زمن الاستجابة الداخلي" },
        { value: "35+", label: "منظومة مؤسسية مُطلقة" },
      ],
      slides: [
        {
          id: "erp",
          badge: "ERP & SAAS CORE",
          title: "أنظمة إدارة الموارد والعمليات المؤسسية",
          description:
            "منظومات ERP و SaaS متعددة المستأجرين بعزل بيانات صارم، دفتر أستاذ محاسبي، وربط مباشر مع الفوترة الإلكترونية ZATCA.",
          image: "/images/hero/hero-erp.jpg",
          metric: "99.98% Uptime",
        },
        {
          id: "ai",
          badge: "AI & AUTOMATION",
          title: "وكلاء الذكاء الاصطناعي والأتمتة الذكية",
          description:
            "أنظمة ذكاء اصطناعي عربية خاصة داخل بيئتك السحابية لأتمتة فرز التذاكر، تحليل المستندات، وتوقّع اختناقات التشغيل.",
          image: "/images/hero/hero-ai.jpg",
          metric: "-62% Response Time",
        },
        {
          id: "mobile",
          badge: "WEB & MOBILE APPS",
          title: "المنصات السحابية وتطبيقات الجوال المتكاملة",
          description:
            "تطبيقات iOS و Android ومنصات ويب فائقة السرعة بواجهات عربية وإنجليزية متقنة وتكامل فوري مع مدى و Apple Pay.",
          image: "/images/hero/hero-mobile.jpg",
          metric: "98+ Web Vitals",
        },
        {
          id: "gis",
          badge: "SPATIAL GIS ENGINE",
          title: "الأنظمة المكانية والخرائط التحليلية",
          description:
            "محركات PostGIS عالية الأداء لتتبع الأساطيل، الأسوار الجغرافية، وتقييم المواقع العقارية والتجارية لحظياً.",
          image: "/images/hero/hero-gis.jpg",
          metric: "18ms Spatial p95",
        },
      ],
      preview: {
        clusterLabel: "RAKEEZAH CORE · RUH-01",
        liveTag: "تشغيل حي",
        tabs: [
          { id: "erp", label: "نواة ERP", code: "ERP-CORE" },
          { id: "ai", label: "وكلاء الذكاء", code: "AI-AGENTS" },
          { id: "gis", label: "المحرك المكاني", code: "GIS-ENGINE" },
        ],
        latencyLabel: "زمن الاستجابة p95",
        uptimeLabel: "الجاهزية SLA",
        regionLabel: "نطاق الاستضافة",
        throughputLabel: "معدل العمليات",
        consoleTitle: "سجل الأحداث المعمارية المباشر",
      },
    },
    techStack: {
      eyebrow: "البنية التقنية المعتمدة",
      subtitle: "تقنيات هندسية مُختبرة في بيئات الإنتاج ذات الأحمال العالية",
    },
    services: {
      eyebrow: "القدرات الهندسية",
      title: "هندسة رقمية مصممة لتعقيد المنشآت الحقيقي",
      subtitle:
        "لا نقدم قوالب جاهزة؛ نصمم كل منظومة كمعمارية مستقلة تجمع بين الأداء الفائق، الأمان المؤسسي، وسهولة التوسع المستقبلي.",
      items: [
        {
          id: "apps",
          code: "01 / PLATFORMS",
          title: "تطوير المنصات والتطبيقات المتكاملة",
          description:
            "منصات ويب وتطبيقات جوال أصلية وعابرة للمنصات بهندسة أمامية فائقة السرعة، تجربة مستخدم دقيقة باللغتين العربية والإنجليزية، وتكامل سلس مع بوابات الدفع السعودية.",
          highlights: ["Next.js & React Native", "تكامل مدى و Apple Pay", "أداء +98 Core Web Vitals"],
        },
        {
          id: "erp",
          code: "02 / ENTERPRISE",
          title: "أنظمة إدارة الموارد والعمليات (ERP & SaaS)",
          description:
            "بناء أنظمة ERP مخصصة ومنصات SaaS متعددة المستأجرين مع إدارة صلاحيات دقيقة، محركات سير عمل آلية، وربط مباشر مع الفوترة الإلكترونية (المرحلة الثانية ZATCA).",
          highlights: ["عزل بيانات Multi-Tenant", "ربط ZATCA Phase 2", "تدقيق وسجلات أمان شاملة"],
        },
        {
          id: "ai",
          code: "03 / INTELLIGENCE",
          title: "حلول الذكاء الاصطناعي والأتمتة",
          description:
            "تصميم وكلاء ذكاء اصطناعي مؤسسيين وأنظمة بحث دلالي (RAG) باللغة العربية لأتمتة فرز التذاكر، تحليل المستندات، وتقديم توصيات تشغيلية فورية داخل بيئة بياناتك الآمنة.",
          highlights: ["نماذج RAG عربية خاصة", "أتمتة العمليات والتصنيف", "حوكمة وخصوصية البيانات"],
        },
        {
          id: "gis",
          code: "04 / SPATIAL",
          title: "الأنظمة المكانية والخرائط (GIS)",
          description:
            "محركات تحليل جغرافي عالية الكفاءة باستخدام PostGIS وخرائط المتجهات لتتبع الأساطيل، تحليل النطاقات الجغرافية، وتقييم المواقع الاستثمارية والبلدية في الوقت الفعلي.",
          highlights: ["استعلامات PostGIS فورية", "أسوار جغرافية Geofencing", "خرائط تفاعلية عالية الكثافة"],
        },
      ],
    },
    methodology: {
      eyebrow: "منهجية التنفيذ الهندسي",
      title: "كيف نحول التعقيد التشغيلي إلى منتج رقمي متين",
      subtitle:
        "عملية هندسية منضبطة وشفافة تضمن التنبؤ بالجودة والمواعيد، مع مخرجات ملموسة في كل مرحلة دون مفاجآت.",
      deliverablesLabel: "مخرجات المرحلة",
      durationLabel: "المدة التقديرية",
      steps: [
        {
          number: "01",
          code: "DISCOVERY & RFC",
          title: "التحليل والمعمارية",
          summary: "تفكيك المتطلبات التشغيلية ورسم المخطط المعماري وقواعد البيانات.",
          details:
            "نعقد ورش عمل تقنية مع فريقك لفهم التدفقات التشغيلية، نقاط الاختناق، ومتطلبات التكامل والأمان، ثم نصدر وثيقة معمارية كاملة (RFC) تحدد التقنيات وخطة التوسع.",
          duration: "1 – 2 أسبوع",
          deliverables: [
            "وثيقة المعمارية التقنية (System RFC)",
            "مخطط قواعد البيانات والتكاملات",
            "خطة الإطلاق والميزانية الزمنية",
          ],
        },
        {
          number: "02",
          code: "SYSTEM DESIGN",
          title: "التصميم والنماذج الأولية",
          summary: "بناء نظام تصميم متكامل ونماذج تفاعلية قابلة للاختبار قبل البرمجة.",
          details:
            "نصمم واجهات عالية الوضوح تدعم العربية والإنجليزية بأعلى معايير قابلية الاستخدام، ونختبر رحلة المستخدم عبر نماذج تفاعلية دقيقة لضمان التوافق التام قبل بدء التطوير.",
          duration: "2 – 3 أسابيع",
          deliverables: [
            "نظام تصميم موحد (Design System)",
            "نماذج تفاعلية كاملة للمنصات",
            "اختبار قابلية الاستخدام مع أصحاب المصلحة",
          ],
        },
        {
          number: "03",
          code: "ENGINEERING & QA",
          title: "التطوير والاختبار",
          summary: "تطوير مرحلي منضبط مع اختبارات آلية ومراجعات كود وأمان مستمرة.",
          details:
            "نعمل بدورات تسليم أسبوعية (Sprints) مع بيئة معاينة حية يمكنك تجربتها في أي وقت. كل ميزة تمر باختبارات وحدات وتكامل وأداء وأمان قبل الدمج.",
          duration: "4 – 10 أسابيع",
          deliverables: [
            "كود نظيف موثق بأنواع TypeScript/Go",
            "بيئة معاينة حية محدثة أسبوعياً",
            "تقارير اختبارات الأداء والأمان الآلية",
          ],
        },
        {
          number: "04",
          code: "LAUNCH & SLA",
          title: "الإطلاق والدعم المستمر",
          summary: "نشر سحابي منعدم التوقف مع مراقبة حية واتفاقيات مستوى خدمة مضمونة.",
          details:
            "نُشرف على الإطلاق الإنتاجي بإستراتيجية Zero-Downtime مع لوحات مراقبة لحظية للأداء والأخطاء، ونبقى شريكك التقني للتطوير المستمر وتحديثات البنية التحتية.",
          duration: "دعم مستمر SLA",
          deliverables: [
            "بنية CI/CD ونشر سحابي عالي التوافر",
            "مراقبة لحظية وتنبيهات استباقية 24/7",
            "نقل المعرفة وتوثيق التشغيل لفريقك",
          ],
        },
      ],
    },
    featuredPortfolio: {
      eyebrow: "دراسات حالة مختارة",
      title: "أنظمة حقيقية تعمل في قلب عمليات عملائنا",
      subtitle:
        "لمحة عن أبرز المنصات والأنظمة التي صممناها وهندسناها لقطاعات اللوجستيات، المنشآت، الذكاء المكاني، والحجوزات.",
      viewAll: "استعرض جميع الأعمال",
      inspectCase: "تفاصيل المشروع",
    },
    ctaBanner: {
      eyebrow: "جاهزون للمرحلة التالية",
      title: "هل لديك منظومة تقنية أو منتج رقمي تطمح لإطلاقه بمعايير استثنائية؟",
      subtitle:
        "احجز جلسة مراجعة معمارية مجانية لمدة 30 دقيقة مع مهندسينا الرئيسيين لمناقشة نطاق مشروعك والخيارات التقنية الأنسب.",
      primaryCta: "احجز استشارتك التقنية",
      whatsappCta: "تحدث معنا عبر واتساب",
      slaNote: "نرد على جميع الاستفسارات التقنية خلال أقل من 4 ساعات عمل · الرياض، المملكة العربية السعودية",
    },
    portfolioPage: {
      eyebrow: "أعمالنا ودراسات الحالة",
      title: "هندسة موثّقة بنتائج تشغيلية قابلة للقياس",
      subtitle:
        "كل مشروع في ركيزة يُقاس بأثره الفعلي على كفاءة التشغيل، استقرار البنية التحتية، وسرعة نمو الأعمال. استعرض التحديات والحلول المعمارية بالتفصيل.",
      filters: [
        { id: "all", label: "الكل" },
        { id: "erp", label: "أنظمة ERP" },
        { id: "mobile", label: "تطبيقات الجوال" },
        { id: "ai", label: "الذكاء الاصطناعي" },
        { id: "commerce", label: "منصات التجارة والحجوزات" },
      ],
      challengeTitle: "التحدي",
      solutionTitle: "الحل التقني",
      architectureTitle: "أبرز القرارات المعمارية",
      stackTitle: "البنية التقنية المستخدمة",
      resultsTitle: "النتائج بالأرقام",
      viewCaseStudy: "عرض دراسة الحالة",
      discussSimilar: "اطلب مشروعاً مشابهاً",
      closeLabel: "إغلاق",
      clientLabel: "القطاع / العميل",
      yearLabel: "سنة الإطلاق",
      emptyState: "لا توجد مشاريع مطابقة لهذا التصنيف حالياً.",
    },
    contactPage: {
      eyebrow: "تواصل مع الفريق الهندسي",
      title: "لنناقش معمارية مشروعك القادم",
      subtitle:
        "شاركنا تفاصيل فكرتك أو التحدي التقني الذي تواجهه منشأتك، وسيقوم أحد مهندسي الحلول لدينا بالتواصل معك بخطة أولية واضحة.",
      form: {
        title: "نموذج طلب استشارة ومشروع",
        subtitle: "الرد الأولي خلال 4 ساعات عمل في أيام الدوام الرسمي.",
        nameLabel: "الاسم الكامل",
        namePlaceholder: "م. فهد العتيبي",
        companyLabel: "الشركة أو الجهة",
        companyPlaceholder: "شركة المدار للخدمات اللوجستية",
        phoneLabel: "رقم الجوال / واتساب",
        phonePlaceholder: "5X XXX XXXX",
        serviceLabel: "نوع الخدمة المطلوبة",
        services: [
          { id: "apps", label: "منصة ويب / تطبيق جوال" },
          { id: "erp", label: "نظام ERP / SaaS مؤسسي" },
          { id: "ai", label: "ذكاء اصطناعي وأتمتة" },
          { id: "gis", label: "أنظمة مكانية وخرائط GIS" },
          { id: "consulting", label: "استشارة ومراجعة معمارية" },
        ],
        budgetLabel: "الميزانية التقديرية (ريال سعودي)",
        budgets: [
          { id: "under-50k", label: "أقل من 50 ألف" },
          { id: "50k-150k", label: "50 – 150 ألف" },
          { id: "150k-400k", label: "150 – 400 ألف" },
          { id: "400k-plus", label: "+400 ألف" },
        ],
        briefLabel: "نبذة عن المشروع أو المتطلبات",
        briefPlaceholder:
          "حدثنا باختصار عن أهداف المشروع، المستخدمين المستهدفين، وأي أنظمة حالية تحتاج للتكامل معها...",
        submitBtn: "إرسال طلب الاستشارة",
        submittingBtn: "جاري إرسال الطلب وتوليد رقم مرجعي...",
        requiredNote: "جميع البيانات تُعامل بسرية تامة وفق اتفاقية عدم إفصاح (NDA) عند الطلب.",
        errors: {
          name: "يرجى إدخال الاسم الكامل (حرفين على الأقل).",
          company: "يرجى إدخال اسم الشركة أو الجهة.",
          phone: "يرجى إدخال رقم جوال سعودي صحيح (مثال: 501234567).",
          service: "يرجى اختيار نوع الخدمة المطلوبة.",
          budget: "يرجى تحديد النطاق التقديري للميزانية.",
          brief: "يرجى كتابة نبذة مختصرة لا تقل عن 15 حرفاً.",
        },
        success: {
          badge: "تم استلام الطلب بنجاح",
          title: "شكراً لتواصلك مع فريق ركيزة الهندسي",
          description:
            "تم تسجيل طلبك وإحالته إلى مهندس الحلول المختص. سنتواصل معك عبر الواتساب أو البريد الإلكتروني خلال 4 ساعات عمل لتحديد موعد الجلسة الاستشارية.",
          referenceLabel: "الرقم المرجعي للطلب",
          newInquiryBtn: "إرسال طلب آخر",
          whatsappFollowup: "المتابعة الفورية عبر واتساب",
        },
      },
      channels: {
        whatsappTitle: "واتساب الأعمال المباشر",
        whatsappDesc: "للاستفسارات السريعة أو تنسيق اجتماع فوري مع فريق الحلول التقنية.",
        whatsappBadge: "متاح للرد السريع",
        whatsappBtn: "بدء محادثة واتساب",
        emailTitle: "البريد الرسمي للمبيعات والشراكات",
        emailDesc: "لإرسال كراسات الشروط (RFP) أو طلبات العروض الفنية والمالية.",
        copyBtn: "نسخ البريد",
        copiedBtn: "تم النسخ",
        hoursTitle: "ساعات العمل الرسمية",
        hoursValue: "الأحد – الخميس · 9:00 ص – 6:00 م",
        hoursSub: "بتوقيت المملكة العربية السعودية (GMT+3)",
        statusOpen: "الفريق متاح الآن",
        statusClosed: "خارج أوقات الدوام",
        locationTitle: "المقر الرئيسي",
        locationCountry: "المملكة العربية السعودية",
        locationAddress: "الرياض — حي الملقا، طريق أنس بن مالك، مركز الأعمال التقني",
        coordsLabel: "24.7136° N, 46.6753° E · RUH",
      },
    },
    footer: {
      summary:
        "شركة هندسة برمجيات وأنظمة مؤسسية سعودية نبني منصات رقمية عالية الاعتمادية، أنظمة ERP، وحلول ذكاء اصطناعي مصممة للنمو المستدام.",
      quickLinksTitle: "التنقل السريع",
      capabilitiesTitle: "مجالات التخصص",
      capabilities: [
        "تطوير المنصات وتطبيقات الجوال",
        "أنظمة ERP و SaaS المؤسسية",
        "وكلاء الذكاء الاصطناعي والأتمتة",
        "الأنظمة المكانية والخرائط GIS",
      ],
      contactTitle: "التواصل والحضور",
      location: "الرياض، المملكة العربية السعودية",
      systemStatus: "جميع الأنظمة تعمل بكفاءة · 99.98%",
      copyright: "ركيزة للحلول الرقمية. جميع الحقوق محفوظة.",
      legal: {
        privacy: "سياسة الخصوصية",
        terms: "الشروط والأحكام",
        security: "معايير الأمان",
      },
    },
  },
  en: {
    meta: {
      siteName: "Rakeezah Tech",
      tagline: "Saudi Software Engineering, Enterprise Systems & AI Solutions",
    },
    nav: {
      home: "Home",
      services: "Services",
      portfolio: "Portfolio",
      contact: "Contact",
      cta: "Start a Project",
      menuLabel: "Main Menu",
    },
    hero: {
      statusBadge: "Saudi Software Engineering · Enterprise-Grade Delivery",
      headlineLine1: "Software architecture built",
      headlineLine2: "to carry critical operations.",
      subheadline:
        "Your Saudi engineering partner for bespoke enterprise systems, high-availability cloud platforms, and production AI agents — crafted with architectural rigor to scale from day one.",
      primaryCta: "Book a Technical Consultation",
      secondaryCta: "Explore Portfolio",
      metrics: [
        { value: "99.98%", label: "Mean System Availability" },
        { value: "< 25ms", label: "Internal p95 Latency" },
        { value: "35+", label: "Enterprise Systems Shipped" },
      ],
      slides: [
        {
          id: "erp",
          badge: "ERP & SAAS CORE",
          title: "Enterprise ERP & Multi-Tenant Systems",
          description:
            "Row-level isolated ERP and SaaS backends with double-entry ledgers, real-time operational controls, and native ZATCA Phase 2 clearance.",
          image: "/images/hero/hero-erp.jpg",
          metric: "99.98% Uptime",
        },
        {
          id: "ai",
          badge: "AI & AUTOMATION",
          title: "Production AI Agents & Intelligence",
          description:
            "Private Arabic/English RAG pipelines and autonomous agents that triage enterprise tickets, parse contracts, and forecast SLA bottlenecks.",
          image: "/images/hero/hero-ai.jpg",
          metric: "-62% Response Time",
        },
        {
          id: "mobile",
          badge: "WEB & MOBILE APPS",
          title: "Custom Web & Native Mobile Platforms",
          description:
            "High-velocity web portals and offline-ready iOS & Android apps built with bidirectional RTL/LTR craft and instant Mada/Apple Pay checkout.",
          image: "/images/hero/hero-mobile.jpg",
          metric: "98+ Web Vitals",
        },
        {
          id: "gis",
          badge: "SPATIAL GIS ENGINE",
          title: "Geospatial & Location Intelligence",
          description:
            "Sub-20ms PostGIS vector tile servers powering live fleet telemetry, geofencing alerts, and executive real estate site scoring.",
          image: "/images/hero/hero-gis.jpg",
          metric: "18ms Spatial p95",
        },
      ],
      preview: {
        clusterLabel: "RAKEEZAH CORE · RUH-01",
        liveTag: "LIVE TELEMETRY",
        tabs: [
          { id: "erp", label: "ERP Core", code: "ERP-CORE" },
          { id: "ai", label: "AI Agents", code: "AI-AGENTS" },
          { id: "gis", label: "GIS Engine", code: "GIS-ENGINE" },
        ],
        latencyLabel: "p95 Latency",
        uptimeLabel: "SLA Uptime",
        regionLabel: "Hosting Region",
        throughputLabel: "Throughput",
        consoleTitle: "Live Architectural Event Stream",
      },
    },
    techStack: {
      eyebrow: "Production Engineering Stack",
      subtitle: "Battle-tested technologies engineered for high-throughput enterprise workloads",
    },
    services: {
      eyebrow: "Core Engineering Capabilities",
      title: "Digital engineering built for real operational complexity",
      subtitle:
        "We never ship bloated templates. Every system is architected from first principles for speed, enterprise security, and long-term maintainability.",
      items: [
        {
          id: "apps",
          code: "01 / PLATFORMS",
          title: "Custom Web & Mobile Platforms",
          description:
            "High-velocity web applications and native-feel mobile apps engineered for true Arabic/English bidirectional precision and seamless Saudi payment gateway integrations.",
          highlights: ["Next.js & React Native", "Mada & Apple Pay Ready", "98+ Core Web Vitals"],
        },
        {
          id: "erp",
          code: "02 / ENTERPRISE",
          title: "Enterprise ERP & Multi-Tenant SaaS",
          description:
            "Bespoke ERP systems and multi-tenant SaaS backends featuring strict RBAC isolation, automated operational workflows, and native ZATCA Phase 2 e-invoicing integration.",
          highlights: ["Multi-Tenant Isolation", "ZATCA Phase 2 Compliant", "Immutable Audit Trails"],
        },
        {
          id: "ai",
          code: "03 / INTELLIGENCE",
          title: "AI Agents & Data Intelligence",
          description:
            "Production-grade Arabic/English AI agents and private RAG pipelines that automate ticket triage, document parsing, and real-time operational insights inside your security boundary.",
          highlights: ["Private Arabic RAG", "Automated Triage & Ops", "Strict Data Governance"],
        },
        {
          id: "gis",
          code: "04 / SPATIAL",
          title: "GIS & Spatial Intelligence Systems",
          description:
            "High-throughput geospatial engines built on PostGIS and vector tiles for fleet telemetry, geofencing alerts, and real-time real estate or municipal site suitability analytics.",
          highlights: ["Sub-20ms PostGIS Queries", "Live Geofencing Engine", "High-Density Vector Maps"],
        },
      ],
    },
    methodology: {
      eyebrow: "Engineering Methodology",
      title: "How we turn operational complexity into resilient software",
      subtitle:
        "A disciplined, transparent four-stage delivery framework with concrete engineering artifacts at every milestone.",
      deliverablesLabel: "Stage Deliverables",
      durationLabel: "Typical Timeline",
      steps: [
        {
          number: "01",
          code: "DISCOVERY & RFC",
          title: "Analysis & Architecture",
          summary: "Deconstructing operational workflows, schemas, and system boundaries.",
          details:
            "We run deep technical discovery workshops with your stakeholders to map workflows, bottlenecks, compliance requirements, and integrations — producing a complete System Architecture RFC.",
          duration: "1 – 2 Weeks",
          deliverables: [
            "System Architecture Document (RFC)",
            "Data Modeling & Integration Specs",
            "Milestone Roadmap & Risk Register",
          ],
        },
        {
          number: "02",
          code: "SYSTEM DESIGN",
          title: "Design & Prototyping",
          summary: "Crafting bidirectional design systems and interactive clickable prototypes.",
          details:
            "We engineer high-clarity RTL/LTR interfaces backed by a tokenized component system and validate real user journeys through interactive prototypes before writing production code.",
          duration: "2 – 3 Weeks",
          deliverables: [
            "Tokenized RTL/LTR Design System",
            "Interactive High-Fidelity Prototypes",
            "Stakeholder Usability Sign-off",
          ],
        },
        {
          number: "03",
          code: "ENGINEERING & QA",
          title: "Development & Testing",
          summary: "Iterative sprint delivery with automated testing, CI/CD, and security audits.",
          details:
            "Weekly production-grade sprints deployed to live preview environments. Every pull request passes strict type checks, integration tests, load benchmarks, and peer code reviews.",
          duration: "4 – 10 Weeks",
          deliverables: [
            "Strongly-Typed Production Codebase",
            "Weekly Live Staging Environments",
            "Automated QA, Load & Security Reports",
          ],
        },
        {
          number: "04",
          code: "LAUNCH & SLA",
          title: "Launch & Continuous Support",
          summary: "Zero-downtime cloud rollouts backed by real-time observability and SLAs.",
          details:
            "We execute zero-downtime production releases with real-time telemetry, structured alerting, and dedicated SLA support to evolve your platform alongside business growth.",
          duration: "Ongoing SLA",
          deliverables: [
            "Zero-Downtime Cloud Infrastructure",
            "24/7 Telemetry & Proactive Alerting",
            "Runbooks & Internal Team Handover",
          ],
        },
      ],
    },
    featuredPortfolio: {
      eyebrow: "Selected Case Studies",
      title: "Production systems powering real enterprise operations",
      subtitle:
        "A snapshot of flagship platforms engineered across fleet logistics, AI-assisted service desks, spatial intelligence, and high-concurrency booking.",
      viewAll: "View All Case Studies",
      inspectCase: "Inspect Case Study",
    },
    ctaBanner: {
      eyebrow: "Ready to Build",
      title: "Planning a mission-critical system or enterprise digital product?",
      subtitle:
        "Book a focused 30-minute architectural review with our principal engineers to evaluate scope, stack choices, and delivery timelines.",
      primaryCta: "Book Technical Consultation",
      whatsappCta: "Chat on WhatsApp",
      slaNote: "Technical inquiries answered within 4 business hours · Riyadh, Saudi Arabia",
    },
    portfolioPage: {
      eyebrow: "Portfolio & Case Studies",
      title: "Engineering measured by operational outcomes",
      subtitle:
        "Every Rakeezah engagement is measured by uptime, operational speed, and business impact. Explore the technical challenges and architectural solutions behind our work.",
      filters: [
        { id: "all", label: "All Projects" },
        { id: "erp", label: "ERP Systems" },
        { id: "mobile", label: "Mobile & GIS" },
        { id: "ai", label: "AI & Automation" },
        { id: "commerce", label: "Commerce & Booking" },
      ],
      challengeTitle: "The Challenge",
      solutionTitle: "The Technical Solution",
      architectureTitle: "Key Architectural Decisions",
      stackTitle: "Technology Stack",
      resultsTitle: "Measurable Results",
      viewCaseStudy: "Read Case Study",
      discussSimilar: "Discuss a Similar System",
      closeLabel: "Close",
      clientLabel: "Client / Sector",
      yearLabel: "Release Year",
      emptyState: "No case studies match this filter yet.",
    },
    contactPage: {
      eyebrow: "Contact Engineering",
      title: "Let’s architect your next platform",
      subtitle:
        "Share your project goals or operational challenges and a principal solutions architect will follow up with a clear technical proposal.",
      form: {
        title: "Project Inquiry & Technical Brief",
        subtitle: "Guaranteed engineering response within 4 business hours.",
        nameLabel: "Full Name",
        namePlaceholder: "Eng. Fahad Al-Otaibi",
        companyLabel: "Company / Organization",
        companyPlaceholder: "Al-Madar Logistics Group",
        phoneLabel: "Phone / WhatsApp",
        phonePlaceholder: "5X XXX XXXX",
        serviceLabel: "Service Type",
        services: [
          { id: "apps", label: "Web Platform / Mobile App" },
          { id: "erp", label: "Enterprise ERP / SaaS" },
          { id: "ai", label: "AI Agents & Automation" },
          { id: "gis", label: "GIS & Spatial Systems" },
          { id: "consulting", label: "Architecture Review" },
        ],
        budgetLabel: "Estimated Budget (SAR)",
        budgets: [
          { id: "under-50k", label: "< 50K SAR" },
          { id: "50k-150k", label: "50K – 150K" },
          { id: "150k-400k", label: "150K – 400K" },
          { id: "400k-plus", label: "400K+ SAR" },
        ],
        briefLabel: "Project Brief & Requirements",
        briefPlaceholder:
          "Briefly describe your objectives, target users, timeline, and any existing systems requiring integration...",
        submitBtn: "Submit Technical Inquiry",
        submittingBtn: "Routing brief & generating reference ID...",
        requiredNote: "All project briefs are treated strictly confidentially. Mutual NDA available on request.",
        errors: {
          name: "Please enter your full name (at least 2 characters).",
          company: "Please enter your company or organization name.",
          phone: "Please enter a valid Saudi mobile number (e.g., 501234567).",
          service: "Please select a service category.",
          budget: "Please select an estimated budget range.",
          brief: "Please share a short project brief (at least 15 characters).",
        },
        success: {
          badge: "Inquiry Received",
          title: "Thank you for reaching out to Rakeezah Tech",
          description:
            "Your technical brief has been logged and assigned to a principal solutions architect. Expect a follow-up via WhatsApp or email within 4 business hours.",
          referenceLabel: "Reference Ticket ID",
          newInquiryBtn: "Submit Another Brief",
          whatsappFollowup: "Fast-track via WhatsApp",
        },
      },
      channels: {
        whatsappTitle: "WhatsApp Business Direct",
        whatsappDesc: "For quick scoping questions or scheduling an immediate engineering call.",
        whatsappBadge: "Fast Response",
        whatsappBtn: "Start WhatsApp Chat",
        emailTitle: "Official Sales & RFP Desk",
        emailDesc: "For RFPs, vendor onboarding, and formal technical & commercial proposals.",
        copyBtn: "Copy Email",
        copiedBtn: "Copied",
        hoursTitle: "Working Hours",
        hoursValue: "Sun – Thu · 9:00 AM – 6:00 PM",
        hoursSub: "Saudi Arabia Standard Time (AST / GMT+3)",
        statusOpen: "Engineers Online",
        statusClosed: "After Hours",
        locationTitle: "Headquarters",
        locationCountry: "Kingdom of Saudi Arabia",
        locationAddress: "Riyadh — Al Malqa District, Anas Ibn Malik Rd, Tech Business Hub",
        coordsLabel: "24.7136° N, 46.6753° E · RUH",
      },
    },
    footer: {
      summary:
        "A Saudi software engineering and enterprise systems firm building resilient platforms, bespoke ERPs, and production AI solutions.",
      quickLinksTitle: "Navigation",
      capabilitiesTitle: "Capabilities",
      capabilities: [
        "Custom Web & Mobile Platforms",
        "Enterprise ERP & SaaS Systems",
        "AI Agents & Process Automation",
        "GIS & Spatial Intelligence",
      ],
      contactTitle: "Contact & Presence",
      location: "Riyadh, Kingdom of Saudi Arabia",
      systemStatus: "All Systems Operational · 99.98%",
      copyright: "Rakeezah Tech. All rights reserved.",
      legal: {
        privacy: "Privacy Policy",
        terms: "Terms of Service",
        security: "Security Standards",
      },
    },
  },
};
