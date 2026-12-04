"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function ConversionBanner() {
  const { lang, t } = useLanguage();
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="bg-transparent pb-24 pt-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="arch-glass-card relative overflow-hidden rounded-3xl px-6 py-14 sm:px-12 sm:py-16 lg:px-16"
        >
          {/* Architectural Dot Grid + Corner Frame Accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-arch-dots opacity-45 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_30%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#10B981]/50 to-transparent"
          />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#10B981]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#047857] dark:border-[#10B981]/25 dark:text-[#10B981]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              {t.ctaBanner.eyebrow}
            </span>

            <h2 className="mt-5 text-2xl font-bold leading-tight tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-4xl">
              {t.ctaBanner.title}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-[#94A3B8]">
              {t.ctaBanner.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Button asChild size="lg" variant="primary">
                <Link href="/contact">
                  <span>{t.ctaBanner.primaryCta}</span>
                  <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </Button>

              <Button asChild size="lg" variant="secondary">
                <a
                  href="https://wa.me/966501234567"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="h-4 w-4 text-[#059669] dark:text-[#10B981]" strokeWidth={1.5} />
                  <span>{t.ctaBanner.whatsappCta}</span>
                </a>
              </Button>
            </div>

            <p className="mt-7 font-mono text-[11px] text-zinc-500 dark:text-[#64748B]">
              {t.ctaBanner.slaNote}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
