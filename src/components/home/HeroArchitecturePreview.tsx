"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  Database,
  Globe,
  ShieldCheck,
  Terminal,
  Server,
  Layers,
  Map,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

type ModeId = "erp" | "ai" | "gis";

interface ModeSpec {
  latency: string;
  uptime: string;
  region: string;
  throughput: string;
  nodes: {
    id: string;
    titleAr: string;
    titleEn: string;
    sub: string;
    icon: "gateway" | "compute" | "db";
  }[];
  logs: { time: string; tag: string; msgAr: string; msgEn: string }[];
}

const modeSpecs: Record<ModeId, ModeSpec> = {
  erp: {
    latency: "14ms",
    uptime: "99.98%",
    region: "me-central-1",
    throughput: "4,820 req/s",
    nodes: [
      {
        id: "n1",
        titleAr: "بوابة API & RBAC",
        titleEn: "Edge API & RBAC",
        sub: "TLS 1.3 · JWT",
        icon: "gateway",
      },
      {
        id: "n2",
        titleAr: "محرك ERP & ZATCA",
        titleEn: "ERP Core & ZATCA",
        sub: "Go · Workers x12",
        icon: "compute",
      },
      {
        id: "n3",
        titleAr: "عزل Multi-Tenant",
        titleEn: "Multi-Tenant PG",
        sub: "RLS · Sync Replica",
        icon: "db",
      },
    ],
    logs: [
      {
        time: "14:22:09.104",
        tag: "ZATCA",
        msgAr: "توقيع ومصادقة الفاتورة #INV-88412 بنجاح (12ms)",
        msgEn: "Invoice #INV-88412 signed & cleared via ZATCA Phase 2 (12ms)",
      },
      {
        time: "14:22:09.418",
        tag: "LEDGER",
        msgAr: "تسوية 420 عملية توصيل — عزل المستأجر tenant_ruh_09",
        msgEn: "Reconciled 420 courier payouts inside isolated tenant_ruh_09",
      },
      {
        time: "14:22:10.002",
        tag: "HEALTH",
        msgAr: "توازن الأحمال التلقائي مستقر · 0 أخطاء حرجة",
        msgEn: "Auto-scaling cluster nominal · 0 error budget burn",
      },
    ],
  },
  ai: {
    latency: "210ms",
    uptime: "99.95%",
    region: "vpc-ruh-private",
    throughput: "1,140 tok/s",
    nodes: [
      {
        id: "n1",
        titleAr: "استقبال القنوات",
        titleEn: "Omnichannel Ingest",
        sub: "WhatsApp · Portal",
        icon: "gateway",
      },
      {
        id: "n2",
        titleAr: "وكيل RAG العربي",
        titleEn: "Arabic RAG Agent",
        sub: "Policy Guardrails",
        icon: "compute",
      },
      {
        id: "n3",
        titleAr: "فهرس المتجهات",
        titleEn: "pgvector Store",
        sub: "HNSW · Encrypted",
        icon: "db",
      },
    ],
    logs: [
      {
        time: "14:24:11.088",
        tag: "TRIAGE",
        msgAr: "تصنيف تذكرة #TK-9410 ← البنية التحتية (ثقة 96.4%)",
        msgEn: "Classified #TK-9410 -> Infrastructure Ops (96.4% conf)",
      },
      {
        time: "14:24:11.305",
        tag: "RAG",
        msgAr: "استرجاع 4 مقاطع سياسة معتمدة من قاعدة المعرفة الداخلية",
        msgEn: "Retrieved 4 verified policy chunks from private knowledge VPC",
      },
      {
        time: "14:24:11.519",
        tag: "SLA",
        msgAr: "تحديث عداد SLA الاستباقي · هامش الأمان 03h 40m",
        msgEn: "Proactive SLA monitor updated · 03h 40m safety margin",
      },
    ],
  },
  gis: {
    latency: "18ms",
    uptime: "99.99%",
    region: "me-central-1",
    throughput: "18.4K tiles/m",
    nodes: [
      {
        id: "n1",
        titleAr: "خادم شرائح المتجهات",
        titleEn: "Vector Tile Edge",
        sub: "MVT · 60fps",
        icon: "gateway",
      },
      {
        id: "n2",
        titleAr: "محرك الأسوار المكانية",
        titleEn: "Geofence Engine",
        sub: "Go · Real-time",
        icon: "compute",
      },
      {
        id: "n3",
        titleAr: "قاعدة PostGIS",
        titleEn: "PostGIS Cluster",
        sub: "1.2M Parcels · GiST",
        icon: "db",
      },
    ],
    logs: [
      {
        time: "14:26:03.012",
        tag: "POSTGIS",
        msgAr: "استعلام ST_Within لنطاق شمال الرياض اكتمل في 16ms",
        msgEn: "ST_Within spatial polygon query on North Riyadh resolved in 16ms",
      },
      {
        time: "14:26:03.240",
        tag: "SYNC",
        msgAr: "مزامنة 24 نقطة مسح ميداني من تطبيق الجوال (Offline Delta)",
        msgEn: "Merged 24 offline field survey deltas from mobile inspection app",
      },
      {
        time: "14:26:03.781",
        tag: "SCORE",
        msgAr: "تحديث خريطة ملاءمة المواقع التجارية · 428 قطعة",
        msgEn: "Recomputed commercial site suitability matrix · 428 parcels",
      },
    ],
  },
};

export function HeroArchitecturePreview() {
  const { lang, t } = useLanguage();
  const [activeMode, setActiveMode] = useState<ModeId>("erp");
  const spec = modeSpecs[activeMode];
  const isAr = lang === "ar";

  const renderNodeIcon = (icon: "gateway" | "compute" | "db") => {
    if (icon === "gateway") {
      return activeMode === "gis" ? (
        <Map className="h-4 w-4 text-[#10B981]" strokeWidth={1.5} />
      ) : (
        <Globe className="h-4 w-4 text-[#10B981]" strokeWidth={1.5} />
      );
    }
    if (icon === "compute") {
      return activeMode === "ai" ? (
        <Cpu className="h-4 w-4 text-[#10B981]" strokeWidth={1.5} />
      ) : (
        <Server className="h-4 w-4 text-[#10B981]" strokeWidth={1.5} />
      );
    }
    return <Database className="h-4 w-4 text-[#10B981]" strokeWidth={1.5} />;
  };

  return (
    <div className="relative rounded-2xl border border-white/[0.09] bg-[#111114]/95 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)] overflow-hidden">
      {/* Subtle Top Emerald Architectural Hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#10B981]/50 to-transparent" />

      {/* Top Control Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0C0C0F] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" dir="ltr">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
          </div>
          <span className="font-mono text-[11px] tracking-wider text-[#94A3B8]" dir="ltr">
            {t.hero.preview.clusterLabel}
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/25 bg-[#10B981]/10 px-2.5 py-0.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          </span>
          <span className="font-mono text-[10px] font-medium text-[#10B981]">
            {t.hero.preview.liveTag}
          </span>
        </div>
      </div>

      {/* Interactive Architecture Layer Tabs */}
      <div className="flex items-center gap-1 border-b border-white/[0.07] bg-[#0F0F12] px-4 py-2 sm:px-5 overflow-x-auto">
        {t.hero.preview.tabs.map((tab) => {
          const active = activeMode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveMode(tab.id)}
              className={cn(
                "relative flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer",
                active
                  ? "text-[#F8FAFC]"
                  : "text-[#94A3B8] hover:text-[#F8FAFC]"
              )}
            >
              {active && (
                <motion.span
                  layoutId="heroPreviewTab"
                  transition={{ type: "spring", stiffness: 450, damping: 34 }}
                  className="absolute inset-0 rounded-md border border-white/[0.1] bg-[#18181B]"
                />
              )}
              <Layers className="relative z-10 h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.5} />
              <span className="relative z-10">{tab.label}</span>
              <span className="relative z-10 hidden sm:inline font-mono text-[10px] text-[#64748B]" dir="ltr">
                {tab.code}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Architecture Body */}
      <div className="p-4 sm:p-5 space-y-4">
        {/* Topology Diagram */}
        <div className="relative rounded-xl border border-white/[0.07] bg-[#09090B] p-4 overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-arch-dots opacity-45" />

          {/* Connecting Animated Architectural Beam (Desktop) */}
          <div className="pointer-events-none hidden sm:block absolute inset-x-12 top-1/2 -translate-y-1/2 h-px bg-white/[0.08]">
            <motion.div
              key={activeMode}
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: "200%", opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
              className="h-px w-1/3 bg-gradient-to-r from-transparent via-[#10B981] to-transparent"
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMode}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {spec.nodes.map((node, index) => (
                <div
                  key={node.id}
                  className="rounded-lg border border-white/[0.09] bg-[#141418]/95 p-3 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#10B981]/20 bg-[#10B981]/10">
                      {renderNodeIcon(node.icon)}
                    </div>
                    <span className="font-mono text-[10px] text-[#64748B]" dir="ltr">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="mt-2.5 text-xs font-semibold text-[#F8FAFC]">
                    {isAr ? node.titleAr : node.titleEn}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-[#94A3B8]" dir="ltr">
                    {node.sub}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Live Telemetry Metrics Grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            { label: t.hero.preview.latencyLabel, value: spec.latency, accent: true },
            { label: t.hero.preview.uptimeLabel, value: spec.uptime, accent: true },
            { label: t.hero.preview.regionLabel, value: spec.region, accent: false },
            { label: t.hero.preview.throughputLabel, value: spec.throughput, accent: false },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-white/[0.07] bg-[#16161A] px-3 py-2.5"
            >
              <div className="text-[11px] text-[#94A3B8]">{item.label}</div>
              <div
                className={cn(
                  "mt-1 font-mono text-sm font-semibold",
                  item.accent ? "text-[#10B981]" : "text-[#F8FAFC]"
                )}
                dir="ltr"
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Architectural Event Stream Terminal */}
        <div className="rounded-xl border border-white/[0.08] bg-[#09090B] overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#111114] px-3.5 py-2">
            <div className="flex items-center gap-2 text-[11px] text-[#94A3B8]">
              <Terminal className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.5} />
              <span>{t.hero.preview.consoleTitle}</span>
            </div>
            <div className="flex items-center gap-1 font-mono text-[10px] text-[#64748B]" dir="ltr">
              <ShieldCheck className="h-3 w-3 text-[#10B981]" strokeWidth={1.5} />
              <span>AUDIT: ON</span>
            </div>
          </div>
          <div className="divide-y divide-white/[0.04] p-3 font-mono text-[11px]">
            {spec.logs.map((log, i) => (
              <div
                key={`${activeMode}-${i}`}
                className="flex flex-col gap-1 py-1.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-2.5"
              >
                <div className="flex items-center gap-2 shrink-0" dir="ltr">
                  <span className="text-[10px] text-[#64748B]">{log.time}</span>
                  <span className="rounded bg-[#10B981]/12 px-1.5 py-0.5 text-[9px] font-semibold text-[#10B981]">
                    {log.tag}
                  </span>
                </div>
                <span className="font-sans text-[11.5px] text-[#CBD5E1] truncate">
                  {isAr ? log.msgAr : log.msgEn}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
