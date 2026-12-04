import type { Locale } from "@/lib/i18n/translations";

export type ServiceId = "apps" | "erp" | "ai" | "gis";

export interface DetailedService {
  id: ServiceId;
  code: string;
  image: string;
  visualTag: string;
  visualMetric: string;
  timeline: Record<Locale, string>;
  slaBadge: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  description: Record<Locale, string>;
  deliverables: Record<Locale, string[]>;
  useCases: Record<Locale, string[]>;
  techStack: string[];
}

export interface EngagementModel {
  id: string;
  code: string;
  recommended?: boolean;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  idealFor: Record<Locale, string>;
  cadence: Record<Locale, string>;
  features: Record<Locale, string[]>;
}

export interface CompliancePillar {
  code: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
}

export interface ServiceFaqItem {
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
}

export const detailedServices: DetailedService[] = [
  {
    id: "apps",
    code: "01 / PLATFORMS",
    image: "/images/services/service-apps.jpg",
    visualTag: "WEB · IOS · ANDROID",
    visualMetric: "99 Web Vitals",
    timeline: {
      ar: "6 – 12 أسبوعاً",
      en: "6 – 12 Weeks",
    },
    slaBadge: "LCP < 1.0s",
    title: {
      ar: "تطوير المنصات السحابية وتطبيقات الجوال",
      en: "Custom Web Platforms & Mobile Apps",
    },
    subtitle: {
      ar: "منتجات رقمية فائقة السرعة مصممة بدقة للعربية (RTL) والإنجليزية (LTR)",
      en: "High-velocity digital products crafted for native RTL/LTR precision",
    },
    description: {
      ar: "نُهندس منصات ويب وتطبيقات جوال أصلية وعابرة للمنصات قادرة على استيعاب مئات الآلاف من المستخدمين المتزامنين. نركز على سرعة الأداء، سلاسة تجربة المستخدم، والربط الآمن مع بوابات الدفع المحلية والخدمات السحابية.",
      en: "We engineer high-concurrency web platforms and mobile applications built to sustain hundreds of thousands of active users. Every release is tuned for speed, intuitive UX, and frictionless Saudi payment and identity integrations.",
    },
    deliverables: {
      ar: [
        "منصات ويب بـ Next.js App Router وأداء يتجاوز 98 في Core Web Vitals",
        "تطبيقات iOS و Android بتجربة أصلية ودعم العمل دون اتصال (Offline-First)",
        "تكامل مباشر مع مدى، Apple Pay، STC Pay، ونفاذ الوطني",
        "نظام تصميم موحد (Design System) ثنائي اللغة قابل للتوسع",
      ],
      en: [
        "Next.js App Router platforms scoring 98+ on Core Web Vitals",
        "Native-feel iOS & Android apps with offline-first sync capabilities",
        "Direct integration with Mada, Apple Pay, STC Pay, and Nafath",
        "Tokenized bidirectional Arabic/English design system",
      ],
    },
    useCases: {
      ar: ["منصات التجارة والحجوزات", "بوابات العملاء والموردين", "تطبيقات الخدمات الميدانية"],
      en: ["Booking & Commerce Platforms", "Customer & Vendor Portals", "Field Operations Apps"],
    },
    techStack: ["Next.js", "TypeScript", "React Native", "Node.js", "PostgreSQL", "Redis", "AWS"],
  },
  {
    id: "erp",
    code: "02 / ENTERPRISE",
    image: "/images/hero/hero-erp.jpg",
    visualTag: "MULTI-TENANT · ZATCA P2",
    visualMetric: "99.98% Uptime",
    timeline: {
      ar: "8 – 16 أسبوعاً",
      en: "8 – 16 Weeks",
    },
    slaBadge: "ZATCA PHASE 2",
    title: {
      ar: "أنظمة إدارة الموارد والعمليات المؤسسية (ERP & SaaS)",
      en: "Enterprise ERP & Multi-Tenant SaaS",
    },
    subtitle: {
      ar: "نواة تشغيلية مخصصة توحد المالية، العمليات، والصلاحيات في منظومة واحدة",
      en: "Bespoke operational cores uniting finance, workflows, and strict tenant isolation",
    },
    description: {
      ar: "نستبدل الجداول المشتتة والأنظمة التقليدية البطيئة ببنية ERP أو SaaS مخصصة تماماً لعمليات منشأتك. نضمن عزلاً صارماً لبيانات المستأجرين، سجلات تدقيق محاسبية غير قابلة للتعديل، وامتثالاً كاملاً لمتطلبات الفوترة الإلكترونية.",
      en: "We replace fragmented spreadsheets and rigid legacy software with bespoke ERP and SaaS backends engineered around your exact workflows — complete with row-level tenant isolation, double-entry ledgers, and native ZATCA Phase 2 clearance.",
    },
    deliverables: {
      ar: [
        "عزل بيانات مؤسسي متعدد المستأجرين (PostgreSQL RLS Multi-Tenancy)",
        "دفتر أستاذ مالي مزدوج القيد وتسويات آلية فورية",
        "توقيع وإرسال الفواتير الإلكترونية (ZATCA Phase 2 XML/QR)",
        "نظام صلاحيات دقيق (RBAC) وسجلات تدقيق شاملة (Audit Logs)",
      ],
      en: [
        "Strict Multi-Tenant data isolation via PostgreSQL Row-Level Security",
        "Immutable double-entry accounting ledger and automated payouts",
        "Automated ZATCA Phase 2 XML signing, clearance, and QR compliance",
        "Granular Role-Based Access Control (RBAC) and full audit trails",
      ],
    },
    useCases: {
      ar: ["شركات اللوجستيات والأساطيل", "مجموعات التجزئة والفروع", "منتجات SaaS للمنشآت B2B"],
      en: ["Fleet & Logistics Operators", "Multi-Branch Retail Groups", "B2B Enterprise SaaS"],
    },
    techStack: ["Go", "Next.js", "PostgreSQL", "Docker", "Kubernetes", "Redis", "ZATCA API"],
  },
  {
    id: "ai",
    code: "03 / INTELLIGENCE",
    image: "/images/hero/hero-ai.jpg",
    visualTag: "PRIVATE RAG · VPC",
    visualMetric: "14ms Context",
    timeline: {
      ar: "4 – 8 أسابيع",
      en: "4 – 8 Weeks",
    },
    slaBadge: "VPC ISOLATED",
    title: {
      ar: "حلول الذكاء الاصطناعي والأتمتة المؤسسية",
      en: "AI Agents & Enterprise Automation",
    },
    subtitle: {
      ar: "وكلاء ذكاء اصطناعي باللغة العربية يعملون داخل حدود بياناتك الآمنة",
      en: "Bilingual AI agents and private RAG pipelines inside your security boundary",
    },
    description: {
      ar: "نصمم أنظمة ذكاء اصطناعي إنتاجية تتجاوز مجرد الدردشة — من وكلاء فرز التذاكر واتفاقيات الـ SLA، إلى محركات استخراج البيانات من العقود والفواتير العربية، مع ضوابط حوكمة صارمة تمنع تسرب بياناتك الحساسة.",
      en: "We ship production AI workflows that move real operational needles — from Arabic/English ticket triage and SLA forecasting to contract parsing and private knowledge assistants, all governed by strict VPC data residency and accuracy guardrails.",
    },
    deliverables: {
      ar: [
        "خطوط بحث دلالي خاصة (Private Arabic/English RAG) فوق وثائق المنشأة",
        "وكلاء أتمتة لفرز التذاكر والتوجيه الذكي والتنبؤ بخرق SLA",
        "استخراج وتحليل المستندات والعقود العربية بدقة عالية (OCR + LLM)",
        "لوحات مراقبة لجودة الردود وتكلفة الاستهلاك وتحويل فوري للمشرف",
      ],
      en: [
        "Private Arabic/English RAG over internal policies and knowledge bases",
        "Autonomous ticket triage, smart routing, and SLA breach forecasting",
        "High-precision Arabic/English document, invoice, and contract extraction",
        "Evaluation telemetry, cost guardrails, and human-in-the-loop escalation",
      ],
    },
    useCases: {
      ar: ["مراكز الدعم والتذاكر المؤسسية", "أتمتة المراجعة القانونية والمالية", "المساعد التنفيذي للبيانات"],
      en: ["Enterprise Service Desks", "Legal & Financial Doc Ops", "Executive Data Copilots"],
    },
    techStack: ["Python", "Node.js", "pgvector", "LangGraph", "OpenAI / Gemini", "PostgreSQL", "AWS"],
  },
  {
    id: "gis",
    code: "04 / SPATIAL",
    image: "/images/hero/hero-gis.jpg",
    visualTag: "POSTGIS · RIYADH GRID",
    visualMetric: "18ms p95",
    timeline: {
      ar: "6 – 12 أسبوعاً",
      en: "6 – 12 Weeks",
    },
    slaBadge: "60FPS TILES",
    title: {
      ar: "الأنظمة المكانية والخرائط التحليلية (GIS)",
      en: "GIS & Spatial Location Intelligence",
    },
    subtitle: {
      ar: "تحليل جغرافي لحظي للأساطيل، الأراضي، والتوسع التجاري عبر PostGIS",
      en: "Sub-20ms geospatial analytics for fleets, real estate, and urban planning",
    },
    description: {
      ar: "نحول البيانات الجغرافية الضخمة إلى قرارات استثمارية وتشغيلية فورية. نبني خوادم شرائح متجهة (Vector Tiles) وخوارزميات أسوار جغرافية وتقييم مواقع تتعامل مع ملايين النقاط والمضلعات بسلاسة 60 إطاراً في الثانية.",
      en: "We turn massive geospatial datasets into instant operational clarity. From custom PostGIS vector-tile servers and live geofencing to multi-factor site suitability heatmaps, our spatial engines stay fluid at 60fps across millions of parcels.",
    },
    deliverables: {
      ar: [
        "خوادم خرائط متجهة (MVT Vector Tiles) فوق PostgreSQL / PostGIS",
        "محرك أسوار جغرافية حي (Live Geofencing) وتتبع مسارات الأساطيل",
        "نماذج تقييم ملاءمة المواقع (Site Scoring) والكثافات الديموغرافية",
        "تطبيقات مسح ميداني جغرافي مع مزامنة تلقائية دون إنترنت",
      ],
      en: [
        "Custom MVT Vector Tile servers backed by PostGIS GiST spatial indexes",
        "Real-time geofencing alerts and high-frequency fleet route telemetry",
        "Multi-factor retail & real estate site suitability heatmaps",
        "Offline-first GPS field survey mobile apps with conflict-free sync",
      ],
    },
    useCases: {
      ar: ["التطوير العقاري وتقييم الأراضي", "توسع سلاسل التجزئة والمطاعم", "إدارة الأصول والخدمات البلدية"],
      en: ["Real Estate & Land Evaluation", "Retail Network Expansion", "Municipal & Asset Tracking"],
    },
    techStack: ["PostGIS", "PostgreSQL", "MapLibre GL", "Go", "React Native", "Next.js", "Docker"],
  },
];

export const engagementModels: EngagementModel[] = [
  {
    id: "fixed-scope",
    code: "MODEL 01 · FIXED SCOPE",
    title: {
      ar: "مشروع بنطاق وميزانية محددة",
      en: "Fixed-Scope Delivery",
    },
    subtitle: {
      ar: "تسليم متكامل من التحليل والمعمارية حتى الإطلاق الإنتاجي بجدول زمني واضح.",
      en: "End-to-end execution from system RFC to production launch on clear milestones.",
    },
    idealFor: {
      ar: "مثالي لإطلاق منتج رقمي جديد، بوابة عملاء، أو نظام ERP بمتطلبات واضحة.",
      en: "Ideal for launching a flagship platform, MVP, or scoped enterprise module.",
    },
    cadence: {
      ar: "تسليم مرحلي كل أسبوعين",
      en: "Bi-weekly milestone sign-offs",
    },
    features: {
      ar: [
        "وثيقة معمارية كاملة وتحديد دقيق للمخرجات قبل البدء",
        "ميزانية ثابتة وشفافة دون تكاليف خفية",
        "بيئة معاينة حية لمتابعة التقدم في أي وقت",
        "ضمان استقرار مجاني ودعم فني بعد الإطلاق",
      ],
      en: [
        "Complete System RFC and locked deliverables upfront",
        "Predictable fixed budget tied to verified milestones",
        "Live staging environment updated continuously",
        "Post-launch hypercare warranty and handover runbooks",
      ],
    },
  },
  {
    id: "dedicated-squad",
    code: "MODEL 02 · DEDICATED SQUAD",
    recommended: true,
    title: {
      ar: "فريق هندسي مخصص (Squad)",
      en: "Dedicated Engineering Squad",
    },
    subtitle: {
      ar: "مهندسون رئيسيون في البرمجيات والذكاء الاصطناعي يندمجون مباشرة في خارطة طريقك.",
      en: "Principal full-stack, AI, and DevOps engineers embedded directly into your roadmap.",
    },
    idealFor: {
      ar: "مثالي للشركات سريعة النمو والمنشآت التي تطور منتجاتها بشكل مستمر.",
      en: "Ideal for scaling tech companies and enterprises with evolving product roadmaps.",
    },
    cadence: {
      ar: "دورات Sprint أسبوعية مرنة",
      en: "Weekly agile sprint cadence",
    },
    features: {
      ar: [
        "مهندس معماري رئيسي + مطورو واجهات وخلفية و DevOps",
        "أولوية قصوى وتواصل مباشر يومي عبر Slack / Teams",
        "مرونة كاملة في تعديل الأولويات وإضافة الميزات",
        "اتفاقية مستوى خدمة SLA ومراقبة إنتاجية 24/7",
      ],
      en: [
        "Principal architect + senior frontend, backend & DevOps talent",
        "Direct daily collaboration via Slack, Linear, or Teams",
        "Full flexibility to reprioritize features as markets shift",
        "Dedicated SLA support and 24/7 production observability",
      ],
    },
  },
  {
    id: "advisory",
    code: "MODEL 03 · ADVISORY & AUDIT",
    title: {
      ar: "الاستشارات والمراجعة المعمارية",
      en: "Architecture & AI Advisory",
    },
    subtitle: {
      ar: "تدقيق تقني عميق لأنظمتك الحالية، خطط التوسع، أو بناء خارطة طريق الذكاء الاصطناعي.",
      en: "Deep technical audits of existing systems, cloud scaling plans, and AI blueprints.",
    },
    idealFor: {
      ar: "مثالي لمديري التقنية (CTOs) قبل جولات الاستثمار أو التوسع الكبير أو إعادة الهيكلة.",
      en: "Ideal for CTOs ahead of scaling surges, modernization, or compliance audits.",
    },
    cadence: {
      ar: "تقرير تنفيذي خلال 10 – 14 يوماً",
      en: "Executive blueprint in 10 – 14 days",
    },
    features: {
      ar: [
        "فحص اختناقات قواعد البيانات وزمن الاستجابة وتكاليف السحابة",
        "مراجعة جاهزية الأمان والامتثال (ZATCA / NCA ECC)",
        "تقييم جدوى ومعمارية دمج وكلاء الذكاء الاصطناعي",
        "ورشة عمل تنفيذية وتوجيه مباشر لفريقك الداخلي",
      ],
      en: [
        "Database, latency, and cloud cost bottleneck diagnostics",
        "Security posture and ZATCA / NCA ECC compliance readiness",
        "AI feasibility assessment and private RAG blueprint",
        "Executive readout workshop with your internal engineers",
      ],
    },
  },
];

export const compliancePillars: CompliancePillar[] = [
  {
    code: "01 / SOVEREIGNTY",
    title: {
      ar: "سيادة البيانات والامتثال السعودي",
      en: "Saudi Data Sovereignty & Compliance",
    },
    description: {
      ar: "تصميم استضافة متوافق مع ضوابط الأمن السيبراني (NCA ECC) ونظام حماية البيانات الشخصية مع خيارات الاستضافة داخل المملكة والشرق الأوسط.",
      en: "Infrastructure designed around NCA ECC security controls and Saudi PDPL data residency, with regional hosting inside KSA and me-central-1.",
    },
  },
  {
    code: "02 / INTEGRATIONS",
    title: {
      ar: "تكامل محلي جاهز للإنتاج",
      en: "Production Saudi Integrations",
    },
    description: {
      ar: "خبرة هندسية مباشرة في الربط مع الفوترة الإلكترونية ZATCA (المرحلة الثانية)، نفاذ، بوابات مدى و Apple Pay، وواجهات واتساب الأعمال.",
      en: "Proven engineering integration experience with ZATCA Phase 2 e-invoicing, Nafath SSO, Mada & Apple Pay gateways, and WhatsApp Business APIs.",
    },
  },
  {
    code: "03 / RELIABILITY",
    title: {
      ar: "بنية عالية التوافر بلا توقف",
      en: "Zero-Downtime High Availability",
    },
    description: {
      ar: "أنابيب CI/CD مؤتمتة، نسخ احتياطية مشفرة، ومراقبة استباقية للأداء والأخطاء تضمن جاهزية تشغيلية تصل إلى 99.98%.",
      en: "Automated CI/CD pipelines, encrypted point-in-time recovery, and proactive APM alerting built to sustain 99.98% uptime.",
    },
  },
  {
    code: "04 / OWNERSHIP",
    title: {
      ar: "ملكية كاملة للكود والملكية الفكرية",
      en: "100% Code & IP Ownership",
    },
    description: {
      ar: "تنتقل ملكية الشيفرة المصدرية والتصاميم والوثائق بالكامل لمنشأتك دون أي قيود احتكارية أو رسوم ترخيص خفية.",
      en: "Your organization retains full ownership of source repositories, cloud accounts, and design systems — zero vendor lock-in.",
    },
  },
];

export const serviceFaqs: ServiceFaqItem[] = [
  {
    question: {
      ar: "هل نمتلك الشيفرة المصدرية (Source Code) بالكامل بعد تسليم المشروع؟",
      en: "Do we retain 100% ownership of the source code and intellectual property?",
    },
    answer: {
      ar: "نعم بالتأكيد. جميع مستودعات الكود، قواعد البيانات، البنية السحابية، وملفات نظام التصميم تُسلّم بملكية كاملة وحصرية لمنشأتك منذ اليوم الأول، مع توثيق هندسي واضح يمكّن فريقك من إدارتها بسهولة.",
      en: "Yes, unconditionally. All repositories, cloud infrastructure definitions, database schemas, and design systems are transferred with 100% IP ownership to your organization, accompanied by clean runbooks.",
    },
  },
  {
    question: {
      ar: "كيف تضمنون خصوصية بياناتنا عند بناء حلول الذكاء الاصطناعي (AI / RAG)؟",
      en: "How do you protect our proprietary data in AI and RAG implementations?",
    },
    answer: {
      ar: "نبني خطوط الذكاء الاصطناعي داخل سحابتك الخاصة (Private VPC) مع عزل كامل لقواعد المتجهات وعدم استخدام بياناتك في تدريب أي نماذج خارجية، مع تطبيق صلاحيات الوصول (RBAC) على مستوى كل وثيقة.",
      en: "We deploy RAG indexing and inference boundaries inside your private VPC with strict document-level RBAC and zero-retention enterprise model agreements — your data is never used to train external models.",
    },
  },
  {
    question: {
      ar: "هل تتكامل أنظمتكم مع الفوترة الإلكترونية (ZATCA) وبوابات الدفع السعودية؟",
      en: "Can your platforms integrate with ZATCA Phase 2 and Saudi payment gateways?",
    },
    answer: {
      ar: "نعم، لدينا مكونات هندسية مجربة للربط مع المرحلة الثانية من الفوترة الإلكترونية (التوقيع الرقمي XML والربط الفوري مع منصة فاتورة)، بالإضافة إلى مدى، Apple Pay، HyperPay، Moyasar، و Tap.",
      en: "Yes. We have production-tested integration modules for ZATCA Phase 2 XML cryptographic signing and clearance, plus native integrations for Mada, Apple Pay, Moyasar, HyperPay, and Tap.",
    },
  },
  {
    question: {
      ar: "كيف تتم متابعة التقدم خلال مراحل التنفيذ؟",
      en: "How transparent is progress tracking during development?",
    },
    answer: {
      ar: "نعمل بدورات أسبوعية واضحة مع بيئة معاينة حية (Live Staging) يمكنك تجربتها في أي وقت، بالإضافة إلى اجتماع مراجعة أسبوعي وتقرير إنجاز شفاف يوضح المنجز والخطوة التالية.",
      en: "You get continuous access to a live staging environment, weekly sprint demos with our principal engineers, and transparent milestone tracking so there are never any delivery surprises.",
    },
  },
  {
    question: {
      ar: "هل تقدمون دعم وتشغيل مستمر (SLA) بعد الإطلاق؟",
      en: "Do you provide post-launch SLA maintenance and scaling support?",
    },
    answer: {
      ar: "نعم، نقدم باقات دعم وتشغيل مستمرة تشمل مراقبة الأداء 24/7، تحديثات الأمان، تحسين قواعد البيانات مع نمو المستخدمين، وتطوير ميزات جديدة وفق اتفاقية مستوى خدمة (SLA) واضحة.",
      en: "Yes. Every production launch can be backed by a tailored SLA covering 24/7 observability, security patching, database scaling optimization, and continuous feature iteration.",
    },
  },
];
