import type { Locale } from "@/lib/i18n/translations";

export type ProjectCategory = "erp" | "mobile" | "ai" | "commerce";

export interface ProjectMetric {
  value: string;
  label: Record<Locale, string>;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  category: ProjectCategory;
  categoryLabel: Record<Locale, string>;
  mockupType: "fleet-erp" | "sla-ai" | "spatial-gis" | "smart-booking";
  image: string;
  brandMark: string;
  year: string;
  featured: boolean;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  clientSector: Record<Locale, string>;
  summary: Record<Locale, string>;
  challenge: Record<Locale, string>;
  solution: Record<Locale, string>;
  architectureHighlights: Record<Locale, string[]>;
  techStack: string[];
  metrics: ProjectMetric[];
}

export const projects: ProjectCaseStudy[] = [
  {
    id: "asateel-fleet-erp",
    slug: "asateel-fleet-erp",
    category: "erp",
    categoryLabel: {
      ar: "أنظمة ERP",
      en: "Enterprise ERP",
    },
    mockupType: "fleet-erp",
    image: "/images/projects/asateel-erp.jpg",
    brandMark: "ASATEEL",
    year: "2025",
    featured: true,
    title: {
      ar: "أساطيل — نظام ERP متعدد المستأجرين للأساطيل والتوصيل",
      en: "Asateel — Multi-Tenant Fleet & Delivery ERP",
    },
    subtitle: {
      ar: "منظومة تشغيل ومالية متكاملة لشركات التوصيل واللوجستيات في المملكة",
      en: "Unified fleet operations, dispatch & financial settlement platform for KSA logistics",
    },
    clientSector: {
      ar: "قطاع اللوجستيات والتوصيل السريع · الرياض",
      en: "Logistics & Last-Mile Delivery · Riyadh",
    },
    summary: {
      ar: "إدارة أكثر من 4,500 سائق و120 ألف شحنة يومياً عبر بنية متعددة المستأجرين مع تسوية مالية آلية وفوترة إلكترونية متوافقة مع الزكاة والضريبة.",
      en: "Orchestrating 4,500+ couriers and 120K+ daily deliveries on a multi-tenant engine with automated driver settlement and ZATCA Phase 2 e-invoicing.",
    },
    challenge: {
      ar: "كانت مجموعة تشغيل لوجستية تدير عدة شركات توصيل تعاني من تشتت البيانات بين 6 جداول وملفات منفصلة، تأخر التسويات المالية للسائقين لأكثر من 9 أيام، وصعوبة تتبع استهلاك الوقود والمخالفات وتوزيع الطلبات في ساعات الذروة.",
      en: "A regional logistics operator managing multiple delivery fleets struggled with fragmented legacy tools, 9-day delays in courier financial reconciliation, zero live telemetry during peak hours, and manual ZATCA invoicing bottlenecks.",
    },
    solution: {
      ar: "قمنا بهندسة نظام ERP سحابي متعدد المستأجرين (Multi-Tenant) بعزل تام للبيانات على مستوى قواعد البيانات، محرك تسويات محاسبية لحظي (Double-Entry Ledger)، تطبيق ميداني للسائقين، وربط مباشر مع واجهات هيئة الزكاة والضريبة والجمارك (ZATCA Phase 2).",
      en: "We architected a row-level isolated Multi-Tenant ERP built on Next.js, Go microservices, and PostgreSQL — featuring a double-entry financial ledger, live dispatch optimization, an offline-first driver app, and direct ZATCA Phase 2 clearance integration.",
    },
    architectureHighlights: {
      ar: [
        "عزل بيانات صارم عبر PostgreSQL Row-Level Security لأكثر من 28 مستأجراً مؤسسياً",
        "دفتر أستاذ محاسبي آلي يمنع أي تضارب في العهد والمستحقات اليومية",
        "معالجة أحداث التتبع عبر طوابير رسائل لحظية بزمن تأخير أقل من 180 مللي ثانية",
        "تكامل آلي كامل مع الفوترة الإلكترونية (المرحلة الثانية) وتقارير الامتثال",
      ],
      en: [
        "Strict PostgreSQL Row-Level Security isolating 28+ enterprise fleet tenants",
        "Immutable double-entry ledger eliminating courier payout discrepancies",
        "Event-driven GPS ingestion pipeline sustaining sub-180ms telemetry updates",
        "Automated ZATCA Phase 2 XML signing, clearance, and compliance reporting",
      ],
    },
    techStack: ["Next.js", "Go", "PostgreSQL", "Redis", "Docker", "AWS me-central-1", "ZATCA API"],
    metrics: [
      { value: "99.98%", label: { ar: "جاهزية تشغيلية Uptime", en: "Production Uptime" } },
      { value: "-45%", label: { ar: "تقليص الوقت التشغيلي", en: "Operational Time Reduced" } },
      { value: "120K+", label: { ar: "عملية توصيل يومية", en: "Daily Processed Orders" } },
    ],
  },
  {
    id: "munjiz-sla-ai",
    slug: "munjiz-sla-ai",
    category: "ai",
    categoryLabel: {
      ar: "الذكاء الاصطناعي",
      en: "AI & Automation",
    },
    mockupType: "sla-ai",
    image: "/images/projects/munjiz-ai.jpg",
    brandMark: "MUNJIZ AI",
    year: "2026",
    featured: true,
    title: {
      ar: "مُنجِز — منظومة التذاكر المؤسسية واتفاقيات مستوى الخدمة بالذكاء الاصطناعي",
      en: "Munjiz — AI-Driven Enterprise Ticketing & SLA Engine",
    },
    subtitle: {
      ar: "فرز ذكي ثنائي اللغة وتنبؤ استباقي بتجاوز اتفاقيات الخدمة قبل وقوعها",
      en: "Bilingual AI ticket triage with proactive SLA breach prediction for enterprise ops",
    },
    clientSector: {
      ar: "الخدمات المؤسسية والتشغيل الحكومي · المملكة العربية السعودية",
      en: "Enterprise Operations & Gov-Tech · KSA",
    },
    summary: {
      ar: "منصة دعم وتشغيل مؤسسي تستخدم وكلاء ذكاء اصطناعي باللغة العربية لتصنيف التذاكر وتوجيهها تلقائياً مع توقع حالات خرق الـ SLA قبل حدوثها بـ 4 ساعات.",
      en: "Enterprise service desk powered by private Arabic/English AI agents that auto-classify tickets, draft policy-grounded responses, and flag SLA breach risks 4 hours ahead.",
    },
    challenge: {
      ar: "استقبال أكثر من 18,000 تذكرة تشغيلية شهرياً عبر البريد والواتساب والهاتف أدى إلى تكدس الطلبات، سوء توجيه 38% من التذاكر، وتكرار تجاوز اتفاقيات مستوى الخدمة (SLA) الحساسة.",
      en: "Handling 18,000+ monthly operational tickets across email, WhatsApp, and portals resulted in 38% misrouting rates, slow manual triage, and recurring SLA escalations across 14 internal departments.",
    },
    solution: {
      ar: "طوّرنا محرك تذاكر مؤسسي مدعوم بخط أنابيب RAG خاص داخل سحابة العميل، يقرأ النصوص والمرفقات بالعربية، يحدد الأولوية والجهة المختصة بدقة 94%، ويقترح ردوداً موثقة من لوائح المنشأة مع لوحة تحكم حية لمؤشرات SLA.",
      en: "We built a private RAG-powered ticketing core hosted inside the client’s VPC. It parses Arabic/English requests and attachments, assigns routing and severity with 94% precision, drafts policy-cited replies, and runs a live SLA countdown engine.",
    },
    architectureHighlights: {
      ar: [
        "استضافة معزولة للنماذج ومتجهات المعرفة (pgvector) لضمان سيادة البيانات بالكامل",
        "محرك قواعد تصعيد ديناميكي يراعي أيام العمل الرسمية والإجازات السعودية",
        "مراقبة مستمرة لمستوى ثقة النموذج مع تحويل فوري للمشرف البشري عند الحاجة",
        "ربط موحد مع WhatsApp Business API وبوابات البريد الداخلي",
      ],
      en: [
        "VPC-isolated LLM inference and pgvector indexing ensuring full data sovereignty",
        "Dynamic escalation rules engine aware of Saudi business calendars and shifts",
        "Confidence-threshold guardrails with instant human-in-the-loop handoff",
        "Omnichannel ingestion across WhatsApp Business API, web portals, and email",
      ],
    },
    techStack: ["Next.js", "Node.js", "Python", "PostgreSQL", "pgvector", "LLM / RAG", "AWS"],
    metrics: [
      { value: "-62%", label: { ar: "زمن الاستجابة الأولى", en: "First Response Time" } },
      { value: "94%", label: { ar: "دقة الفرز الآلي", en: "Auto-Triage Accuracy" } },
      { value: "99.95%", label: { ar: "الالتزام باتفاقيات SLA", en: "SLA Compliance Rate" } },
    ],
  },
  {
    id: "madar-spatial-gis",
    slug: "madar-spatial-gis",
    category: "mobile",
    categoryLabel: {
      ar: "تطبيقات الجوال و GIS",
      en: "Mobile & GIS",
    },
    mockupType: "spatial-gis",
    image: "/images/projects/madar-gis.jpg",
    brandMark: "MADAR GIS",
    year: "2025",
    featured: true,
    title: {
      ar: "مَدار — محرك الذكاء المكاني وتطبيق المسح الميداني",
      en: "Madar — Spatial Location Intelligence & Field Mobile App",
    },
    subtitle: {
      ar: "تحليل جغرافي فوري للأراضي والكثافات التجارية مع تطبيق مسح ميداني يعمل دون إنترنت",
      en: "Real-time PostGIS site suitability engine paired with an offline-first field inspection app",
    },
    clientSector: {
      ar: "التطوير العقاري والتوسع التجاري · الرياض وجدة",
      en: "Real Estate Development & Retail Expansion · Riyadh & Jeddah",
    },
    summary: {
      ar: "منصة GIS تفاعلية تحلل أكثر من 1.2 مليون قطعة أرض ومؤشر ديموغرافي عبر PostGIS، متكاملة مع تطبيق جوال للمساحين الميدانيين بمزامنة ذكية دون انقطاع.",
      en: "Interactive PostGIS analytics platform indexing 1.2M+ urban parcels and retail heatmaps, synced seamlessly with an offline-first mobile app for field teams.",
    },
    challenge: {
      ar: "استغرقت فرق التطوير العقاري أسابيع لإعداد تقارير جدوى المواقع يدوياً عبر أدوات GIS مكتبية ثقيلة، بينما عانت فرق المسح الميداني من فقدان البيانات في المواقع ضعيفة التغطية.",
      en: "Expansion analysts spent weeks compiling site feasibility studies in heavy desktop GIS tools, while field inspectors lost survey photos and coordinates in low-connectivity zones.",
    },
    solution: {
      ar: "بنينا محرك شرائح متجهة (Vector Tiles) فوق PostgreSQL/PostGIS يقدم استعلامات مكانية بأقل من 18 مللي ثانية، إلى جانب تطبيق جوال عابر للمنصات يدعم التوثيق الميداني دون اتصال ومزامنة تفاضلية تلقائية.",
      en: "We engineered a custom PostGIS vector-tile server delivering sub-18ms polygon queries over 1.2M parcels, paired with a React Native field app featuring local SQLite persistence, GPS-stamped media capture, and conflict-free background sync.",
    },
    architectureHighlights: {
      ar: [
        "فهرسة مكانية متقدمة عبر PostGIS GiST وخرائط متجهة عالية السلاسة 60fps",
        "تطبيق جوال بتخزين محلي مشفر (Offline-First) ومزامنة تفاضلية تلقائية",
        "خوارزميات تقييم ملاءمة المواقع (Site Scoring) بناءً على المنافسين وسهولة الوصول",
        "تصدير فوري لتقارير استثمارية تنفيذية بصيغة PDF موحدة الهوية",
      ],
      en: [
        "PostGIS GiST spatial indexing serving crisp 60fps vector map layers",
        "Encrypted offline-first mobile storage with automatic delta synchronization",
        "Automated multi-factor site scoring across footfall, access, and competition",
        "One-click executive investment feasibility reports exported as branded PDFs",
      ],
    },
    techStack: ["PostGIS", "PostgreSQL", "React Native", "Next.js", "Go", "MapLibre GL", "Docker"],
    metrics: [
      { value: "18ms", label: { ar: "زمن الاستعلام المكاني p95", en: "Spatial Query p95" } },
      { value: "3.4x", label: { ar: "تسريع تقييم المواقع", en: "Faster Site Evaluation" } },
      { value: "1.2M+", label: { ar: "قطعة ومعلم مفهرس", en: "Indexed Urban Parcels" } },
    ],
  },
  {
    id: "miad-smart-booking",
    slug: "miad-smart-booking",
    category: "commerce",
    categoryLabel: {
      ar: "منصات التجارة والحجوزات",
      en: "Commerce & Booking",
    },
    mockupType: "smart-booking",
    image: "/images/projects/miad-booking.jpg",
    brandMark: "MIAD",
    year: "2026",
    featured: false,
    title: {
      ar: "ميعاد — منصة الحجوزات الذكية وإدارة المرافق والضيافة",
      en: "Miad — High-Concurrency Smart Booking & Venue Platform",
    },
    subtitle: {
      ar: "محرك حجوزات فوري وتقويم متعدد الفروع مع تسعير ديناميكي ومدفوعات سريعة",
      en: "Zero-double-booking engine with dynamic peak pricing and sub-second Mada checkout",
    },
    clientSector: {
      ar: "الترفيه الرياضي والضيافة · المملكة والخليج",
      en: "Sports Venues & Hospitality · KSA & GCC",
    },
    summary: {
      ar: "منصة حجوزات وإدارة مرافق تعالج آلاف الحجوزات المتزامنة في أوقات الذروة دون أي تعارض، مع تسعير ذكي، عضويات، ودفع فوري عبر مدى و Apple Pay.",
      en: "Multi-branch venue booking and membership platform handling peak concurrency with zero double-bookings, automated dynamic pricing, and instant Apple Pay & Mada checkout.",
    },
    challenge: {
      ar: "تعرضت شبكة مرافق رياضية وترفيهية في الرياض والخبر لتكرار الحجوزات المزدوجة في ليالي نهاية الأسبوع وبطء بوابة الدفع مما تسبب في فقدان 31% من العملاء قبل إتمام الحجز.",
      en: "A fast-growing network of sports and hospitality venues faced frequent double-bookings on weekend peaks and a sluggish checkout flow causing 31% cart abandonment.",
    },
    solution: {
      ar: "صممنا محرك قفل ذري للمواعيد (Distributed Redis Locks + Serializable Transactions) مع تجربة حجز بـ 3 خطوات فقط، دعم كامل للدفع المقسّم بين اللاعبين، ولوحة إدارة فورية لإشغال الفروع والإيرادات.",
      en: "We engineered an atomic slot-locking architecture combining Redis distributed locks and serializable PostgreSQL transactions, a 3-tap checkout supporting split group payments, and a live revenue & occupancy command center.",
    },
    architectureHighlights: {
      ar: [
        "حجز ذري مضمون يمنع التضارب التام حتى عند ذروة 1,200 طلب متزامن في الثانية",
        "تدفق دفع فائق السرعة عبر Apple Pay ومدى بزمن إتمام أقل من 1.1 ثانية",
        "محرك تسعير ديناميكي وقسائم ولاء مبرمجة حسب أوقات الذروة والإشغال",
        "إشعارات وتذكيرات آلية عبر واتساب مع تذاكر QR للدخول الذاتي",
      ],
      en: [
        "Atomic distributed slot locking preventing conflicts at 1,200+ concurrent req/s",
        "Sub-1.1s checkout flow integrated natively with Apple Pay and Mada",
        "Rule-based peak pricing, split-bill checkout, and automated loyalty tiers",
        "Automated WhatsApp confirmations with dynamic QR self-check-in passes",
      ],
    },
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Apple Pay / Mada", "AWS"],
    metrics: [
      { value: "99.99%", label: { ar: "ثبات أوقات الذروة", en: "Peak Availability" } },
      { value: "+58%", label: { ar: "زيادة الحجوزات المتكررة", en: "Repeat Booking Lift" } },
      { value: "< 1.1s", label: { ar: "متوسط إتمام الدفع", en: "Checkout Completion" } },
    ],
  },
];
