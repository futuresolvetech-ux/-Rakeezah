"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  Building2,
  Bot,
  MapPin,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Clock,
  Cpu,
  ShieldCheck,
  Gauge,
  Layers,
  TrendingUp,
} from "lucide-react";
import { BorderBeamSvg } from "@/components/ui/BorderBeamSvg";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { detailedServices, type ServiceId } from "@/data/services";
import { cn } from "@/lib/utils";

const serviceIcons: Record<
  ServiceId,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  apps: Smartphone,
  erp: Building2,
  ai: Bot,
  gis: MapPin,
};

const shortTitles: Record<ServiceId, { ar: string; en: string }> = {
  apps: { ar: "المنصات والجوال", en: "Web & Mobile" },
  erp: { ar: "أنظمة ERP/SaaS", en: "ERP & SaaS" },
  ai: { ar: "الذكاء الاصطناعي", en: "AI & Agents" },
  gis: { ar: "الخرائط GIS", en: "Spatial GIS" },
};

type StageTab = "deliverables" | "architecture" | "benchmarks";

const architectureBlueprints: Record<
  ServiceId,
  {
    nodes: { labelAr: string; labelEn: string; spec: string }[];
    benchmarks: { labelAr: string; labelEn: string; value: string; pct: number }[];
  }
> = {
  apps: {
    nodes: [
      { labelAr: "حافة التوزيع Edge CDN", labelEn: "Global Edge CDN", spec: "Next.js RSC · HTTP/3" },
      { labelAr: "طبقة التطبيق والمدفوعات", labelEn: "App & Payments Core", spec: "Mada · Apple Pay · Nafath" },
      { labelAr: "المزامنة وقواعد البيانات", labelEn: "Sync & Primary DB", spec: "PostgreSQL · Redis Cache" },
    ],
    benchmarks: [
      { labelAr: "أداء Core Web Vitals", labelEn: "Core Web Vitals Score", value: "99 / 100", pct: 99 },
      { labelAr: "سرعة التحميل الأولي (LCP)", labelEn: "First Paint / LCP Speed", value: "0.8s", pct: 95 },
      { labelAr: "توافق RTL / LTR الكامل", labelEn: "Bidirectional RTL/LTR Parity", value: "100%", pct: 100 },
    ],
  },
  erp: {
    nodes: [
      { labelAr: "بوابة الصلاحيات RBAC", labelEn: "Tenant Gateway & RBAC", spec: "SSO · Audit Trail" },
      { labelAr: "محرك العمليات والدفتر المالي", labelEn: "Workflow & Double-Entry", spec: "Go · ZATCA Phase 2" },
      { labelAr: "عزل المستأجرين RLS", labelEn: "Row-Level Isolated PG", spec: "Multi-AZ · PITR Backup" },
    ],
    benchmarks: [
      { labelAr: "الجاهزية التشغيلية SLA", labelEn: "Production SLA Uptime", value: "99.98%", pct: 99 },
      { labelAr: "تقليص الوقت التشغيلي اليدوي", labelEn: "Manual Ops Time Reduced", value: "-45%", pct: 88 },
      { labelAr: "معدل تمرير فواتير ZATCA", labelEn: "ZATCA Clearance Success", value: "100%", pct: 100 },
    ],
  },
  ai: {
    nodes: [
      { labelAr: "استقبال القنوات والوثائق", labelEn: "Omnichannel & OCR Ingest", spec: "PDF · WhatsApp · Portal" },
      { labelAr: "وكيل الاستدلال والـ Guardrails", labelEn: "Reasoning Agent & Policy", spec: "Private VPC · AR/EN RAG" },
      { labelAr: "قاعدة المتجهات المعزولة", labelEn: "Encrypted Vector Store", spec: "pgvector HNSW · RBAC" },
    ],
    benchmarks: [
      { labelAr: "دقة التصنيف والفرز العربي", labelEn: "Arabic/English Triage Precision", value: "94.8%", pct: 95 },
      { labelAr: "تسريع الاستجابة الأولى", labelEn: "First Response Reduction", value: "-62%", pct: 90 },
      { labelAr: "سيادة وعزل البيانات VPC", labelEn: "Private VPC Data Isolation", value: "100%", pct: 100 },
    ],
  },
  gis: {
    nodes: [
      { labelAr: "خادم الشرائح المتجهة MVT", labelEn: "Vector Tile Edge Server", spec: "MapLibre · 60fps" },
      { labelAr: "محرك الأسوار والتتبع الحي", labelEn: "Live Geofencing Engine", spec: "Go · WebSocket Stream" },
      { labelAr: "فهرسة PostGIS المكانية", labelEn: "PostGIS Spatial Cluster", spec: "GiST Index · 1.2M+ Parcels" },
    ],
    benchmarks: [
      { labelAr: "زمن الاستعلام المكاني p95", labelEn: "Spatial Query Latency p95", value: "18ms", pct: 96 },
      { labelAr: "سلاسة عرض الخرائط الكثيفة", labelEn: "Vector Map Frame Stability", value: "60 fps", pct: 98 },
      { labelAr: "تسريع تقييم المواقع", labelEn: "Site Feasibility Acceleration", value: "3.4x", pct: 92 },
    ],
  },
};

export function InteractiveServiceStage() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const [selectedId, setSelectedId] = useState<ServiceId>("apps");
  const [activeTab, setActiveTab] = useState<StageTab>("deliverables");

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "") as ServiceId;
      if (["apps", "erp", "ai", "gis"].includes(hash)) {
        setSelectedId(hash);
        document
          .getElementById("capabilities")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const activeService =
    detailedServices.find((s) => s.id === selectedId) ?? detailedServices[0];
  const blueprint = architectureBlueprints[selectedId];
  const ActiveIcon = serviceIcons[selectedId];
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const tabs: {
    id: StageTab;
    label: string;
    shortLabel: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }[] = [
    {
      id: "deliverables",
      label: isAr ? "المخرجات الهندسية" : "Deliverables",
      shortLabel: isAr ? "المخرجات" : "Deliverables",
      icon: Layers,
    },
    {
      id: "architecture",
      label: isAr ? "المعمارية التقنية" : "Architecture",
      shortLabel: isAr ? "المعمارية" : "Architecture",
      icon: Cpu,
    },
    {
      id: "benchmarks",
      label: isAr ? "الأداء والـ SLA" : "Benchmarks",
      shortLabel: isAr ? "الأداء" : "Benchmarks",
      icon: Gauge,
    },
  ];

  return (
    <section id="capabilities" className="relative scroll-mt-20 py-12 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Eyebrow */}
        <div className="mb-6 sm:mb-10 flex flex-col justify-between gap-2.5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981]">
              {isAr ? "منصة استكشاف القدرات التفاعلية" : "INTERACTIVE CAPABILITY DECK"}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-4xl">
              {isAr
                ? "اختر التخصص لاستعراض المعمارية والمخرجات"
                : "Inspect our architecture, deliverables & production SLAs"}
            </h2>
          </div>
          <span
            className="hidden sm:inline font-mono text-xs text-zinc-500 dark:text-[#64748B]"
            dir="ltr"
          >
            04 CORE ENGINEERING PRACTICES
          </span>
        </div>

        {/* Mobile Compact 2x2 Discipline Switcher (keeps active stage right in view!) */}
        <div className="mb-4 grid grid-cols-2 gap-2.5 lg:hidden">
          {detailedServices.map((srv, idx) => {
            const Icon = serviceIcons[srv.id];
            const isSelected = srv.id === selectedId;
            return (
              <button
                key={`mob-${srv.id}`}
                type="button"
                onClick={() => setSelectedId(srv.id)}
                className={cn(
                  "relative flex flex-col items-start rounded-2xl border p-3.5 text-start transition-all duration-200 cursor-pointer",
                  isSelected
                    ? "border-[#10B981]/60 bg-[#09090B] text-[#F8FAFC] shadow-[0_12px_30px_-14px_rgba(16,185,129,0.4)] dark:bg-[#14141A]"
                    : "border-zinc-950/[0.09] bg-white/85 text-[#09090B] dark:border-white/[0.08] dark:bg-[#0E0E12]/75 dark:text-[#F8FAFC]"
                )}
              >
                <div className="flex w-full items-center justify-between gap-1.5">
                  <div
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg border transition-colors",
                      isSelected
                        ? "border-[#10B981]/40 bg-[#10B981]/15 text-[#10B981]"
                        : "border-zinc-950/10 bg-zinc-50 text-zinc-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#94A3B8]"
                    )}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                  </div>
                  <span
                    className={cn(
                      "font-mono text-[10px] font-bold",
                      isSelected ? "text-[#10B981]" : "text-zinc-400 dark:text-[#64748B]"
                    )}
                    dir="ltr"
                  >
                    0{idx + 1}
                  </span>
                </div>
                <span className="mt-2.5 text-[13px] font-bold leading-snug">
                  {shortTitles[srv.id][lang]}
                </span>
                <span
                  className={cn(
                    "mt-1 font-mono text-[9.5px] font-semibold",
                    isSelected ? "text-[#10B981]" : "text-zinc-500 dark:text-[#64748B]"
                  )}
                  dir="ltr"
                >
                  {srv.slaBadge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Flagship Interactive Split Command Stage */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Desktop Selector Rail (4 cols) */}
          <div className="hidden lg:col-span-4 lg:flex flex-col gap-3">
            {detailedServices.map((srv, idx) => {
              const Icon = serviceIcons[srv.id];
              const isSelected = srv.id === selectedId;

              return (
                <button
                  key={srv.id}
                  id={srv.id}
                  type="button"
                  onClick={() => setSelectedId(srv.id)}
                  className={cn(
                    "group relative flex flex-col items-start rounded-2xl border p-5 text-start transition-all duration-300 cursor-pointer scroll-mt-28",
                    isSelected
                      ? "border-[#10B981]/50 bg-[#09090B] text-[#F8FAFC] shadow-[0_18px_45px_-16px_rgba(16,185,129,0.28)] dark:bg-[#14141A]"
                      : "border-zinc-950/[0.09] bg-white/80 text-[#09090B] hover:border-[#059669]/35 hover:bg-white dark:border-white/[0.08] dark:bg-[#0E0E12]/70 dark:text-[#F8FAFC] dark:hover:border-white/[0.18] dark:hover:bg-[#141418]"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="serviceRailIndicator"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-y-3 start-0 w-[3px] rounded-full bg-[#10B981]"
                    />
                  )}

                  <div className="flex w-full items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-xl border transition-colors",
                          isSelected
                            ? "border-[#10B981]/35 bg-[#10B981]/15 text-[#10B981]"
                            : "border-zinc-950/10 bg-zinc-50 text-zinc-600 group-hover:text-[#059669] dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#94A3B8] dark:group-hover:text-[#10B981]"
                        )}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                      <span
                        className={cn(
                          "font-mono text-xs font-bold tracking-wider",
                          isSelected
                            ? "text-[#10B981]"
                            : "text-zinc-400 dark:text-[#64748B]"
                        )}
                        dir="ltr"
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <span
                      className={cn(
                        "rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold",
                        isSelected
                          ? "bg-[#10B981]/15 text-[#10B981]"
                          : "bg-zinc-100 text-zinc-500 dark:bg-white/[0.05] dark:text-[#64748B]"
                      )}
                      dir="ltr"
                    >
                      {srv.slaBadge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug">
                    {srv.title[lang]}
                  </h3>
                  <p
                    className={cn(
                      "mt-1.5 line-clamp-2 text-xs leading-relaxed",
                      isSelected
                        ? "text-[#94A3B8]"
                        : "text-zinc-500 dark:text-[#94A3B8]"
                    )}
                  >
                    {srv.subtitle[lang]}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Cinematic Interactive Engineering Stage (8 cols) */}
          <div className="lg:col-span-8">
            <div
              data-beam-always="true"
              className="arch-glass-card relative flex h-full flex-col justify-between rounded-2xl sm:rounded-3xl p-4 sm:p-7"
            >
              <BorderBeamSvg rx={23} />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="flex h-full flex-col justify-between gap-5 sm:gap-6"
                >
                  {/* Top Visual Showcase Frame */}
                  <div>
                    <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-xl sm:rounded-2xl border border-zinc-950/10 dark:border-white/[0.09] bg-[#09090B]">
                      <Image
                        src={activeService.image}
                        alt={activeService.title[lang]}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 66vw"
                        className="object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/20 to-transparent" />

                      {/* Top Chrome Badges */}
                      <div className="absolute inset-x-3 top-3 sm:inset-x-4 sm:top-4 flex items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.14] bg-[#09090B]/85 px-2.5 py-1 sm:px-3 sm:py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold text-[#F8FAFC] backdrop-blur-md"
                          dir="ltr"
                        >
                          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#10B981] animate-pulse" />
                          {activeService.visualTag}
                        </span>
                        <span
                          className="inline-flex items-center gap-1 rounded-lg border border-[#10B981]/35 bg-[#09090B]/85 px-2.5 py-1 sm:px-3 sm:py-1.5 font-mono text-[10px] sm:text-[11px] font-bold text-[#10B981] backdrop-blur-md"
                          dir="ltr"
                        >
                          <TrendingUp className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={1.75} />
                          {activeService.visualMetric}
                        </span>
                      </div>

                      {/* Desktop Overlay Title (hidden on mobile to prevent text collision on narrow images) */}
                      <div className="hidden sm:flex absolute inset-x-5 bottom-4 flex-row items-end justify-between gap-3">
                        <div>
                          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#10B981]">
                            <ActiveIcon className="h-4 w-4" strokeWidth={1.6} />
                            <span className="font-mono" dir="ltr">
                              {activeService.code}
                            </span>
                          </div>
                          <h3 className="mt-1 text-2xl font-extrabold text-white">
                            {activeService.title[lang]}
                          </h3>
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#09090B]/85 px-3 py-1.5 text-xs font-medium text-[#CBD5E1] backdrop-blur-md">
                          <Clock className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.5} />
                          <span>{activeService.timeline[lang]}</span>
                        </span>
                      </div>
                    </div>

                    {/* Clean Mobile-Only Header Block Below Image (Zero Overlap) */}
                    <div className="mt-4 sm:hidden space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#059669] dark:text-[#10B981]">
                          <ActiveIcon className="h-3.5 w-3.5" strokeWidth={1.7} />
                          <span className="font-mono" dir="ltr">
                            {activeService.code}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-md border border-zinc-950/10 bg-zinc-100/80 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-white/[0.1] dark:bg-[#0B0B0E] dark:text-[#CBD5E1]">
                          <Clock className="h-3 w-3 text-[#10B981]" strokeWidth={1.6} />
                          <span>{activeService.timeline[lang]}</span>
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold leading-snug text-[#09090B] dark:text-[#F8FAFC]">
                        {activeService.title[lang]}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[13.5px] leading-[1.8] text-zinc-600 dark:text-[#94A3B8] sm:text-[15px] sm:leading-[1.85]">
                    {activeService.description[lang]}
                  </p>

                  {/* Interactive Deep-Inspection Sub-Tabs (Crisp 3-Segment Control on Mobile) */}
                  <div>
                    <div className="grid grid-cols-3 gap-1 rounded-xl border border-zinc-950/[0.08] bg-zinc-100/75 p-1 dark:border-white/[0.08] dark:bg-[#0B0B0E]/85 sm:inline-flex sm:w-auto sm:rounded-none sm:border-0 sm:border-b sm:bg-transparent sm:dark:bg-transparent sm:p-0 sm:pb-3 sm:gap-1.5">
                      {tabs.map((tab) => {
                        const TabIcon = tab.icon;
                        const active = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={cn(
                              "relative inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 sm:px-3.5 text-[11.5px] sm:text-xs font-semibold transition-colors cursor-pointer",
                              active
                                ? "text-[#052E16]"
                                : "text-zinc-600 hover:text-[#09090B] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                            )}
                          >
                            {active && (
                              <motion.span
                                layoutId="stageSubTab"
                                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                className="absolute inset-0 rounded-lg bg-[#10B981]"
                              />
                            )}
                            <TabIcon className="relative z-10 h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                            <span className="relative z-10 sm:hidden truncate">{tab.shortLabel}</span>
                            <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Tab Body */}
                    <div className="mt-4 min-h-[156px]">
                      <AnimatePresence mode="wait" initial={false}>
                        {activeTab === "deliverables" && (
                          <motion.div
                            key="deliverables"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                          >
                            {activeService.deliverables[lang].map((item) => (
                              <div
                                key={item}
                                className="flex items-start gap-2.5 rounded-xl border border-zinc-950/[0.07] bg-zinc-50/90 p-3 sm:p-3.5 text-xs leading-relaxed text-zinc-800 dark:border-white/[0.07] dark:bg-[#0B0B0E]/85 dark:text-[#CBD5E1]"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#10B981]"
                                  strokeWidth={1.6}
                                />
                                <span>{item}</span>
                              </div>
                            ))}
                          </motion.div>
                        )}

                        {activeTab === "architecture" && (
                          <motion.div
                            key="architecture"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                            className="relative grid grid-cols-1 gap-2.5 sm:gap-3 sm:grid-cols-3"
                          >
                            {blueprint.nodes.map((node, i) => (
                              <div
                                key={node.spec}
                                className="relative rounded-xl border border-zinc-950/[0.08] bg-zinc-50/90 p-3.5 sm:p-4 dark:border-white/[0.08] dark:bg-[#0B0B0E]/90"
                              >
                                <div className="flex items-center justify-between">
                                  <span
                                    className="rounded bg-[#10B981]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#059669] dark:text-[#10B981]"
                                    dir="ltr"
                                  >
                                    LAYER 0{i + 1}
                                  </span>
                                  <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.5} />
                                </div>
                                <div className="mt-2.5 sm:mt-3 text-xs font-bold text-[#09090B] dark:text-[#F8FAFC]">
                                  {isAr ? node.labelAr : node.labelEn}
                                </div>
                                <div
                                  className="mt-1 font-mono text-[10.5px] text-zinc-500 dark:text-[#94A3B8]"
                                  dir="ltr"
                                >
                                  {node.spec}
                                </div>
                              </div>
                            ))}
                          </motion.div>
                        )}

                        {activeTab === "benchmarks" && (
                          <motion.div
                            key="benchmarks"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-2.5 sm:space-y-3"
                          >
                            {blueprint.benchmarks.map((bm) => (
                              <div
                                key={bm.labelEn}
                                className="rounded-xl border border-zinc-950/[0.07] bg-zinc-50/90 px-3.5 py-3 sm:px-4 dark:border-white/[0.07] dark:bg-[#0B0B0E]/85"
                              >
                                <div className="flex items-center justify-between gap-2 text-xs">
                                  <span className="font-medium text-zinc-700 dark:text-[#CBD5E1]">
                                    {isAr ? bm.labelAr : bm.labelEn}
                                  </span>
                                  <span
                                    className="shrink-0 font-mono font-bold text-[#059669] dark:text-[#10B981]"
                                    dir="ltr"
                                  >
                                    {bm.value}
                                  </span>
                                </div>
                                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${bm.pct}%` }}
                                    transition={{ duration: 0.6, ease: "easeOut" }}
                                    className="h-full rounded-full bg-[#10B981]"
                                  />
                                </div>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Bottom Tech Stack & Action Footer */}
                  <div className="flex flex-col gap-4 border-t border-zinc-950/[0.08] dark:border-white/[0.08] pt-4 sm:pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-1.5" dir="ltr">
                      {activeService.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-950/10 bg-zinc-50 px-2 py-0.5 sm:px-2.5 sm:py-1 font-mono text-[10.5px] sm:text-[11px] text-zinc-700 dark:border-white/[0.08] dark:bg-[#0B0B0E] dark:text-[#94A3B8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/contact?service=${activeService.id}`}
                      className="btn-emerald-glow w-full sm:w-auto shrink-0 px-6 py-3.5 sm:py-3 text-xs font-bold tracking-wide"
                    >
                      <span>{isAr ? "ابدأ هذا التخصص الآن" : "Architect This Track"}</span>
                      <ArrowIcon className="h-4 w-4 text-[#10B981]" strokeWidth={1.75} />
                      <BorderBeamSvg rx={11} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
