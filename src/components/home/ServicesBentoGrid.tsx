"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Smartphone,
  Building2,
  Bot,
  MapPin,
  Check,
  TrendingUp,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BorderBeamSvg } from "@/components/ui/BorderBeamSvg";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

const serviceVisuals: Record<
  "apps" | "erp" | "ai" | "gis",
  {
    image: string;
    tag: string;
    metric: string;
  }
> = {
  apps: {
    image: "/images/services/service-apps.jpg",
    tag: "WEB · IOS · ANDROID",
    metric: "99 Web Vitals",
  },
  erp: {
    image: "/images/hero/hero-erp.jpg",
    tag: "MULTI-TENANT · ZATCA P2",
    metric: "99.98% Uptime",
  },
  ai: {
    image: "/images/hero/hero-ai.jpg",
    tag: "PRIVATE RAG · VPC",
    metric: "14ms Context",
  },
  gis: {
    image: "/images/hero/hero-gis.jpg",
    tag: "POSTGIS · RIYADH GRID",
    metric: "18ms p95",
  },
};

export function ServicesBentoGrid() {
  const { lang, t } = useLanguage();
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  const iconMap = {
    apps: Smartphone,
    erp: Building2,
    ai: Bot,
    gis: MapPin,
  };

  const spanMap = {
    apps: "lg:col-span-7",
    erp: "lg:col-span-5",
    ai: "lg:col-span-5",
    gis: "lg:col-span-7",
  };

  return (
    <section id="services" className="bg-transparent py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981]">
              {t.services.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-4xl">
              {t.services.title}
            </h2>
            <p className="mt-4 text-base text-zinc-600 dark:text-[#94A3B8]">
              {t.services.subtitle}
            </p>
          </div>

          <Button asChild variant="secondary" size="md">
            <Link href="/services">
              <span>
                {lang === "ar" ? "استكشف جميع الخدمات" : "Explore All Services"}
              </span>
              <ArrowIcon className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </Button>
        </div>

        {/* Asymmetric 4-Card Architectural Bento Grid with High-Res Studio Visuals */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {t.services.items.map((service, idx) => {
            const Icon = iconMap[service.id];
            const visual = serviceVisuals[service.id];

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={cn(
                  "arch-glass-card group relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 hover:-translate-y-1",
                  spanMap[service.id]
                )}
              >
                <BorderBeamSvg rx={15} />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-950/10 bg-zinc-50 text-[#059669] dark:border-white/[0.1] dark:bg-[#0B0B0E] dark:text-[#10B981] transition-colors group-hover:border-[#10B981]/35">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <span
                      className="font-mono text-[11px] tracking-wider text-zinc-500 dark:text-[#64748B]"
                      dir="ltr"
                    >
                      {service.code}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#09090B] dark:text-[#F8FAFC]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-[#94A3B8]">
                    {service.description}
                  </p>

                  {/* Capability Pills */}
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-md border border-zinc-950/10 bg-zinc-50 px-2.5 py-1 text-xs text-zinc-700 dark:border-white/[0.07] dark:bg-[#0F0F12] dark:text-[#CBD5E1]"
                      >
                        <Check
                          className="h-3 w-3 shrink-0 text-[#059669] dark:text-[#10B981]"
                          strokeWidth={1.75}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* High-Resolution Studio Showcase Frame */}
                <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-950/10 dark:border-white/[0.08] bg-[#0B0B0E]">
                  <Image
                    src={visual.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/75 via-[#09090B]/10 to-transparent" />

                  {/* Bottom Crisp Telemetry Overlay */}
                  <div className="absolute inset-x-3.5 bottom-3 z-10 flex items-center justify-between gap-2">
                    <span
                      className="rounded-md border border-white/[0.12] bg-[#09090B]/80 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[#F8FAFC] backdrop-blur-md"
                      dir="ltr"
                    >
                      {visual.tag}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 rounded-md border border-[#10B981]/30 bg-[#09090B]/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#10B981] backdrop-blur-md"
                      dir="ltr"
                    >
                      <TrendingUp className="h-3 w-3" strokeWidth={1.75} />
                      {visual.metric}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
