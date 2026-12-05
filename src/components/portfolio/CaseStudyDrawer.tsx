"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  AlertCircle,
  Cpu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProjectMockup } from "@/components/portfolio/ProjectMockup";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { ProjectCaseStudy } from "@/data/projects";

interface CaseStudyDrawerProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const { lang, dir, t } = useLanguage();
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const slideOffset = dir === "rtl" ? "-100%" : "100%";

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[60] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Slide-over Architectural Panel */}
          <motion.aside
            initial={{ x: slideOffset }}
            animate={{ x: 0 }}
            exit={{ x: slideOffset }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-[100dvh] w-full max-w-2xl flex-col border-s border-zinc-950/10 bg-[#FAFAFA]/98 dark:border-white/[0.1] dark:bg-[#0B0B0E]/95 backdrop-blur-xl shadow-2xl"
          >
            {/* Sticky Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-zinc-950/[0.08] bg-white/95 dark:border-white/[0.08] dark:bg-[#09090B]/95 px-5 py-4 backdrop-blur-md sm:px-7">
              <div className="flex items-center gap-2.5 min-w-0">
                <Badge variant="accent">{project.categoryLabel[lang]}</Badge>
                <span className="font-mono text-xs text-zinc-500 dark:text-[#64748B]" dir="ltr">
                  {project.year}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.portfolioPage.closeLabel}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-950/10 bg-zinc-50 text-zinc-600 transition-colors hover:border-zinc-950/25 hover:text-[#09090B] dark:border-white/[0.1] dark:bg-[#141418] dark:text-[#94A3B8] dark:hover:border-white/[0.2] dark:hover:text-[#F8FAFC] cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 space-y-7">
              {/* Header */}
              <div>
                <p className="text-xs font-medium text-[#059669] dark:text-[#10B981]">
                  {project.clientSector[lang]}
                </p>
                <h2
                  id="case-study-title"
                  className="mt-2 text-2xl font-bold leading-snug tracking-tight text-[#09090B] dark:text-[#F8FAFC]"
                >
                  {project.title[lang]}
                </h2>
                <p className="mt-2 text-sm text-zinc-600 dark:text-[#94A3B8]">
                  {project.subtitle[lang]}
                </p>
              </div>

              {/* Studio Showcase Banner Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.09] bg-[#09090B]">
                <Image
                  src={project.image}
                  alt={project.title[lang]}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent" />
              </div>

              {/* Live Interactive Architecture UI Mockup */}
              <ProjectMockup type={project.mockupType} lang={lang} compact />

              {/* Measurable Results Strip */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500 dark:text-[#94A3B8]">
                  {t.portfolioPage.resultsTitle}
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.value}
                      className="flex flex-col items-center justify-center rounded-xl border border-[#059669]/20 bg-[#10B981]/[0.07] dark:border-[#10B981]/20 dark:bg-[#10B981]/[0.05] p-4 text-center"
                    >
                      <span
                        className="inline-block font-mono text-2xl font-bold text-[#059669] dark:text-[#10B981]"
                        dir="ltr"
                      >
                        {metric.value}
                      </span>
                      <span className="mt-1 block text-xs text-zinc-700 dark:text-[#CBD5E1]">
                        {metric.label[lang]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* The Challenge */}
              <div className="rounded-xl border border-zinc-950/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#121216] p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#09090B] dark:text-[#F8FAFC]">
                  <AlertCircle className="h-4 w-4 text-zinc-500 dark:text-[#94A3B8]" strokeWidth={1.5} />
                  <h3>{t.portfolioPage.challengeTitle}</h3>
                </div>
                <p className="mt-3 text-sm leading-[1.8] text-zinc-600 dark:text-[#94A3B8]">
                  {project.challenge[lang]}
                </p>
              </div>

              {/* The Technical Solution */}
              <div className="rounded-xl border border-zinc-950/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#121216] p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#09090B] dark:text-[#F8FAFC]">
                  <Cpu className="h-4 w-4 text-[#059669] dark:text-[#10B981]" strokeWidth={1.5} />
                  <h3>{t.portfolioPage.solutionTitle}</h3>
                </div>
                <p className="mt-3 text-sm leading-[1.8] text-zinc-700 dark:text-[#CBD5E1]">
                  {project.solution[lang]}
                </p>
              </div>

              {/* Key Architectural Decisions */}
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#09090B] dark:text-[#F8FAFC]">
                  <Layers className="h-4 w-4 text-[#059669] dark:text-[#10B981]" strokeWidth={1.5} />
                  <h3>{t.portfolioPage.architectureTitle}</h3>
                </div>
                <ul className="mt-3.5 space-y-2.5">
                  {project.architectureHighlights[lang].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-lg border border-zinc-950/[0.08] bg-white dark:border-white/[0.06] dark:bg-[#111114] px-3.5 py-2.5 text-sm text-zinc-700 dark:text-[#CBD5E1]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#10B981]"
                        strokeWidth={1.5}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Pills */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500 dark:text-[#94A3B8]">
                  {t.portfolioPage.stackTitle}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2" dir="ltr">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-950/10 bg-white px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/[0.1] dark:bg-[#141418] dark:text-[#CBD5E1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-950/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#09090B] px-5 py-4 sm:px-7">
              <Button variant="ghost" size="sm" onClick={onClose}>
                {t.portfolioPage.closeLabel}
              </Button>
              <Button asChild variant="primary" size="md">
                <Link href={`/contact?ref=${project.slug}`}>
                  <span>{t.portfolioPage.discussSimilar}</span>
                  <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </Button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
