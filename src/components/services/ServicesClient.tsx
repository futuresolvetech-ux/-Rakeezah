"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  Sparkles,
  Layers,
  Sliders,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BorderBeamSvg } from "@/components/ui/BorderBeamSvg";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { InteractiveServiceStage } from "@/components/services/InteractiveServiceStage";
import { ArchitectureScopeBuilder } from "@/components/services/ArchitectureScopeBuilder";
import { TrustedLogosSection } from "@/components/home/TrustedLogosSection";
import { ConversionBanner } from "@/components/home/ConversionBanner";
import { useLanguage } from "@/components/providers/LanguageProvider";
import {
  engagementModels,
  compliancePillars,
  serviceFaqs,
} from "@/data/services";
import { cn } from "@/lib/utils";

export function ServicesClient() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileModelIdx, setMobileModelIdx] = useState<number>(1); // default to Recommended Squad
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const quickJumps = [
    { id: "capabilities", label: isAr ? "القدرات الهندسية" : "Capabilities" },
    { id: "scope-builder", label: isAr ? "مصمم المخطط" : "Scope Builder" },
    { id: "engagement-models", label: isAr ? "نماذج التعاقد" : "Models" },
    { id: "governance", label: isAr ? "الامتثال والأمان" : "Governance" },
    { id: "services-faq", label: isAr ? "الأسئلة الشائعة" : "FAQ" },
  ];

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="bg-transparent">
      {/* 1. Monumental Architectural Hero — Mobile-First Compact Rhythm + Desktop Monumental Scale */}
      <section className="relative overflow-hidden border-b border-zinc-950/[0.08] dark:border-white/[0.08] pt-24 pb-12 sm:pt-36 sm:pb-24">
        {/* Subtle Vertical Architectural Grid Rails */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto max-w-7xl absolute inset-y-0 inset-x-0 grid grid-cols-4 px-4 sm:px-6 lg:px-8 opacity-60"
        >
          <div className="border-s border-zinc-950/[0.05] dark:border-white/[0.04]" />
          <div className="border-s border-zinc-950/[0.05] dark:border-white/[0.04]" />
          <div className="border-s border-zinc-950/[0.05] dark:border-white/[0.04]" />
          <div className="border-x border-zinc-950/[0.05] dark:border-white/[0.04]" />
        </div>

        {/* Single Horizontal Architectural Emerald Scan Beam */}
        <motion.div
          aria-hidden="true"
          initial={{ x: "-35%", opacity: 0 }}
          animate={{ x: "135%", opacity: [0, 0.7, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute top-[110px] sm:top-[132px] inset-x-0 h-px w-1/3 bg-gradient-to-r from-transparent via-[#10B981] to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#059669]/25 bg-[#10B981]/10 px-3 sm:px-4 py-1.5 mb-5 sm:mb-7 dark:border-[#10B981]/30">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981] animate-pulse" />
                <span className="font-mono text-[10.5px] sm:text-xs font-semibold tracking-wider text-[#047857] dark:text-[#10B981]">
                  {isAr ? "هندسة البرمجيات والأنظمة المؤسسية · SERVICES" : "ENTERPRISE ENGINEERING PRACTICES"}
                </span>
              </div>

              <h1 className="text-[30px] font-extrabold leading-[1.2] tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-5xl lg:text-[62px] lg:leading-[1.12]">
                {isAr ? (
                  <>
                    نُهندس الأنظمة التي{" "}
                    <span className="text-[#059669] dark:text-[#10B981]">
                      تتفوق في الإنتاج،
                    </span>{" "}
                    <br className="hidden sm:inline" />
                    لا في العروض فقط.
                  </>
                ) : (
                  <>
                    Engineering built to{" "}
                    <span className="text-[#059669] dark:text-[#10B981]">
                      dominate production,
                    </span>{" "}
                    <br className="hidden sm:inline" />
                    not slide decks.
                  </>
                )}
              </h1>

              <p className="mt-4 sm:mt-6 max-w-2xl text-[14.5px] leading-[1.8] text-zinc-600 dark:text-[#94A3B8] sm:text-lg sm:leading-[1.85]">
                {isAr
                  ? "أربع ممارسات هندسية متخصصة تغطي دورة حياة المنتج بالكامل — من المنصات السحابية وتطبيقات الجوال، إلى أنظمة ERP متعددة المستأجرين، ووكلاء الذكاء الاصطناعي، والأنظمة المكانية GIS."
                  : "Four specialized engineering practices covering the complete system lifecycle — from web and native mobile platforms to multi-tenant ERPs, private Arabic AI agents, and PostGIS location intelligence."}
              </p>

              {/* High-Contrast Action Row (Full-Width Touch Buttons on Mobile) */}
              <div className="mt-6 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
                <button
                  type="button"
                  onClick={() => jumpTo("scope-builder")}
                  className="btn-emerald-glow w-full sm:w-auto px-6 sm:px-7 py-3.5 sm:py-4 text-sm font-bold"
                >
                  <Sliders className="h-4 w-4 text-[#10B981]" strokeWidth={1.75} />
                  <span>{isAr ? "صمّم مخطط نظامك تفاعلياً" : "Configure Your Architecture"}</span>
                  <BorderBeamSvg rx={11} />
                </button>

                <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
                  <Link href="/contact">
                    <span>{isAr ? "احجز جلسة مع معماري تقني" : "Speak With an Architect"}</span>
                    <ArrowIcon className="h-4 w-4" strokeWidth={1.6} />
                  </Link>
                </Button>
              </div>

              {/* Mobile Quick-Jump Navigation Pills */}
              <div className="mt-6 -mx-4 px-4 flex items-center gap-2 overflow-x-auto no-scrollbar sm:hidden">
                {quickJumps.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpTo(item.id)}
                    className="shrink-0 rounded-full border border-zinc-950/10 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-zinc-700 backdrop-blur-md active:border-[#10B981] active:text-[#10B981] dark:border-white/[0.1] dark:bg-[#111114]/85 dark:text-[#CBD5E1]"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Architectural Spec Sheet Card */}
            <div className="lg:col-span-4">
              <div className="arch-glass-card rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between border-b border-zinc-950/[0.08] dark:border-white/[0.08] pb-2.5 sm:pb-3">
                  <span className="font-mono text-[10.5px] sm:text-[11px] font-semibold text-zinc-500 dark:text-[#94A3B8]" dir="ltr">
                    DELIVERY STANDARDS
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#059669] dark:text-[#10B981]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    KSA READY
                  </span>
                </div>

                <div className="mt-3.5 sm:mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
                  {[
                    { val: "99.98%", lbl: isAr ? "جاهزية SLA" : "Target SLA" },
                    { val: "ZATCA P2", lbl: isAr ? "فوترة إلكترونية" : "E-Invoicing" },
                    { val: "100% IP", lbl: isAr ? "ملكية الكود" : "Full IP Rights" },
                    { val: "< 25ms", lbl: isAr ? "استجابة النواة" : "Core Latency" },
                  ].map((stat) => (
                    <div
                      key={stat.val}
                      className="flex flex-col items-center rounded-xl border border-zinc-950/[0.07] bg-zinc-50/90 px-2.5 py-2.5 sm:px-3 sm:py-3 text-center dark:border-white/[0.06] dark:bg-[#0B0B0E]/85"
                    >
                      <span
                        className="inline-block font-mono text-[13px] sm:text-sm font-bold text-[#059669] dark:text-[#10B981]"
                        dir="ltr"
                      >
                        {stat.val}
                      </span>
                      <span className="mt-0.5 sm:mt-1 block text-[11px] text-zinc-600 dark:text-[#94A3B8]">
                        {stat.lbl}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.5 Trusted Partner Logos Wall */}
      <TrustedLogosSection />

      {/* 2. Flagship Interactive 4-Discipline Visual & Architectural Explorer */}
      <InteractiveServiceStage />

      {/* 3. Interactive Architecture Scope & Timeline Configurator */}
      <div id="scope-builder" className="scroll-mt-20">
        <ArchitectureScopeBuilder />
      </div>

      {/* 4. Engagement Models — Segmented Tabbed View on Mobile + 3-Column Grid on Desktop */}
      <section
        id="engagement-models"
        className="scroll-mt-20 border-t border-zinc-950/[0.08] dark:border-white/[0.07] py-14 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#059669] dark:text-[#10B981]">
              {isAr ? "نماذج التعاقد والتنفيذ" : "ENGAGEMENT MODELS"}
            </p>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-4xl">
              {isAr
                ? "نماذج شراكة مصممة لمرونة المنشآت"
                : "Partnership structures built for enterprise velocity"}
            </h2>
          </div>

          {/* Mobile 3-Tab Model Switcher (eliminates 1,600px vertical card wall on phones!) */}
          <div className="mt-6 grid grid-cols-3 gap-1.5 rounded-2xl border border-zinc-950/[0.09] bg-zinc-100/80 p-1.5 dark:border-white/[0.08] dark:bg-[#111114]/90 lg:hidden">
            {engagementModels.map((model, idx) => {
              const active = mobileModelIdx === idx;
              const shortMobLabel =
                idx === 0
                  ? isAr
                    ? "نطاق محدد"
                    : "Fixed Scope"
                  : idx === 1
                  ? isAr
                    ? "فريق مخصص"
                    : "Squad"
                  : isAr
                  ? "استشارات"
                  : "Advisory";
              return (
                <button
                  key={`tab-${model.id}`}
                  type="button"
                  onClick={() => setMobileModelIdx(idx)}
                  className={cn(
                    "relative rounded-xl py-2.5 px-2 text-xs font-bold transition-all cursor-pointer",
                    active
                      ? "bg-[#10B981] text-[#052E16] shadow-sm"
                      : "text-zinc-600 dark:text-[#94A3B8]"
                  )}
                >
                  <span>{shortMobLabel}</span>
                  {model.recommended && !active && (
                    <span className="ms-1 inline-block h-1.5 w-1.5 rounded-full bg-[#10B981] align-middle" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile Single Active Model Card */}
          <div className="mt-4 lg:hidden">
            <AnimatePresence mode="wait" initial={false}>
              {(() => {
                const model = engagementModels[mobileModelIdx];
                return (
                  <motion.div
                    key={model.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <SpotlightCard
                      className={cn(
                        "p-5",
                        model.recommended &&
                          "ring-1 ring-[#10B981]/50 shadow-[0_20px_50px_-20px_rgba(16,185,129,0.22)]"
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="font-mono text-[10px] font-semibold tracking-wider text-zinc-500 dark:text-[#64748B]"
                          dir="ltr"
                        >
                          {model.code}
                        </span>
                        {model.recommended && (
                          <Badge variant="accent">
                            <Sparkles className="h-3 w-3" strokeWidth={1.6} />
                            {isAr ? "الأكثر طلباً" : "Most Popular"}
                          </Badge>
                        )}
                      </div>

                      <h3 className="mt-3.5 text-lg font-bold text-[#09090B] dark:text-[#F8FAFC]">
                        {model.title[lang]}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-600 dark:text-[#94A3B8]">
                        {model.subtitle[lang]}
                      </p>

                      <div className="mt-4 rounded-xl border border-zinc-950/[0.07] bg-zinc-50/90 px-3.5 py-2.5 text-xs text-zinc-700 dark:border-white/[0.07] dark:bg-[#0B0B0E]/80 dark:text-[#CBD5E1]">
                        <span className="font-semibold text-[#059669] dark:text-[#10B981]">
                          {isAr ? "مناسب لـ: " : "Best for: "}
                        </span>
                        {model.idealFor[lang]}
                      </div>

                      <ul className="mt-4 space-y-2.5">
                        {model.features[lang].map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-[13px] text-zinc-700 dark:text-[#CBD5E1]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#10B981]"
                              strokeWidth={1.75}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 border-t border-zinc-950/[0.08] dark:border-white/[0.08] pt-4 space-y-3.5">
                        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-[#94A3B8]">
                          <Layers className="h-3.5 w-3.5 text-[#059669] dark:text-[#10B981]" strokeWidth={1.5} />
                          <span>{model.cadence[lang]}</span>
                        </div>
                        <Button
                          asChild
                          variant={model.recommended ? "primary" : "secondary"}
                          size="md"
                          className="w-full"
                        >
                          <Link href="/contact">
                            <span>{isAr ? "ابدأ بهذا النموذج" : "Select This Model"}</span>
                            <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
                          </Link>
                        </Button>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })()}
            </AnimatePresence>
          </div>

          {/* Desktop 3-Column Grid */}
          <div className="mt-12 hidden lg:grid grid-cols-3 gap-6">
            {engagementModels.map((model, idx) => (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="h-full"
              >
                <SpotlightCard
                  className={cn(
                    "h-full p-7",
                    model.recommended &&
                      "ring-1 ring-[#10B981]/50 shadow-[0_20px_50px_-20px_rgba(16,185,129,0.22)]"
                  )}
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-mono text-[10.5px] font-semibold tracking-wider text-zinc-500 dark:text-[#64748B]"
                          dir="ltr"
                        >
                          {model.code}
                        </span>
                        {model.recommended && (
                          <Badge variant="accent">
                            <Sparkles className="h-3 w-3" strokeWidth={1.6} />
                            {isAr ? "الأكثر طلباً" : "Most Popular"}
                          </Badge>
                        )}
                      </div>

                      <h3 className="mt-4 text-xl font-bold text-[#09090B] dark:text-[#F8FAFC]">
                        {model.title[lang]}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-[#94A3B8]">
                        {model.subtitle[lang]}
                      </p>

                      <div className="mt-4 rounded-xl border border-zinc-950/[0.07] bg-zinc-50/90 px-3.5 py-2.5 text-xs text-zinc-700 dark:border-white/[0.07] dark:bg-[#0B0B0E]/80 dark:text-[#CBD5E1]">
                        <span className="font-semibold text-[#059669] dark:text-[#10B981]">
                          {isAr ? "مناسب لـ: " : "Best for: "}
                        </span>
                        {model.idealFor[lang]}
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {model.features[lang].map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-[#CBD5E1]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#10B981]"
                              strokeWidth={1.75}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 border-t border-zinc-950/[0.08] dark:border-white/[0.08] pt-5 space-y-4">
                      <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-[#94A3B8]">
                        <Layers className="h-3.5 w-3.5 text-[#059669] dark:text-[#10B981]" strokeWidth={1.5} />
                        <span>{model.cadence[lang]}</span>
                      </div>
                      <Button
                        asChild
                        variant={model.recommended ? "primary" : "secondary"}
                        size="md"
                        className="w-full"
                      >
                        <Link href="/contact">
                          <span>{isAr ? "ابدأ بهذا النموذج" : "Select This Model"}</span>
                          <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. High-Contrast Architectural Governance Hairline Matrix */}
      <section
        id="governance"
        className="relative scroll-mt-20 border-y border-white/[0.08] bg-[#09090B] text-[#F8FAFC] dark:border-zinc-200 dark:bg-[#FAFAFA] dark:text-[#09090B] py-14 sm:py-24 transition-colors duration-300"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-arch-dots opacity-35 dark:bg-arch-dots-light dark:opacity-50 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_40%,transparent_100%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#10B981] dark:text-[#059669]">
              <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              <span>{isAr ? "ضوابط الأمان والسيادة الرقمية" : "ENTERPRISE GOVERNANCE & COMPLIANCE"}</span>
            </p>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-4xl">
              {isAr
                ? "معايير غير قابلة للتنازل في كل منظومة نطلقها"
                : "Non-negotiable standards built into every release"}
            </h2>
          </div>

          {/* Crisp Hairline-Divided 4-Column Architectural Matrix */}
          <div className="mt-8 sm:mt-12 grid grid-cols-1 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#111114]/70 dark:divide-zinc-950/[0.09] dark:border-zinc-950/[0.09] dark:bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:rtl:divide-x-reverse">
            {compliancePillars.map((pillar, i) => (
              <div
                key={pillar.code}
                className="p-5 sm:p-7 transition-colors hover:bg-white/[0.025] dark:hover:bg-zinc-50"
              >
                <div className="flex items-baseline justify-between sm:block">
                  <div
                    className="font-mono text-2xl sm:text-3xl font-extrabold text-[#10B981]/35 dark:text-[#059669]/25"
                    dir="ltr"
                  >
                    0{i + 1}
                  </div>
                  <span
                    className="sm:mt-3 block font-mono text-[10px] font-semibold tracking-wider text-[#10B981] dark:text-[#059669]"
                    dir="ltr"
                  >
                    {pillar.code}
                  </span>
                </div>
                <h3 className="mt-2 sm:mt-2.5 text-[15px] sm:text-base font-bold text-[#F8FAFC] dark:text-[#09090B]">
                  {pillar.title[lang]}
                </h3>
                <p className="mt-1.5 sm:mt-2.5 text-[13.5px] sm:text-sm leading-relaxed text-[#94A3B8] dark:text-[#52525B]">
                  {pillar.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Numbered Technical FAQ */}
      <section id="services-faq" className="scroll-mt-20 py-14 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-2 sm:gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981]">
                {isAr ? "أسئلة تقنية وتعاقدية" : "TECHNICAL FAQ"}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-4xl">
                {isAr ? "إجابات دقيقة قبل أن نبدأ" : "Straight answers before kickoff"}
              </h2>
            </div>
            <span className="font-mono text-[11px] sm:text-xs text-zinc-500 dark:text-[#64748B]" dir="ltr">
              05 KEY QUESTIONS
            </span>
          </div>

          <div className="mt-7 sm:mt-10 divide-y divide-zinc-950/[0.08] rounded-2xl border border-zinc-950/[0.09] bg-white/80 backdrop-blur-md dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-[#101014]/75">
            {serviceFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question.en}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 sm:gap-4 px-4 py-4 sm:px-6 sm:py-5 text-start transition-colors hover:bg-zinc-50/70 dark:hover:bg-white/[0.02] cursor-pointer"
                  >
                    <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                      <span
                        className="mt-0.5 sm:mt-0 font-mono text-xs font-bold text-[#059669] dark:text-[#10B981]"
                        dir="ltr"
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-[13.5px] sm:text-base font-semibold leading-snug text-[#09090B] dark:text-[#F8FAFC]">
                        {faq.question[lang]}
                      </span>
                    </div>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-[#059669] dark:text-[#10B981] transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      strokeWidth={1.75}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 ps-11 sm:px-6 sm:pb-5 sm:ps-14 text-[13.5px] sm:text-sm leading-[1.8] sm:leading-[1.85] text-zinc-600 dark:text-[#94A3B8]">
                          {faq.answer[lang]}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Conversion CTA Banner */}
      <ConversionBanner />
    </div>
  );
}
