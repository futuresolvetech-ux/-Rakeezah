"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Play,
  Volume2,
  Film,
  ArrowLeft,
  ArrowRight,
  Clock,
  FileCheck2,
  Maximize2,
} from "lucide-react";
import { BorderBeamSvg } from "@/components/ui/BorderBeamSvg";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

interface VideoChapter {
  id: string;
  time: number;
  timeLabel: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}

const VIDEO_CHAPTERS: VideoChapter[] = [
  {
    id: "intro",
    time: 0,
    timeLabel: "00:00",
    titleAr: "المقدمة واستكشاف المنصة",
    titleEn: "Intro & Platform Tour",
    descAr: "الهوية الرئيسية وتكامل التقنيات والدفع",
    descEn: "Core overview, cloud & payment stack",
  },
  {
    id: "capabilities",
    time: 34,
    timeLabel: "00:34",
    titleAr: "منصة القدرات التفاعلية",
    titleEn: "Interactive Capability Deck",
    descAr: "استعراض المعمارية التقنية ومؤشرات SLA",
    descEn: "Architecture layers & SLA benchmarks",
  },
  {
    id: "builder",
    time: 54,
    timeLabel: "00:54",
    titleAr: "أداة تصميم مخطط النظام",
    titleEn: "Architecture Scope Builder",
    descAr: "اختيار المكونات وحساب المدة لحظياً",
    descEn: "Live timeline, squad & stack blueprint",
  },
  {
    id: "contact",
    time: 74,
    timeLabel: "01:14",
    titleAr: "طلب الاستشارة والرقم المرجعي",
    titleEn: "Inquiry & Reference Ticket",
    descAr: "تعبئة المخطط تلقائياً وإصدار تذكرة فورية",
    descEn: "Auto-filled brief & instant ticket ID",
  },
  {
    id: "agreements",
    time: 92,
    timeLabel: "01:32",
    titleAr: "فلو إنشاء المواقع والاتفاقيات",
    titleEn: "Build & Agreements Flow",
    descAr: "NDA ← العرض ← العقد ← ملكية 100% ← SLA",
    descEn: "NDA -> Proposal -> Contract -> 100% IP",
  },
];

export function ClientFlowVideoSection() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const activeChapterIdx = (() => {
    let idx = 0;
    for (let i = 0; i < VIDEO_CHAPTERS.length; i++) {
      if (currentTime >= VIDEO_CHAPTERS[i].time) idx = i;
    }
    return idx;
  })();

  const handlePlayStart = () => {
    setHasStarted(true);
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {
        // User can also press native controls if browser blocks
      });
    }
  };

  const handleJumpChapter = (seconds: number) => {
    setHasStarted(true);
    const v = videoRef.current;
    if (v) {
      v.currentTime = seconds;
      v.play().catch(() => {});
    }
  };

  const handleFullscreen = () => {
    const v = videoRef.current;
    if (v?.requestFullscreen) {
      v.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section
      id="client-journey-video"
      className="relative scroll-mt-24 border-b border-zinc-950/[0.08] dark:border-white/[0.07] bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#10B981]/10 px-3.5 py-1 mb-4 dark:border-[#10B981]/30">
              <Film className="h-3.5 w-3.5 text-[#059669] dark:text-[#10B981]" strokeWidth={1.6} />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#047857] dark:text-[#10B981]">
                {isAr ? "جولة مرئية تفاعلية · 01:58" : "INTERACTIVE PRODUCT FILM · 01:58"}
              </span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-4xl">
              {isAr ? (
                <>
                  شاهد رحلة العميل كاملة:{" "}
                  <span className="text-[#059669] dark:text-[#10B981]">
                    من التصفح إلى توقيع الاتفاقيات والإطلاق
                  </span>
                </>
              ) : (
                <>
                  Watch the complete client journey:{" "}
                  <span className="text-[#059669] dark:text-[#10B981]">
                    from scoping to signed contracts & launch
                  </span>
                </>
              )}
            </h2>

            <p className="mt-3.5 text-base leading-relaxed text-zinc-600 dark:text-[#94A3B8]">
              {isAr
                ? "فيديو تعريفي قصير يوضح خطوة بخطوة تجربة العميل داخل المنصة، تصميم مخطط النظام، ومراحل توقيع NDA والعقد والدفعات المرحلية وتسليم الملكية الكاملة."
                : "A crisp 2-minute walkthrough covering the interactive scope configurator, automated technical brief handoff, NDA & milestone agreements, and zero-downtime launch."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild variant="secondary" size="md">
              <Link href="/services#scope-builder">
                <span>{isAr ? "جرّب أداة المخطط بنفسك" : "Try Scope Builder Live"}</span>
                <ArrowIcon className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </Button>
          </div>
        </div>

        {/* Cinema Video Stage Container */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mt-10"
        >
          <div
            data-beam-always="true"
            className="arch-glass-card relative rounded-3xl p-3 sm:p-4"
          >
            <BorderBeamSvg rx={23} />

            {/* Top Cinema Window Chrome */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-2 pt-1">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5" dir="ltr">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-white/[0.14]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-white/[0.14]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                </div>
                <span
                  className="font-mono text-[11px] font-medium text-zinc-500 dark:text-[#94A3B8]"
                  dir="ltr"
                >
                  RAKEEZAH // CLIENT_JOURNEY_AND_AGREEMENTS.MP4
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/25 bg-[#10B981]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#047857] dark:border-[#10B981]/30 dark:text-[#10B981]">
                  <Volume2 className="h-3 w-3" strokeWidth={1.75} />
                  <span>{isAr ? "موسيقى هادئة · HD" : "AMBIENT AUDIO · HD"}</span>
                </span>
                <button
                  type="button"
                  onClick={handleFullscreen}
                  aria-label="Fullscreen"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-950/10 bg-zinc-50 text-zinc-600 transition-colors hover:text-[#09090B] dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* 16:9 Video Frame */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-zinc-950/10 dark:border-white/[0.08] bg-[#09090B]">
              <video
                ref={videoRef}
                src="/videos/rakeezah-client-flow.mp4"
                poster="/images/video-poster.jpg"
                controls={hasStarted}
                playsInline
                preload="metadata"
                onPlay={() => setHasStarted(true)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                className="h-full w-full object-cover"
              />

              {/* Custom Studio Play Overlay (disappears smoothly on play) */}
              {!hasStarted && (
                <button
                  type="button"
                  onClick={handlePlayStart}
                  aria-label={isAr ? "تشغيل فيديو رحلة العميل" : "Play client journey film"}
                  className="group absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#09090B]/45 backdrop-blur-[2px] transition-all duration-300 hover:bg-[#09090B]/30 cursor-pointer"
                >
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#10B981]/60 bg-[#09090B]/85 text-[#10B981] shadow-[0_0_50px_rgba(16,185,129,0.45)] transition-transform duration-300 group-hover:scale-110 sm:h-24 sm:w-24">
                    <span className="absolute inset-0 rounded-full border border-[#10B981]/40 animate-ping opacity-45" />
                    <Play
                      className="h-8 w-8 fill-[#10B981] translate-x-0.5 sm:h-9 sm:w-9"
                      strokeWidth={1.5}
                    />
                  </div>

                  <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-[#09090B]/85 px-5 py-2 text-xs font-semibold text-[#F8FAFC] backdrop-blur-md sm:text-sm">
                    <Volume2 className="h-4 w-4 text-[#10B981]" strokeWidth={1.6} />
                    <span>
                      {isAr
                        ? "اضغط لمشاهدة رحلة العميل والاتفاقيات (01:58)"
                        : "Play Client Journey & Agreements Film (01:58)"}
                    </span>
                  </div>
                </button>
              )}
            </div>

            {/* Interactive Video Chapters Bar (One-Click Timestamp Navigation) */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {VIDEO_CHAPTERS.map((chapter, idx) => {
                const isActive = hasStarted && activeChapterIdx === idx;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleJumpChapter(chapter.time)}
                    className={cn(
                      "group flex flex-col items-start rounded-xl border p-3 text-start transition-all duration-200 cursor-pointer",
                      isActive
                        ? "border-[#10B981]/60 bg-[#10B981]/12 text-[#09090B] dark:text-[#F8FAFC]"
                        : "border-zinc-950/[0.07] bg-zinc-50/85 text-zinc-700 hover:border-[#059669]/35 hover:bg-white dark:border-white/[0.07] dark:bg-[#0B0B0E]/80 dark:text-[#CBD5E1] dark:hover:border-white/[0.18]"
                    )}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold",
                          isActive
                            ? "bg-[#10B981] text-[#052E16]"
                            : "bg-zinc-200/80 text-zinc-600 dark:bg-white/[0.06] dark:text-[#94A3B8]"
                        )}
                        dir="ltr"
                      >
                        <Clock className="h-2.5 w-2.5" strokeWidth={1.75} />
                        {chapter.timeLabel}
                      </span>
                      <FileCheck2
                        className={cn(
                          "h-3.5 w-3.5 transition-colors",
                          isActive
                            ? "text-[#059669] dark:text-[#10B981]"
                            : "text-zinc-400 group-hover:text-[#059669] dark:text-[#64748B] dark:group-hover:text-[#10B981]"
                        )}
                        strokeWidth={1.5}
                      />
                    </div>
                    <div className="mt-2 text-xs font-bold leading-snug text-[#09090B] dark:text-[#F8FAFC]">
                      {isAr ? chapter.titleAr : chapter.titleEn}
                    </div>
                    <div className="mt-0.5 line-clamp-1 text-[11px] text-zinc-500 dark:text-[#94A3B8]">
                      {isAr ? chapter.descAr : chapter.descEn}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
