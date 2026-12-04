"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface TechItem {
  name: string;
  role: string;
  badge: string;
}

const technologies: TechItem[] = [
  { name: "Next.js", role: "App Router · Edge", badge: "FRONTEND" },
  { name: "Node.js", role: "TypeScript APIs", badge: "RUNTIME" },
  { name: "Go", role: "High-Concurrency", badge: "SYSTEMS" },
  { name: "PostgreSQL", role: "Multi-Tenant RLS", badge: "DATABASE" },
  { name: "PostGIS", role: "Spatial Vector GIS", badge: "GEOSPATIAL" },
  { name: "AWS", role: "me-central-1 Cloud", badge: "INFRA" },
  { name: "Docker", role: "Containers · CI/CD", badge: "DEVOPS" },
  { name: "AI / LLMs", role: "Private RAG · Agents", badge: "AI CORE" },
];

function TechGlyph({ name }: { name: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="text-zinc-500 transition-colors group-hover:text-[#09090B] dark:text-[#94A3B8] dark:group-hover:text-[#F8FAFC]"
    >
      {name === "Next.js" && (
        <>
          <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.4" />
          <path d="M7.5 13.5V6.5L13.5 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12.5 6.5V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
      {name === "Node.js" && (
        <path
          d="M10 2.2L16.8 6.1V13.9L10 17.8L3.2 13.9V6.1L10 2.2Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      )}
      {name === "Go" && (
        <>
          <path d="M3 7.5H7.5M2 10.5H6.5M4 13.5H7.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="13" cy="10.5" r="4.2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M13 10.5H16.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
      {name === "PostgreSQL" && (
        <>
          <ellipse cx="10" cy="5.5" rx="6" ry="2.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M4 5.5V14.5C4 15.88 6.69 17 10 17C13.31 17 16 15.88 16 14.5V5.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M4 10C4 11.38 6.69 12.5 10 12.5C13.31 12.5 16 11.38 16 10" stroke="currentColor" strokeWidth="1.4" />
        </>
      )}
      {name === "PostGIS" && (
        <>
          <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M2.5 10H17.5M10 2.5C12.2 4.8 12.2 15.2 10 17.5M10 2.5C7.8 4.8 7.8 15.2 10 17.5" stroke="currentColor" strokeWidth="1.3" />
        </>
      )}
      {name === "AWS" && (
        <>
          <path d="M5.5 13.5H14.8C16.5 13.5 17.8 12.2 17.8 10.5C17.8 9 16.7 7.8 15.2 7.6C14.7 5.2 12.6 3.5 10 3.5C7.1 3.5 4.8 5.8 4.8 8.7C3.3 9 2.2 10.2 2.2 11.7C2.2 12.7 3.4 13.5 5.5 13.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M5.5 16.5C8.5 17.6 11.8 17.6 14.8 16.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
      {name === "Docker" && (
        <>
          <rect x="4" y="8" width="3" height="3" stroke="currentColor" strokeWidth="1.3" />
          <rect x="8.5" y="8" width="3" height="3" stroke="currentColor" strokeWidth="1.3" />
          <rect x="13" y="8" width="3" height="3" stroke="currentColor" strokeWidth="1.3" />
          <rect x="8.5" y="4" width="3" height="3" stroke="currentColor" strokeWidth="1.3" />
          <path d="M2.5 13H17.5C17 15.6 14.5 17 10 17C5.5 17 3 15.6 2.5 13Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </>
      )}
      {name === "AI / LLMs" && (
        <>
          <rect x="5" y="5" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M8 2.5V5M12 2.5V5M8 15V17.5M12 15V17.5M2.5 8H5M2.5 12H5M15 8H17.5M15 12H17.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function TechStackStrip() {
  const { t } = useLanguage();
  const doubled = [...technologies, ...technologies];

  return (
    <section className="border-b border-zinc-950/[0.08] bg-white/65 dark:border-white/[0.07] dark:bg-[#09090B]/65 backdrop-blur-sm py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981]">
              {t.techStack.eyebrow}
            </p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-[#94A3B8]">
              {t.techStack.subtitle}
            </p>
          </div>
          <span className="font-mono text-[11px] text-zinc-500 dark:text-[#64748B]" dir="ltr">
            PRODUCTION VERIFIED · 08 CORE TECHNOLOGIES
          </span>
        </div>
      </div>

      {/* Monochrome Marquee with Edge Fades */}
      <div className="relative overflow-hidden" dir="ltr">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FAFAFA] dark:from-[#09090B] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FAFAFA] dark:from-[#09090B] to-transparent sm:w-28" />

        <div className="animate-marquee gap-3.5 px-4">
          {doubled.map((tech, idx) => (
            <div
              key={`${tech.name}-${idx}`}
              className="group flex items-center gap-3.5 rounded-xl border border-zinc-950/10 bg-white/90 px-4 py-3 backdrop-blur-md transition-colors hover:border-[#059669]/35 hover:bg-white dark:border-white/[0.08] dark:bg-[#111114]/80 dark:hover:border-[#10B981]/30 dark:hover:bg-[#16161B]/90"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-950/10 bg-zinc-50 dark:border-white/[0.07] dark:bg-[#09090B]">
                <TechGlyph name={tech.name} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-semibold text-[#09090B] dark:text-[#F8FAFC]">
                    {tech.name}
                  </span>
                  <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[9px] text-zinc-600 dark:bg-white/[0.04] dark:text-[#64748B]">
                    {tech.badge}
                  </span>
                </div>
                <div className="font-mono text-[11px] text-zinc-500 dark:text-[#94A3B8]">
                  {tech.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
