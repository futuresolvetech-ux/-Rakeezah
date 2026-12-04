"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BorderBeamSvg } from "@/components/ui/BorderBeamSvg";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { projects } from "@/data/projects";

export function FeaturedPortfolioSection() {
  const { lang, t } = useLanguage();
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;
  const CornerIcon = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  return (
    <section className="bg-transparent py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981]">
              {t.featuredPortfolio.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-4xl">
              {t.featuredPortfolio.title}
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-[#94A3B8]">
              {t.featuredPortfolio.subtitle}
            </p>
          </div>

          <Button asChild variant="secondary" size="md">
            <Link href="/portfolio">
              <span>{t.featuredPortfolio.viewAll}</span>
              <ArrowIcon className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </Button>
        </div>

        {/* 3 Flagship Case Study Cards (FutureSolve Studio Image Header + Border Beam) */}
        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {featured.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="arch-glass-card group flex flex-col justify-between rounded-2xl hover:-translate-y-1.5"
            >
              <BorderBeamSvg rx={15} />

              <div>
                {/* Studio Brand Showcase Image Header */}
                <div className="relative m-[2px] mb-0 h-56 overflow-hidden rounded-t-[14px] border-b border-white/[0.07] bg-[#0B0B0E]">
                  <Image
                    src={project.image}
                    alt={project.title[lang]}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/35 to-transparent" />

                  {/* Floating Brand Badge & Top Impact Pill */}
                  <div className="absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-2">
                    <span
                      className="rounded-lg border border-white/[0.12] bg-[#09090B]/85 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[#F8FAFC] backdrop-blur-md"
                      dir="ltr"
                    >
                      {project.brandMark}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 rounded-lg border border-[#10B981]/30 bg-[#09090B]/85 px-2.5 py-1 font-mono text-[11px] font-bold text-[#10B981] backdrop-blur-md"
                      dir="ltr"
                    >
                      <TrendingUp className="h-3 w-3" strokeWidth={1.75} />
                      {project.metrics[0].value}
                    </span>
                  </div>
                </div>

                <div className="p-6 pb-0">
                  {/* Category & Year */}
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="accent">{project.categoryLabel[lang]}</Badge>
                    <span className="font-mono text-xs text-zinc-500 dark:text-[#64748B]" dir="ltr">
                      {project.year}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="mt-3.5 text-lg font-semibold leading-snug text-[#09090B] dark:text-[#F8FAFC] transition-colors group-hover:text-[#059669] dark:group-hover:text-[#10B981]">
                    {project.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-[#94A3B8]">
                    {project.summary[lang]}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-5 space-y-5">
                {/* Key Quantified Results — Clean Centered Stat Cells (RTL & LTR aligned) */}
                <div className="grid grid-cols-3 gap-2.5 border-t border-zinc-950/[0.08] dark:border-white/[0.07] pt-4">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.value}
                      className="flex flex-col items-center justify-center rounded-xl border border-zinc-950/[0.07] bg-zinc-50/80 px-2 py-2.5 text-center dark:border-white/[0.06] dark:bg-white/[0.025]"
                    >
                      <span
                        className="inline-block font-mono text-sm font-bold tracking-tight text-[#059669] dark:text-[#10B981]"
                        dir="ltr"
                      >
                        {metric.value}
                      </span>
                      <span className="mt-1 block text-[10.5px] leading-snug text-zinc-600 dark:text-[#94A3B8]">
                        {metric.label[lang]}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/portfolio?case=${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#09090B] dark:text-[#F8FAFC] transition-colors hover:text-[#059669] dark:hover:text-[#10B981]"
                >
                  <span>{t.featuredPortfolio.inspectCase}</span>
                  <CornerIcon
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
