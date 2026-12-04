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
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-transparent">
      {/* 1. Monumental Architectural Hero with Stripe-style Hairline Rails */}
      <section className="relative overflow-hidden border-b border-zinc-950/[0.08] dark:border-white/[0.08] pt-32 pb-20 sm:pt-40 sm:pb-24">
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
          className="pointer-events-none absolute top-[132px] inset-x-0 h-px w-1/3 bg-gradient-to-r from-transparent via-[#10B981] to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-8"
            >
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#059669]/25 bg-[#10B981]/10 px-3.5 sm:px-4 py-1.5 mb-7 dark:border-[#10B981]/30">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981] animate-pulse" />
                <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-wider text-[#047857] dark:text-[#10B981]">
                  {isAr ? "هندسة البرمجيات والأنظمة المؤسسية · SERVICES" : "ENTERPRISE ENGINEERING PRACTICES"}
                </span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-6xl lg:text-[62px]">
                {isAr ? (
                  <>
                    نُهندس الأنظمة التي{" "}
                    <span className="text-[#059669] dark:text-[#10B981]">
                      تتفوق في الإنتاج،
                    </span>
                    <br className="hidden sm:inline" /> لا في العروض فقط.
                  </>
                ) : (
                  <>
                    Engineering built to{" "}
                    <span className="text-[#059669] dark:text-[#10B981]">
                      dominate production,
                    </span>
                    <br className="hidden sm:inline" /> not slide decks.
                  </>
                )}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-[1.85] text-zinc-600 dark:text-[#94A3B8] sm:text-lg">
                {isAr
                  ? "أربع ممارسات هندسية متخصصة تغطي دورة حياة المنتج بالكامل — من المنصات السحابية وتطبيقات الجوال، إلى أنظمة ERP متعددة المستأجرين، ووكلاء الذكاء الاصطناعي، والأنظمة المكانية GIS."
                  : "Four specialized engineering practices covering the complete system lifecycle — from web and native mobile platforms to multi-tenant ERPs, private Arabic AI agents, and PostGIS location intelligence."}
              </p>

              {/* High-Contrast Action Row */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#scope-builder"
                  className="btn-emerald-glow px-7 py-4 text-sm font-bold"
                >
                  <Sliders className="h-4 w-4 text-[#10B981]" strokeWidth={1.75} />
                  <span>{isAr ? "صمّم مخطط نظامك تفاعلياً" : "Configure Your Architecture"}</span>
                  <BorderBeamSvg rx={11} />
                </a>

                <Button asChild size="lg" variant="secondary">
                  <Link href="/contact">
                    <span>{isAr ? "احجز جلسة مع معماري تقني" : "Speak With an Architect"}</span>
                    <ArrowIcon className="h-4 w-4" strokeWidth={1.6} />
                  </Link>
                </Button>
              </div>
            </motion.div>

            {/* Right Architectural Spec Sheet Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="lg:col-span-4"
            >
              <div className="arch-glass-card rounded-2xl p-5">
                <div className="flex items-center justify-between border-b border-zinc-950/[0.08] dark:border-white/[0.08] pb-3">
                  <span className="font-mono text-[11px] font-semibold text-zinc-500 dark:text-[#94A3B8]" dir="ltr">
                    DELIVERY STANDARDS
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#059669] dark:text-[#10B981]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    KSA READY
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  {[
                    { val: "99.98%", lbl: isAr ? "جاهزية SLA" : "Target SLA" },
                    { val: "ZATCA P2", lbl: isAr ? "فوترة إلكترونية" : "E-Invoicing" },
                    { val: "100% IP", lbl: isAr ? "ملكية الكود" : "Full IP Rights" },
                    { val: "< 25ms", lbl: isAr ? "استجابة النواة" : "Core Latency" },
                  ].map((stat) => (
                    <div
                      key={stat.val}
                      className="flex flex-col items-center rounded-xl border border-zinc-950/[0.07] bg-zinc-50/90 px-3 py-3 text-center dark:border-white/[0.06] dark:bg-[#0B0B0E]/85"
                    >
                      <span
                        className="inline-block font-mono text-sm font-bold text-[#059669] dark:text-[#10B981]"
                        dir="ltr"
                      >
                        {stat.val}
                      </span>
                      <span className="mt-1 block text-[11px] text-zinc-600 dark:text-[#94A3B8]">
                        {stat.lbl}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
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

      {/* 4. Engagement Models with Linear/Raycast Mouse-Tracking SpotlightCards */}
      <section className="border-t border-zinc-950/[0.08] dark:border-white/[0.07] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#059669] dark:text-[#10B981]">
              {isAr ? "نماذج التعاقد والتنفيذ" : "ENGAGEMENT MODELS"}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-4xl">
              {isAr
                ? "نماذج شراكة مصممة لمرونة المنشآت"
                : "Partnership structures built for enterprise velocity"}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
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
                    "h-full p-6 sm:p-7",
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
      <section className="relative border-y border-white/[0.08] bg-[#09090B] text-[#F8FAFC] dark:border-zinc-200 dark:bg-[#FAFAFA] dark:text-[#09090B] py-20 sm:py-24 transition-colors duration-300">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-arch-dots opacity-35 dark:bg-arch-dots-light dark:opacity-50 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_40%,transparent_100%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#10B981] dark:text-[#059669]">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.6} />
              <span>{isAr ? "ضوابط الأمان والسيادة الرقمية" : "ENTERPRISE GOVERNANCE & COMPLIANCE"}</span>
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {isAr
                ? "معايير غير قابلة للتنازل في كل منظومة نطلقها"
                : "Non-negotiable standards built into every release"}
            </h2>
          </div>

          {/* Crisp Hairline-Divided 4-Column Architectural Matrix (Vercel/Stripe style) */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#111114]/70 dark:divide-zinc-950/[0.09] dark:border-zinc-950/[0.09] dark:bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:rtl:divide-x-reverse">
            {compliancePillars.map((pillar, i) => (
              <div
                key={pillar.code}
                className="p-7 transition-colors hover:bg-white/[0.025] dark:hover:bg-zinc-50"
              >
                <div
                  className="font-mono text-3xl font-extrabold text-[#10B981]/35 dark:text-[#059669]/25"
                  dir="ltr"
                >
                  0{i + 1}
                </div>
                <span
                  className="mt-3 block font-mono text-[10px] font-semibold tracking-wider text-[#10B981] dark:text-[#059669]"
                  dir="ltr"
                >
                  {pillar.code}
                </span>
                <h3 className="mt-2.5 text-base font-bold text-[#F8FAFC] dark:text-[#09090B]">
                  {pillar.title[lang]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] dark:text-[#52525B]">
                  {pillar.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Numbered Technical FAQ */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981]">
                {isAr ? "أسئلة تقنية وتعاقدية" : "TECHNICAL FAQ"}
              </p>
              <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-4xl">
                {isAr ? "إجابات دقيقة قبل أن نبدأ" : "Straight answers before kickoff"}
              </h2>
            </div>
            <span className="font-mono text-xs text-zinc-500 dark:text-[#64748B]" dir="ltr">
              05 KEY QUESTIONS
            </span>
          </div>

          <div className="mt-10 divide-y divide-zinc-950/[0.08] rounded-2xl border border-zinc-950/[0.09] bg-white/80 backdrop-blur-md dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-[#101014]/75">
            {serviceFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question.en}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start transition-colors hover:bg-zinc-50/70 dark:hover:bg-white/[0.02] cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="font-mono text-xs font-bold text-[#059669] dark:text-[#10B981]"
                        dir="ltr"
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-semibold text-[#09090B] dark:text-[#F8FAFC] sm:text-base">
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
                        <div className="px-6 pb-5 ps-14 text-sm leading-[1.85] text-zinc-600 dark:text-[#94A3B8]">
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
