"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  Users,
  Clock,
  ShieldCheck,
  Cpu,
  Terminal,
} from "lucide-react";
import { BorderBeamSvg } from "@/components/ui/BorderBeamSvg";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

type ScaleTier = "mvp" | "growth" | "enterprise";

interface ScopeModule {
  id: string;
  labelAr: string;
  labelEn: string;
  subAr: string;
  subEn: string;
  weeks: number;
  stack: string[];
  serviceKey: "apps" | "erp" | "ai" | "gis";
}

const SCOPE_MODULES: ScopeModule[] = [
  {
    id: "web-platform",
    labelAr: "منصة ويب عالية الأداء",
    labelEn: "High-Speed Web Platform",
    subAr: "Next.js · لوحات تحكم · RTL/LTR",
    subEn: "Next.js · Dashboards · RTL/LTR",
    weeks: 4,
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    serviceKey: "apps",
  },
  {
    id: "mobile-app",
    labelAr: "تطبيق جوال iOS & Android",
    labelEn: "Native-Feel Mobile App",
    subAr: "React Native · إشعارات · Offline",
    subEn: "React Native · Push · Offline Sync",
    weeks: 5,
    stack: ["React Native", "Node.js"],
    serviceKey: "apps",
  },
  {
    id: "erp-core",
    labelAr: "نواة ERP متعددة المستأجرين",
    labelEn: "Multi-Tenant ERP Core",
    subAr: "عزل RLS · صلاحيات RBAC · محاسبة",
    subEn: "RLS Isolation · RBAC · Double-Entry",
    weeks: 6,
    stack: ["Go", "PostgreSQL RLS", "Redis"],
    serviceKey: "erp",
  },
  {
    id: "zatca-payments",
    labelAr: "الفوترة ZATCA ومدفوعات مدى",
    labelEn: "ZATCA Phase 2 & Mada Pay",
    subAr: "توقيع XML · Apple Pay · تسويات",
    subEn: "XML Clearance · Apple Pay · Ledger",
    weeks: 2,
    stack: ["ZATCA API", "Mada / Apple Pay"],
    serviceKey: "erp",
  },
  {
    id: "ai-rag",
    labelAr: "وكيل ذكاء اصطناعي و RAG عربي",
    labelEn: "Private Arabic AI Agent & RAG",
    subAr: "فرز آلي · تحليل عقود · سحابة خاصة",
    subEn: "Auto-Triage · Doc Parsing · VPC",
    weeks: 4,
    stack: ["Python", "pgvector", "LLM / RAG"],
    serviceKey: "ai",
  },
  {
    id: "gis-spatial",
    labelAr: "محرك خرائط وتحليل مكاني GIS",
    labelEn: "PostGIS Spatial Intelligence",
    subAr: "أسوار جغرافية · خرائط 60fps · تتبع",
    subEn: "Geofencing · 60fps Vector Tiles",
    weeks: 4,
    stack: ["PostGIS", "MapLibre GL"],
    serviceKey: "gis",
  },
];

const SCALE_TIERS: {
  id: ScaleTier;
  shortAr: string;
  shortEn: string;
  labelAr: string;
  labelEn: string;
  descAr: string;
  descEn: string;
  multiplier: number;
  squadAr: string;
  squadEn: string;
  sla: string;
}[] = [
  {
    id: "mvp",
    shortAr: "MVP",
    shortEn: "MVP",
    labelAr: "إطلاق سريع (MVP)",
    labelEn: "Rapid Launch (MVP)",
    descAr: "إثبات فكرة جاهز للسوق بأسرع وقت",
    descEn: "Production-grade market launch",
    multiplier: 0.85,
    squadAr: "1 معماري · 2 مهندس Full-Stack",
    squadEn: "1 Architect · 2 Senior Engineers",
    sla: "99.9%",
  },
  {
    id: "growth",
    shortAr: "نمو",
    shortEn: "Growth",
    labelAr: "منظومة أعمال (Growth)",
    labelEn: "Scaling Platform (Growth)",
    descAr: "تكاملات كاملة وتوسع عالي للأحمال",
    descEn: "Full integrations & scalable traffic",
    multiplier: 1.0,
    squadAr: "1 معماري · 3 مهندسين · 1 DevOps",
    squadEn: "1 Architect · 3 Engineers · 1 DevOps",
    sla: "99.95%",
  },
  {
    id: "enterprise",
    shortAr: "مؤسسات",
    shortEn: "Enterprise",
    labelAr: "مؤسسة كبرى (Enterprise)",
    labelEn: "Mission-Critical Enterprise",
    descAr: "توافر Multi-AZ وامتثال NCA و SLA 24/7",
    descEn: "Multi-AZ HA, NCA compliance & 24/7 SLA",
    multiplier: 1.25,
    squadAr: "1 معماري رئيسي · 4 مهندسين · أمان و QA",
    squadEn: "1 Principal Architect · 4 Eng · Sec/QA",
    sla: "99.98%",
  },
];

/**
 * Interactive Architectural Scope & Timeline Configurator.
 * Lets founders/CTOs compose their target system and hand off the exact blueprint to /contact.
 */
export function ArchitectureScopeBuilder() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const [tier, setTier] = useState<ScaleTier>("growth");
  const [selectedModules, setSelectedModules] = useState<string[]>([
    "web-platform",
    "erp-core",
    "zatca-payments",
  ]);

  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const toggleModule = (id: string) => {
    setSelectedModules((prev) => {
      if (prev.includes(id)) {
        return prev.length === 1 ? prev : prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const result = useMemo(() => {
    const activeTier = SCALE_TIERS.find((t) => t.id === tier) ?? SCALE_TIERS[1];
    const picked = SCOPE_MODULES.filter((m) => selectedModules.includes(m.id));
    const rawWeeks = picked.reduce((acc, m) => acc + m.weeks, 0);
    // Parallel squad execution compression
    const minWeeks = Math.max(4, Math.round(rawWeeks * 0.65 * activeTier.multiplier));
    const maxWeeks = Math.max(minWeeks + 2, Math.round(rawWeeks * 0.9 * activeTier.multiplier));

    const stack = Array.from(
      new Set([
        ...picked.flatMap((m) => m.stack),
        "Docker",
        tier === "enterprise" ? "AWS me-central-1 (Multi-AZ)" : "AWS Cloud",
      ])
    );

    const primaryService = picked[0]?.serviceKey ?? "erp";

    const briefSummary = isAr
      ? `نطاق مقترح (${activeTier.labelAr}): ${picked
          .map((m) => m.labelAr)
          .join(" + ")} — المدة المقدرة ${minWeeks}-${maxWeeks} أسبوع.`
      : `Proposed Scope (${activeTier.labelEn}): ${picked
          .map((m) => m.labelEn)
          .join(" + ")} — Est. ${minWeeks}-${maxWeeks} weeks.`;

    return {
      activeTier,
      picked,
      minWeeks,
      maxWeeks,
      stack,
      primaryService,
      briefSummary,
    };
  }, [tier, selectedModules, isAr]);

  const contactHref = `/contact?service=${result.primaryService}&brief=${encodeURIComponent(
    result.briefSummary
  )}`;

  return (
    <section className="relative border-t border-zinc-950/[0.08] dark:border-white/[0.07] py-14 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12 max-w-3xl">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#059669]/25 bg-[#10B981]/10 px-3 py-1 mb-3.5 dark:border-[#10B981]/30">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#059669] dark:text-[#10B981]" strokeWidth={1.6} />
            <span className="font-mono text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#047857] dark:text-[#10B981]">
              {isAr ? "أداة تخطيط معمارية تفاعلية" : "INTERACTIVE ARCHITECTURE CONFIGURATOR"}
            </span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-4xl">
            {isAr
              ? "صمّم مخطط نظامك واحصل على تقدير هندسي فوري"
              : "Compose your system blueprint and estimate delivery live"}
          </h2>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-[#94A3B8]">
            {isAr
              ? "اختر المكونات ومستوى التوسع المطلوب لنولّد لك البنية الموصى بها، تشكيل الفريق، والمدة المتوقعة فوراً."
              : "Toggle the exact modules and enterprise scale you need to generate a recommended stack, squad composition, and realistic delivery window."}
          </p>
        </div>

        {/* Mobile Sticky Live Estimate Pill Bar (instant feedback while toggling modules!) */}
        <div className="sticky top-[70px] z-30 mb-4 lg:hidden">
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#10B981]/35 bg-[#09090B]/95 px-3.5 py-2.5 text-[#F8FAFC] shadow-[0_12px_32px_-12px_rgba(0,0,0,0.75)] backdrop-blur-xl">
            <div className="flex items-center gap-3 min-w-0">
              <div>
                <div className="text-[10px] text-[#94A3B8]">
                  {isAr ? "المدة المقدرة" : "Timeline"}
                </div>
                <div className="font-mono text-xs font-bold text-[#10B981]" dir="ltr">
                  {result.minWeeks}–{result.maxWeeks}w
                </div>
              </div>
              <div className="h-6 w-px bg-white/10" />
              <div>
                <div className="text-[10px] text-[#94A3B8]">SLA</div>
                <div className="font-mono text-xs font-bold text-[#F8FAFC]" dir="ltr">
                  {result.activeTier.sla}
                </div>
              </div>
              <div className="h-6 w-px bg-white/10" />
              <div>
                <div className="text-[10px] text-[#94A3B8]">
                  {isAr ? "الوحدات" : "Modules"}
                </div>
                <div className="font-mono text-xs font-bold text-[#F8FAFC]" dir="ltr">
                  {selectedModules.length}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("blueprint-output")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#10B981] px-3 py-1.5 text-[11px] font-bold text-[#052E16] cursor-pointer"
            >
              <span>{isAr ? "المخطط" : "Blueprint"}</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={2.2} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left/Start: Interactive Module & Scale Configurator (7 cols) */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* Step 1: Scale Tier Selector */}
            <div className="arch-glass-card rounded-2xl p-4 sm:p-6">
              <div className="mb-3.5 sm:mb-4 flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#09090B] dark:text-[#F8FAFC]">
                  {isAr ? "1. حجم ومستوى المنظومة" : "1. Target Scale & Compliance Tier"}
                </span>
                <span className="font-mono text-[10.5px] sm:text-[11px] text-zinc-500 dark:text-[#64748B]" dir="ltr">
                  TIER SELECT
                </span>
              </div>

              {/* Compact 3-Column Segmented Cards on Mobile + Full Cards on Desktop */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {SCALE_TIERS.map((item) => {
                  const active = tier === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTier(item.id)}
                      className={cn(
                        "rounded-xl border p-3 sm:p-4 text-center sm:text-start transition-all duration-200 cursor-pointer",
                        active
                          ? "border-[#10B981] bg-[#10B981]/14 text-[#09090B] dark:text-[#F8FAFC]"
                          : "border-zinc-950/[0.08] bg-zinc-50/80 text-zinc-700 hover:border-zinc-950/20 dark:border-white/[0.08] dark:bg-[#0B0B0E]/80 dark:text-[#CBD5E1] dark:hover:border-white/[0.2]"
                      )}
                    >
                      <div className="flex items-center justify-center sm:justify-between gap-1.5">
                        <span className="text-xs font-bold sm:hidden">
                          {isAr ? item.shortAr : item.shortEn}
                        </span>
                        <span className="hidden sm:inline text-xs font-bold">
                          {isAr ? item.labelAr : item.labelEn}
                        </span>
                        <span
                          className={cn(
                            "hidden sm:inline-block h-2 w-2 rounded-full",
                            active ? "bg-[#10B981]" : "bg-zinc-300 dark:bg-zinc-700"
                          )}
                        />
                      </div>
                      <div
                        className={cn(
                          "mt-1 font-mono text-[10.5px] font-semibold sm:hidden",
                          active ? "text-[#059669] dark:text-[#10B981]" : "text-zinc-500 dark:text-[#64748B]"
                        )}
                        dir="ltr"
                      >
                        {item.sla}
                      </div>
                      <p className="hidden sm:block mt-1.5 text-[11px] leading-relaxed text-zinc-500 dark:text-[#94A3B8]">
                        {isAr ? item.descAr : item.descEn}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Tier Summary Line on Mobile */}
              <p className="mt-3 rounded-lg border border-zinc-950/[0.07] bg-zinc-50/80 px-3 py-2 text-xs text-zinc-600 dark:border-white/[0.07] dark:bg-[#0B0B0E]/80 dark:text-[#94A3B8] sm:hidden">
                <span className="font-bold text-[#059669] dark:text-[#10B981]">
                  {isAr ? result.activeTier.labelAr : result.activeTier.labelEn}:{" "}
                </span>
                {isAr ? result.activeTier.descAr : result.activeTier.descEn}
              </p>
            </div>

            {/* Step 2: Interactive Engineering Modules Grid */}
            <div className="arch-glass-card rounded-2xl p-4 sm:p-6">
              <div className="mb-3.5 sm:mb-4 flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#09090B] dark:text-[#F8FAFC]">
                  {isAr ? "2. المكونات والوحدات المطلوبة" : "2. Engineering Modules & Integrations"}
                </span>
                <span
                  className="shrink-0 rounded-md bg-[#10B981]/15 px-2 py-0.5 font-mono text-[10.5px] sm:text-[11px] font-semibold text-[#059669] dark:text-[#10B981]"
                  dir="ltr"
                >
                  {selectedModules.length} SELECTED
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:gap-3 sm:grid-cols-2">
                {SCOPE_MODULES.map((mod) => {
                  const selected = selectedModules.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      className={cn(
                        "group flex items-start justify-between gap-3 rounded-xl border p-3.5 sm:p-4 text-start transition-all duration-200 cursor-pointer",
                        selected
                          ? "border-[#10B981]/60 bg-[#10B981]/[0.09] text-[#09090B] dark:text-[#F8FAFC]"
                          : "border-zinc-950/[0.08] bg-zinc-50/75 text-zinc-700 hover:border-zinc-950/20 dark:border-white/[0.07] dark:bg-[#0B0B0E]/75 dark:text-[#CBD5E1] dark:hover:border-white/[0.18]"
                      )}
                    >
                      <div className="min-w-0">
                        <div className="text-[13px] sm:text-xs font-bold leading-snug">
                          {isAr ? mod.labelAr : mod.labelEn}
                        </div>
                        <div className="mt-1 text-[11px] text-zinc-500 dark:text-[#94A3B8]">
                          {isAr ? mod.subAr : mod.subEn}
                        </div>
                      </div>

                      <div
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                          selected
                            ? "border-[#10B981] bg-[#10B981] text-[#052E16]"
                            : "border-zinc-300 bg-white dark:border-white/[0.15] dark:bg-transparent"
                        )}
                      >
                        {selected && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right/End: Live Architectural Blueprint Output Panel (5 cols, always high-contrast obsidian console) */}
          <div id="blueprint-output" className="scroll-mt-24 lg:col-span-5 lg:sticky lg:top-28">
            <div
              data-beam-always="true"
              className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.12] bg-[#09090B] p-5 text-[#F8FAFC] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.65)] sm:p-7"
            >
              <BorderBeamSvg rx={23} />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-arch-dots opacity-35"
              />

              <div className="relative z-10 space-y-5 sm:space-y-6">
                {/* Console Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3.5 sm:pb-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-[#10B981]" strokeWidth={1.6} />
                    <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-wider text-[#F8FAFC]" dir="ltr">
                      RAKEEZAH // BLUEPRINT
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#10B981]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
                    LIVE ESTIMATE
                  </span>
                </div>

                {/* Estimated Delivery & SLA KPI Pair */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/[0.08] bg-[#121216] p-3.5 sm:p-4">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                      <Clock className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.5} />
                      <span>{isAr ? "المدة التقديرية" : "Est. Timeline"}</span>
                    </div>
                    <motion.div
                      key={`${result.minWeeks}-${result.maxWeeks}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 sm:mt-2 font-mono text-lg sm:text-xl font-bold text-[#10B981]"
                      dir="ltr"
                    >
                      {result.minWeeks} – {result.maxWeeks}w
                    </motion.div>
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-[#121216] p-3.5 sm:p-4">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.5} />
                      <span>{isAr ? "هدف الجاهزية SLA" : "Target SLA"}</span>
                    </div>
                    <motion.div
                      key={result.activeTier.sla}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 sm:mt-2 font-mono text-lg sm:text-xl font-bold text-[#F8FAFC]"
                      dir="ltr"
                    >
                      {result.activeTier.sla}
                    </motion.div>
                  </div>
                </div>

                {/* Recommended Squad */}
                <div className="rounded-xl border border-white/[0.08] bg-[#121216] p-3.5 sm:p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
                    <Users className="h-4 w-4 text-[#10B981]" strokeWidth={1.5} />
                    <span>{isAr ? "تشكيل الفريق المقترح" : "Recommended Squad"}</span>
                  </div>
                  <div className="mt-1.5 sm:mt-2 text-sm font-semibold text-[#F8FAFC]">
                    {isAr ? result.activeTier.squadAr : result.activeTier.squadEn}
                  </div>
                </div>

                {/* Auto-Generated Recommended Stack */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
                    <Cpu className="h-4 w-4 text-[#10B981]" strokeWidth={1.5} />
                    <span>{isAr ? "البنية التقنية الموصى بها" : "Recommended Architecture Stack"}</span>
                  </div>
                  <div className="mt-2.5 sm:mt-3 flex flex-wrap gap-1.5" dir="ltr">
                    {result.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.1] bg-[#14141A] px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* One-Click Handoff CTA to Contact Page */}
                <div className="border-t border-white/[0.08] pt-4 sm:pt-5">
                  <Link
                    href={contactHref}
                    className="btn-emerald-glow w-full py-3.5 sm:py-4 text-sm font-bold"
                  >
                    <span>
                      {isAr
                        ? "اعتماد المخطط وطلب عرض فني"
                        : "Use This Blueprint & Request Proposal"}
                    </span>
                    <ArrowIcon className="h-4 w-4 text-[#10B981]" strokeWidth={1.75} />
                    <BorderBeamSvg rx={11} />
                  </Link>
                  <p className="mt-2.5 text-center font-mono text-[10.5px] text-[#64748B]">
                    {isAr
                      ? "سيتم تعبئة تفاصيل المخطط تلقائياً في نموذج التواصل"
                      : "Your selected modules will auto-fill the technical brief form"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
