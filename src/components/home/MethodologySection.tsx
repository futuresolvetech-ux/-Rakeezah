"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Clock, FileCode2 } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

/**
 * High-contrast architectural contrast section:
 * - In Dark Mode: Crisp Alabaster (#FAFAFA) band contrasting against Deep Obsidian
 * - In Light Mode: Deep Obsidian (#09090B) band contrasting against Crisp Alabaster
 */
export function MethodologySection() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = t.methodology.steps[activeIndex];

  return (
    <section className="relative border-y border-white/[0.08] bg-[#09090B] text-[#F8FAFC] dark:border-zinc-200 dark:bg-[#FAFAFA] dark:text-[#09090B] py-20 sm:py-28 transition-colors duration-300">
      {/* Subtle Contrast Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-dots opacity-35 dark:bg-arch-dots-light dark:opacity-50 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_40%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#10B981] dark:text-[#059669]">
            {t.methodology.eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#F8FAFC] dark:text-[#09090B] sm:text-4xl">
            {t.methodology.title}
          </h2>
          <p className="mt-4 text-base text-[#94A3B8] dark:text-[#52525B]">
            {t.methodology.subtitle}
          </p>
        </div>

        {/* 4-Step Interactive Horizontal (Desktop) / Vertical (Mobile) Timeline */}
        <div className="mt-12 grid grid-cols-1 gap-3.5 md:grid-cols-4">
          {t.methodology.steps.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "group relative flex flex-col items-start rounded-xl border p-5 text-start transition-all duration-200 cursor-pointer",
                  isActive
                    ? "border-[#10B981]/40 bg-[#141418] text-[#F8FAFC] shadow-lg dark:border-[#09090B] dark:bg-[#09090B] dark:text-[#F8FAFC]"
                    : "border-white/[0.08] bg-[#111114]/70 text-[#F8FAFC] hover:border-white/[0.2] dark:border-zinc-950/10 dark:bg-white dark:text-[#09090B] dark:hover:border-zinc-950/25"
                )}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={cn(
                      "font-mono text-xs font-semibold",
                      isActive
                        ? "text-[#10B981]"
                        : "text-[#10B981] dark:text-[#059669]"
                    )}
                    dir="ltr"
                  >
                    {step.number}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-[10px] tracking-wider",
                      isActive
                        ? "text-[#94A3B8]"
                        : "text-[#64748B] dark:text-[#71717A]"
                    )}
                    dir="ltr"
                  >
                    {step.code}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p
                  className={cn(
                    "mt-2 text-xs leading-relaxed",
                    isActive
                      ? "text-[#94A3B8]"
                      : "text-[#94A3B8] dark:text-[#52525B]"
                  )}
                >
                  {step.summary}
                </p>

                {isActive && (
                  <motion.div
                    layoutId="methodologyActiveBar"
                    className="absolute inset-x-4 bottom-0 h-[2px] rounded-full bg-[#10B981]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Step Engineering Blueprint Detail Panel */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141418] p-6 shadow-sm dark:border-zinc-950/10 dark:bg-white sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.number}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="inline-flex items-center rounded-md bg-[#10B981]/15 border border-[#10B981]/30 px-2.5 py-1 font-mono text-xs font-semibold text-[#10B981] dark:bg-[#09090B] dark:border-transparent"
                    dir="ltr"
                  >
                    STAGE {activeStep.number} · {activeStep.code}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#0B0B0E] px-2.5 py-1 text-xs font-medium text-[#CBD5E1] dark:border-zinc-200 dark:bg-zinc-50 dark:text-zinc-700">
                    <Clock className="h-3.5 w-3.5 text-[#10B981] dark:text-[#059669]" strokeWidth={1.5} />
                    <span>
                      {t.methodology.durationLabel}: {activeStep.duration}
                    </span>
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#F8FAFC] dark:text-[#09090B] sm:text-2xl">
                  {activeStep.title}
                </h3>

                <p className="text-sm leading-[1.8] text-[#94A3B8] dark:text-[#52525B] sm:text-base">
                  {activeStep.details}
                </p>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-[#0B0B0E] p-5 dark:border-zinc-200 dark:bg-[#FAFAFA]">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#CBD5E1] dark:text-zinc-700">
                  <FileCode2 className="h-4 w-4 text-[#10B981] dark:text-[#059669]" strokeWidth={1.5} />
                  <span>{t.methodology.deliverablesLabel}</span>
                </div>
                <ul className="mt-4 space-y-3">
                  {activeStep.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#F8FAFC] dark:text-[#18181B]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981] dark:text-[#059669]"
                        strokeWidth={1.6}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
