"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Truck,
  CheckCircle2,
  Bot,
  ShieldCheck,
  MapPin,
  CalendarClock,
  Activity,
  Sparkles,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

interface ProjectMockupProps {
  type: "fleet-erp" | "sla-ai" | "spatial-gis" | "smart-booking";
  lang: Locale;
  compact?: boolean;
  className?: string;
}

export function ProjectMockup({
  type,
  lang,
  compact = false,
  className,
}: ProjectMockupProps) {
  const isAr = lang === "ar";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0B0E]",
        compact ? "h-52" : "h-64 sm:h-72",
        className
      )}
    >
      {/* Subtle architectural dot backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-arch-dots opacity-40" />

      {/* Top Window Chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] bg-[#111114]/90 px-3.5 py-2">
        <div className="flex items-center gap-1.5" dir="ltr">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-[#10B981]/80" />
        </div>
        <span className="font-mono text-[10px] tracking-wider text-[#94A3B8]" dir="ltr">
          {type === "fleet-erp" && "asateel.erp // tenant:ruh-fleet-04"}
          {type === "sla-ai" && "munjiz.ai // triage-agent-v3"}
          {type === "spatial-gis" && "madar.gis // postgis-tiles"}
          {type === "smart-booking" && "miad.app // atomic-slots"}
        </span>
        <span className="inline-flex items-center gap-1 rounded bg-[#10B981]/10 px-1.5 py-0.5 font-mono text-[9px] text-[#10B981]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          LIVE
        </span>
      </div>

      {/* Specific Mockup Body */}
      <div className="relative z-10 h-[calc(100%-33px)] p-3.5">
        {type === "fleet-erp" && (
          <div className="flex h-full flex-col justify-between gap-2.5">
            {/* Top KPI row */}
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-white/[0.07] bg-[#141418] p-2">
                <div className="text-[10px] text-[#94A3B8]">
                  {isAr ? "السائقون النشطون" : "Active Couriers"}
                </div>
                <div className="mt-0.5 font-mono text-sm font-semibold text-[#F8FAFC]" dir="ltr">
                  4,512
                </div>
              </div>
              <div className="rounded-lg border border-[#10B981]/25 bg-[#10B981]/[0.06] p-2">
                <div className="text-[10px] text-[#94A3B8]">
                  {isAr ? "فوترة ZATCA" : "ZATCA Cleared"}
                </div>
                <div className="mt-0.5 font-mono text-sm font-semibold text-[#10B981]" dir="ltr">
                  100%
                </div>
              </div>
              <div className="rounded-lg border border-white/[0.07] bg-[#141418] p-2">
                <div className="text-[10px] text-[#94A3B8]">
                  {isAr ? "التسوية" : "Settlement"}
                </div>
                <div className="mt-0.5 font-mono text-sm font-semibold text-[#F8FAFC]" dir="ltr">
                  T+0
                </div>
              </div>
            </div>

            {/* Live Fleet Ledger Rows */}
            <div className="space-y-1.5">
              {[
                {
                  id: "RUH-882",
                  zone: isAr ? "شمال الرياض · الملقا" : "North Riyadh · Malqa",
                  orders: "48/48",
                  status: isAr ? "مُسوّى" : "Settled",
                  ok: true,
                },
                {
                  id: "RUH-419",
                  zone: isAr ? "العليا · التوصيل السريع" : "Olaya · Express Hub",
                  orders: "39/42",
                  status: isAr ? "قيد التوصيل" : "In Transit",
                  ok: true,
                },
                {
                  id: "JED-205",
                  zone: isAr ? "جدة · الكورنيش" : "Jeddah · Corniche",
                  orders: "61/61",
                  status: isAr ? "مُسوّى" : "Settled",
                  ok: true,
                },
              ].map((row) => (
                <div
                  key={row.id}
                  className="flex items-center justify-between rounded-md border border-white/[0.06] bg-[#131317]/90 px-2.5 py-1.5 text-[11px]"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Truck className="h-3.5 w-3.5 shrink-0 text-[#10B981]" strokeWidth={1.5} />
                    <span className="font-mono text-[10px] text-[#F8FAFC]" dir="ltr">
                      {row.id}
                    </span>
                    <span className="truncate text-[#94A3B8]">{row.zone}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[10px] text-[#94A3B8]" dir="ltr">
                      {row.orders}
                    </span>
                    <span className="rounded bg-[#10B981]/12 px-1.5 py-0.5 text-[10px] text-[#10B981]">
                      {row.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === "sla-ai" && (
          <div className="flex h-full flex-col justify-between gap-2.5">
            {/* Incoming Ticket & AI Triage Pipeline */}
            <div className="rounded-lg border border-white/[0.08] bg-[#141418] p-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#F8FAFC]">
                  <Bot className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.5} />
                  <span>{isAr ? "تذكرة #TK-9410 · تصنيف تلقائي" : "Ticket #TK-9410 · Auto-Triage"}</span>
                </div>
                <span className="font-mono text-[10px] text-[#10B981]" dir="ltr">
                  CONF 96.4%
                </span>
              </div>
              <p className="mt-1.5 truncate text-[11px] text-[#94A3B8]">
                {isAr
                  ? "طلب ربط صلاحيات بوابة الموردين — أولوية عالية (قسم الأنظمة)"
                  : "Vendor portal SSO provisioning timeout — Priority P1 (Identity Ops)"}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded border border-[#10B981]/30 bg-[#10B981]/10 px-1.5 py-0.5 font-mono text-[10px] text-[#10B981]">
                  <Sparkles className="h-2.5 w-2.5" strokeWidth={1.5} />
                  RAG Policy #14
                </span>
                <span className="rounded border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-[#94A3B8]">
                  SLA: 01h 42m
                </span>
                <span className="rounded border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-[#94A3B8]">
                  AR/EN
                </span>
              </div>
            </div>

            {/* SLA Compliance Bar Chart */}
            <div className="rounded-lg border border-white/[0.07] bg-[#121215] p-2.5">
              <div className="mb-2 flex items-center justify-between text-[10px]">
                <span className="flex items-center gap-1.5 text-[#94A3B8]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.5} />
                  {isAr ? "مؤشر الالتزام بـ SLA (آخر 7 أيام)" : "7-Day SLA Compliance Index"}
                </span>
                <span className="font-mono font-semibold text-[#F8FAFC]" dir="ltr">
                  99.95%
                </span>
              </div>
              <div className="grid grid-cols-7 items-end gap-1.5 h-12" dir="ltr">
                {[78, 86, 92, 95, 98, 97, 100].map((val, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05, duration: 0.4 }}
                    style={{ height: `${val}%`, transformOrigin: "bottom" }}
                    className={cn(
                      "rounded-sm",
                      idx === 6
                        ? "bg-[#10B981]"
                        : "bg-white/[0.12] hover:bg-white/[0.2]"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {type === "spatial-gis" && (
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-white/[0.07] bg-[#0E0E12] p-3">
            {/* Vector Map Grid SVG */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full opacity-65"
              viewBox="0 0 360 190"
              fill="none"
            >
              {/* Road Network */}
              <path
                d="M0 45 L140 60 L250 30 L360 55"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="1.2"
              />
              <path
                d="M20 140 L150 110 L265 135 L360 115"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="1.2"
              />
              <path
                d="M95 0 L120 95 L105 190"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="1.2"
              />
              <path
                d="M230 0 L215 100 L245 190"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="1.2"
              />

              {/* Highlighted Geofence Polygon */}
              <polygon
                points="125,52 220,42 232,118 140,126"
                fill="rgba(16, 185, 129, 0.1)"
                stroke="#10B981"
                strokeWidth="1.25"
                strokeDasharray="4 3"
              />

              {/* Spatial Nodes */}
              <circle cx="176" cy="84" r="14" fill="rgba(16, 185, 129, 0.14)" />
              <circle cx="176" cy="84" r="4" fill="#10B981" />
              <circle cx="145" cy="108" r="3" fill="#F8FAFC" />
              <circle cx="208" cy="64" r="3" fill="#F8FAFC" />
            </svg>

            {/* Top Spatial Query Pill */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#111114]/90 px-2 py-1 font-mono text-[10px] text-[#F8FAFC] backdrop-blur">
                <MapPin className="h-3 w-3 text-[#10B981]" strokeWidth={1.5} />
                <span dir="ltr">ST_Within(geom, ruh_zone)</span>
              </div>
              <span className="rounded-md border border-[#10B981]/30 bg-[#10B981]/10 px-2 py-0.5 font-mono text-[10px] text-[#10B981]" dir="ltr">
                18ms
              </span>
            </div>

            {/* Bottom Parcel Card */}
            <div className="relative z-10 flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#111114]/92 px-3 py-2 backdrop-blur">
              <div>
                <div className="text-[11px] font-medium text-[#F8FAFC]">
                  {isAr ? "نطاق شمال الرياض · قطاع C4" : "North Riyadh Zone · Sector C4"}
                </div>
                <div className="font-mono text-[10px] text-[#94A3B8]" dir="ltr">
                  24.8112° N, 46.6218° E · 428 Parcels
                </div>
              </div>
              <div className="text-end">
                <div className="font-mono text-xs font-semibold text-[#10B981]" dir="ltr">
                  9.4/10
                </div>
                <div className="text-[9px] text-[#94A3B8]">
                  {isAr ? "مؤشر الملاءمة" : "Site Score"}
                </div>
              </div>
            </div>
          </div>
        )}

        {type === "smart-booking" && (
          <div className="flex h-full flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#141418] px-3 py-2">
              <div className="flex items-center gap-2">
                <CalendarClock className="h-4 w-4 text-[#10B981]" strokeWidth={1.5} />
                <div>
                  <div className="text-[11px] font-medium text-[#F8FAFC]">
                    {isAr ? "فرع حطين · الملاعب الداخلية" : "Hittin Branch · Indoor Courts"}
                  </div>
                  <div className="font-mono text-[10px] text-[#94A3B8]" dir="ltr">
                    REDIS LOCK · 0 CONFLICTS
                  </div>
                </div>
              </div>
              <span className="rounded bg-[#10B981]/12 px-2 py-0.5 font-mono text-[10px] text-[#10B981]">
                94% OCC
              </span>
            </div>

            {/* Time Slots Matrix */}
            <div className="grid grid-cols-3 gap-1.5" dir="ltr">
              {[
                { time: "18:00", state: "booked", price: "240 SAR" },
                { time: "19:30", state: "active", price: "290 SAR" },
                { time: "21:00", state: "available", price: "290 SAR" },
                { time: "22:30", state: "booked", price: "240 SAR" },
                { time: "23:30", state: "available", price: "190 SAR" },
                { time: "00:30", state: "available", price: "190 SAR" },
              ].map((slot) => (
                <div
                  key={slot.time}
                  className={cn(
                    "rounded-md border px-2 py-1.5 text-center transition-colors",
                    slot.state === "active"
                      ? "border-[#10B981] bg-[#10B981]/12 text-[#F8FAFC]"
                      : slot.state === "booked"
                      ? "border-white/[0.05] bg-white/[0.02] text-[#64748B]"
                      : "border-white/[0.08] bg-[#141418] text-[#CBD5E1]"
                  )}
                >
                  <div className="font-mono text-[11px] font-medium">{slot.time}</div>
                  <div className="font-mono text-[9px] opacity-80">{slot.price}</div>
                </div>
              ))}
            </div>

            {/* Instant Payment Bar */}
            <div className="flex items-center justify-between rounded-md border border-white/[0.07] bg-[#131317] px-2.5 py-1.5 text-[10px]">
              <span className="flex items-center gap-1.5 text-[#94A3B8]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.5} />
                {isAr ? "تأكيد فوري عبر مدى / Apple Pay" : "Instant Checkout · Mada & Apple Pay"}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[#10B981]" dir="ltr">
                <Activity className="h-3 w-3" strokeWidth={1.5} />
                0.9s
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
