"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Bot,
  Smartphone,
  MapPin,
  TrendingUp,
  Play,
} from "lucide-react";
import { BorderBeamSvg } from "@/components/ui/BorderBeamSvg";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const { lang, t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = t.hero.slides;
  const current = slides[activeSlide];
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const slideIcons = {
    erp: Building2,
    ai: Bot,
    mobile: Smartphone,
    gis: MapPin,
  };

  const ActiveIcon = slideIcons[current.id];

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] lg:min-h-[820px] flex items-center overflow-hidden border-b border-zinc-950/[0.08] dark:border-white/[0.07] bg-transparent pt-24 pb-14 sm:pt-32 sm:pb-24"
    >
      {/* Subtle bottom depth vignette merging cleanly into the global drifting grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#FAFAFA]/20 to-[#FAFAFA]/55 dark:via-[#09090B]/20 dark:to-[#09090B]/60"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-14 lg:flex-row lg:gap-16">
          {/* Start Column: Editorial Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full lg:w-1/2 text-center lg:text-start"
          >
            {/* Pulsing Emerald Pill Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#059669]/25 bg-[#10B981]/10 px-4 py-1.5 mb-8 dark:border-[#10B981]/30">
              <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981] animate-pulse" />
              <span className="font-mono text-xs font-medium tracking-wide text-[#047857] dark:text-[#10B981]">
                {t.hero.statusBadge}
              </span>
            </div>

            {/* Bold Commanding Headline */}
            <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-5xl lg:text-[54px] mb-6">
              <span>{t.hero.headlineLine1}</span>
              <br />
              <span className="mt-1.5 inline-block text-[#059669] dark:text-[#10B981]">
                {t.hero.headlineLine2}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mx-auto max-w-xl text-base leading-[1.8] text-zinc-600 dark:text-[#94A3B8] sm:text-lg mb-10 lg:mx-0">
              {t.hero.subheadline}
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <Link
                href="/contact"
                className="btn-emerald-glow px-8 py-4 text-sm font-bold tracking-wide"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowIcon className="h-4 w-4 text-[#10B981]" strokeWidth={1.75} />
                <BorderBeamSvg rx={11} />
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center rounded-xl border border-zinc-950/12 bg-white/85 px-7 py-4 text-sm font-semibold text-zinc-800 backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:border-zinc-950/25 hover:bg-white hover:text-[#09090B] dark:border-white/[0.1] dark:bg-[#141418]/80 dark:text-[#CBD5E1] dark:hover:border-white/[0.2] dark:hover:bg-[#1C1C21] dark:hover:text-[#F8FAFC]"
              >
                {t.hero.secondaryCta}
              </Link>

              <a
                href="#client-journey-video"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("client-journey-video")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#059669]/25 bg-[#10B981]/10 px-5 py-4 text-sm font-semibold text-[#047857] transition-all duration-300 hover:bg-[#10B981]/18 dark:border-[#10B981]/30 dark:text-[#10B981]"
              >
                <Play className="h-3.5 w-3.5 fill-current" strokeWidth={1.75} />
                <span>{lang === "ar" ? "شاهد رحلة العميل" : "Watch Film"}</span>
              </a>
            </div>

            {/* Crisp Proof Metrics Strip (Properly RTL/LTR aligned) */}
            <div className="mt-12 grid grid-cols-3 gap-3 border-t border-zinc-950/[0.08] dark:border-white/[0.08] pt-7">
              {t.hero.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex flex-col items-center text-center lg:items-start lg:text-start"
                >
                  <span
                    className="inline-block font-mono text-xl font-bold tracking-tight text-[#059669] dark:text-[#10B981] sm:text-2xl"
                    dir="ltr"
                  >
                    {metric.value}
                  </span>
                  <span className="mt-1 block text-xs text-zinc-600 dark:text-[#94A3B8]">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* End Column: Floating Auto-Cycling Glass Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: "easeOut" }}
            className="relative w-full lg:w-1/2"
          >
            <div className="relative mx-auto flex min-h-[420px] sm:min-h-[500px] w-full max-w-[490px] flex-col animate-arch-float lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2.25rem] bg-[#10B981]/[0.08] dark:bg-[#10B981]/[0.07] blur-3xl"
              />

              <div
                data-beam-always="true"
                className="arch-glass-card relative z-10 flex flex-grow flex-col justify-between rounded-[2rem] p-4"
              >
                <BorderBeamSvg rx={31} />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="flex flex-grow flex-col justify-between"
                  >
                    <div>
                      {/* 4:3 Studio Showcase Image */}
                      <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-[1.45rem] border border-zinc-950/10 dark:border-white/[0.07] bg-[#0B0B0E]">
                        <Image
                          src={current.image}
                          alt={current.title}
                          fill
                          priority={activeSlide === 0}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-[#09090B]/15 to-transparent" />

                        {/* Top Floating Badge & Metric Pill */}
                        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                          <span
                            className="rounded-lg border border-white/[0.12] bg-[#09090B]/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#F8FAFC] backdrop-blur-md"
                            dir="ltr"
                          >
                            {current.badge}
                          </span>
                          <span
                            className="inline-flex items-center gap-1 rounded-lg border border-[#10B981]/30 bg-[#09090B]/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#10B981] backdrop-blur-md"
                            dir="ltr"
                          >
                            <TrendingUp className="h-3 w-3" strokeWidth={1.75} />
                            {current.metric}
                          </span>
                        </div>
                      </div>

                      {/* Slide Details */}
                      <div className="px-3 pb-10 pt-1 text-start">
                        <div className="mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#059669]/25 bg-[#10B981]/10 text-[#059669] dark:border-[#10B981]/25 dark:text-[#10B981]">
                          <ActiveIcon className="h-5 w-5" strokeWidth={1.5} />
                        </div>
                        <h2 className="text-xl font-bold tracking-tight text-[#09090B] dark:text-[#F8FAFC] mb-2">
                          {current.title}
                        </h2>
                        <p className="text-sm leading-relaxed text-zinc-600 dark:text-[#94A3B8]">
                          {current.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Interactive Slide Indicator Pills */}
                <div className="absolute bottom-6 end-7 z-20 flex items-center gap-2">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Slide ${idx + 1}: ${slide.title}`}
                      className={cn(
                        "h-2.5 rounded-full transition-all duration-300 cursor-pointer",
                        activeSlide === idx
                          ? "w-7 bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.75)]"
                          : "w-2.5 bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-700 dark:hover:bg-zinc-500"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
