"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight, Layers, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BorderBeamSvg } from "@/components/ui/BorderBeamSvg";
import { CaseStudyDrawer } from "@/components/portfolio/CaseStudyDrawer";
import { ConversionBanner } from "@/components/home/ConversionBanner";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { projects, type ProjectCaseStudy, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

type FilterValue = "all" | ProjectCategory;

export function PortfolioClient() {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(() => {
    const slug = searchParams.get("case");
    if (!slug) return null;
    return projects.find((p) => p.slug === slug) ?? null;
  });

  const CornerIcon = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="bg-transparent">
      {/* Architectural Header Band (padded for fixed transparent navbar) */}
      <section className="relative overflow-hidden border-b border-zinc-950/[0.08] dark:border-white/[0.07] pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-arch-dots opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981]">
              {t.portfolioPage.eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-5xl">
              {t.portfolioPage.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-[#94A3B8] sm:text-lg">
              {t.portfolioPage.subtitle}
            </p>
          </div>

          {/* Animated Category Filter Pill Tabs */}
          <div className="mt-10 flex flex-wrap items-center gap-2">
            {t.portfolioPage.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer",
                    isActive
                      ? "text-[#052E16] font-semibold"
                      : "text-zinc-600 hover:text-[#09090B] border border-zinc-950/10 bg-white/85 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:border-white/[0.08] dark:bg-[#111114]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolioFilterPill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#10B981]"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="arch-glass-card group flex flex-col justify-between rounded-2xl hover:-translate-y-1.5"
                >
                  <BorderBeamSvg rx={15} />

                  <div>
                    {/* Luxury Studio Project Showcase Visual Header */}
                    <div className="relative m-[2px] mb-0 aspect-[16/10] w-[calc(100%-4px)] overflow-hidden rounded-t-[14px] border-b border-white/[0.07] bg-[#0B0B0E]">
                      <Image
                        src={project.image}
                        alt={project.title[lang]}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/30 to-transparent" />

                      {/* Brand Plaque & Lead Metric */}
                      <div className="absolute inset-x-5 bottom-4 z-10 flex items-end justify-between gap-3">
                        <span
                          className="rounded-lg border border-white/[0.12] bg-[#09090B]/85 px-3.5 py-1.5 font-mono text-xs font-bold tracking-wider text-[#F8FAFC] backdrop-blur-md"
                          dir="ltr"
                        >
                          {project.brandMark}
                        </span>
                        <span
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#10B981]/30 bg-[#09090B]/85 px-3 py-1.5 font-mono text-xs font-bold text-[#10B981] backdrop-blur-md"
                          dir="ltr"
                        >
                          <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.75} />
                          {project.metrics[0].value}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 pb-0">
                      {/* Meta Strip */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="accent">
                            {project.categoryLabel[lang]}
                          </Badge>
                          <span className="text-xs text-zinc-600 dark:text-[#94A3B8]">
                            {project.clientSector[lang]}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-zinc-500 dark:text-[#64748B]" dir="ltr">
                          {project.year}
                        </span>
                      </div>

                      {/* Title & Summary */}
                      <h2 className="mt-4 text-xl font-bold leading-snug text-[#09090B] dark:text-[#F8FAFC] transition-colors group-hover:text-[#059669] dark:group-hover:text-[#10B981]">
                        {project.title[lang]}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-[#94A3B8]">
                        {project.summary[lang]}
                      </p>

                      {/* Challenge & Solution Snippets */}
                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-zinc-950/[0.08] bg-zinc-50/90 dark:border-white/[0.06] dark:bg-[#0B0B0E]/90 p-3.5">
                          <div className="text-[11px] font-semibold text-[#09090B] dark:text-[#F8FAFC]">
                            {t.portfolioPage.challengeTitle}
                          </div>
                          <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-zinc-600 dark:text-[#94A3B8]">
                            {project.challenge[lang]}
                          </p>
                        </div>
                        <div className="rounded-xl border border-zinc-950/[0.08] bg-zinc-50/90 dark:border-white/[0.06] dark:bg-[#0B0B0E]/90 p-3.5">
                          <div className="text-[11px] font-semibold text-[#059669] dark:text-[#10B981]">
                            {t.portfolioPage.solutionTitle}
                          </div>
                          <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-zinc-700 dark:text-[#CBD5E1]">
                            {project.solution[lang]}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-5 space-y-5">
                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1.5" dir="ltr">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-950/10 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/[0.08] dark:bg-[#0B0B0E] dark:text-[#94A3B8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Measurable Results — Clean Centered Stat Cells */}
                    <div className="grid grid-cols-3 gap-2.5 border-t border-zinc-950/[0.08] dark:border-white/[0.07] pt-4">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.value}
                          className="flex flex-col items-center justify-center rounded-xl border border-zinc-950/[0.07] bg-zinc-50/80 px-2.5 py-3 text-center dark:border-white/[0.06] dark:bg-white/[0.025]"
                        >
                          <span
                            className="inline-block font-mono text-base font-bold tracking-tight text-[#059669] dark:text-[#10B981] sm:text-lg"
                            dir="ltr"
                          >
                            {metric.value}
                          </span>
                          <span className="mt-1 block text-[11px] leading-snug text-zinc-600 dark:text-[#94A3B8]">
                            {metric.label[lang]}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Action Row */}
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#64748B]"
                        dir="ltr"
                      >
                        <Layers className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.5} />
                        CASE #{project.id.split("-")[0].toUpperCase()}
                      </span>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => setSelectedProject(project)}
                      >
                        <span>{t.portfolioPage.viewCaseStudy}</span>
                        <CornerIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </Button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="rounded-2xl border border-white/[0.08] bg-[#141418] p-12 text-center text-sm text-[#94A3B8]">
              {t.portfolioPage.emptyState}
            </div>
          )}
        </div>
      </section>

      <ConversionBanner />

      {/* Case Study Slide-Over Drawer */}
      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
