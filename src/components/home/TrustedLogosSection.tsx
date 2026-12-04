"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface EcosystemLogo {
  id: string;
  name: string;
  render: () => React.ReactNode;
}

const ECOSYSTEM_LOGOS: EcosystemLogo[] = [
  /* Row 1 — Core Engineering, Cloud & AI */
  {
    id: "nextjs",
    name: "Next.js",
    render: () => (
      <div className="inline-flex items-center gap-2">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M8.5 16V8L16.5 18.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 8V13"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-latin text-[17px] font-bold tracking-tight">
          Next.js
        </span>
      </div>
    ),
  },
  {
    id: "aws",
    name: "AWS",
    render: () => (
      <div className="inline-flex flex-col items-center leading-none">
        <span className="font-latin text-[19px] font-extrabold tracking-tight lowercase">
          aws
        </span>
        <svg width="34" height="8" viewBox="0 0 38 9" fill="none" aria-hidden="true" className="-mt-0.5">
          <path
            d="M3 2.5C11.5 7.5 24.5 7.5 34 2.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M31.5 1.8L35 2.4L33.3 5.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    render: () => (
      <div className="inline-flex items-center gap-2">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M4.5 6V18C4.5 19.66 7.86 21 12 21C16.14 21 19.5 19.66 19.5 18V6"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M4.5 12C4.5 13.66 7.86 15 12 15C16.14 15 19.5 13.66 19.5 12"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
        <span className="font-latin text-[16px] font-semibold tracking-tight">
          PostgreSQL
        </span>
      </div>
    ),
  },
  {
    id: "docker",
    name: "Docker",
    render: () => (
      <div className="inline-flex items-center gap-2">
        <svg width="22" height="18" viewBox="0 0 24 20" fill="none" aria-hidden="true">
          <rect x="4" y="7" width="3.2" height="3" rx="0.5" fill="currentColor" />
          <rect x="8.2" y="7" width="3.2" height="3" rx="0.5" fill="currentColor" />
          <rect x="12.4" y="7" width="3.2" height="3" rx="0.5" fill="currentColor" />
          <rect x="8.2" y="3" width="3.2" height="3" rx="0.5" fill="currentColor" />
          <rect x="12.4" y="3" width="3.2" height="3" rx="0.5" fill="currentColor" />
          <path
            d="M2 11.5H19.5C20.8 11.5 21.8 10.7 22.3 9.7C21.3 9.2 20 9.4 19.2 10C18.5 14.8 15.2 17.5 10 17.5C5.2 17.5 2.4 15.1 2 11.5Z"
            fill="currentColor"
          />
        </svg>
        <span className="font-latin text-[17px] font-bold tracking-tight lowercase">
          docker
        </span>
      </div>
    ),
  },
  {
    id: "cloudflare",
    name: "Cloudflare",
    render: () => (
      <div className="inline-flex items-center gap-2">
        <svg width="22" height="16" viewBox="0 0 26 18" fill="none" aria-hidden="true">
          <path
            d="M6.8 15H19.8C22 15 23.6 13.4 23.6 11.4C23.6 9.5 22.2 8 20.4 7.8C19.8 4.4 16.8 2 13.2 2C9.4 2 6.3 4.9 6 8.6C3.9 8.9 2.4 10.5 2.4 12.4C2.4 13.9 4.2 15 6.8 15Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-latin text-[13.5px] font-extrabold tracking-[0.12em] uppercase">
          CLOUDFLARE
        </span>
      </div>
    ),
  },
  {
    id: "openai",
    name: "OpenAI",
    render: () => (
      <div className="inline-flex items-center gap-2">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.8L19.8 7.3V16.7L12 21.2L4.2 16.7V7.3L12 2.8Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M12 2.8V8.8M19.8 7.3L14.7 10.4M19.8 16.7L14.7 13.6M12 21.2V15.2M4.2 16.7L9.3 13.6M4.2 7.3L9.3 10.4"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
        <span className="font-latin text-[17px] font-semibold tracking-tight">
          OpenAI
        </span>
      </div>
    ),
  },

  /* Row 2 — Payment Gateways & Mail Systems */
  {
    id: "stripe",
    name: "Stripe",
    render: () => (
      <span className="font-latin text-[22px] font-black tracking-[-0.045em] lowercase">
        stripe
      </span>
    ),
  },
  {
    id: "apple-pay",
    name: "Apple Pay",
    render: () => (
      <div className="inline-flex items-center gap-1.5">
        <svg width="15" height="18" viewBox="0 0 18 22" fill="currentColor" aria-hidden="true">
          <path d="M14.94 11.65C14.92 9.18 16.96 7.98 17.05 7.92C15.9 6.24 14.12 6.01 13.49 5.93C11.99 5.77 10.54 6.82 9.78 6.82C9.01 6.82 7.84 5.95 6.58 5.98C4.95 6 3.44 6.93 2.61 8.39C0.9 11.35 2.18 15.72 3.83 18.1C4.64 19.27 5.6 20.58 6.86 20.53C8.08 20.48 8.55 19.74 10.02 19.74C11.49 19.74 11.91 20.53 13.19 20.5C14.5 20.48 15.33 19.32 16.12 18.14C17.06 16.78 17.44 15.45 17.46 15.38C17.43 15.36 14.97 14.42 14.94 11.65ZM12.48 4.33C13.15 3.51 13.6 2.38 13.47 1.24C12.5 1.28 11.3 1.89 10.61 2.7C9.99 3.41 9.45 4.57 9.6 5.68C10.68 5.76 11.8 5.14 12.48 4.33Z" />
        </svg>
        <span className="font-latin text-[18px] font-semibold tracking-tight">
          Pay
        </span>
      </div>
    ),
  },
  {
    id: "mada",
    name: "mada",
    render: () => (
      <div className="inline-flex items-center gap-2">
        <svg width="24" height="16" viewBox="0 0 28 18" fill="none" aria-hidden="true">
          <rect x="1" y="2" width="11" height="6" rx="1.5" fill="currentColor" fillOpacity="0.9" />
          <rect x="1" y="10" width="11" height="6" rx="1.5" fill="currentColor" fillOpacity="0.45" />
          <rect x="15" y="2" width="11" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
        </svg>
        <span className="font-latin text-[19px] font-extrabold tracking-tight lowercase">
          mada
        </span>
      </div>
    ),
  },
  {
    id: "moyasar",
    name: "Moyasar",
    render: () => (
      <div className="inline-flex items-center gap-2">
        <svg width="19" height="19" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M6.5 14.5V8L11 12L15.5 8V14.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-latin text-[17px] font-bold tracking-tight">
          Moyasar
        </span>
      </div>
    ),
  },
  {
    id: "resend",
    name: "Resend",
    render: () => (
      <div className="inline-flex items-center gap-2">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M4 3.5H11.5C14.2 3.5 16 5.1 16 7.5C16 9.5 14.7 10.9 12.6 11.3L16.5 16.5H13L9.6 11.7H7V16.5H4V3.5ZM7 6.2V9.1H11.2C12.4 9.1 13.1 8.5 13.1 7.65C13.1 6.8 12.4 6.2 11.2 6.2H7Z"
            fill="currentColor"
          />
        </svg>
        <span className="font-latin text-[18px] font-bold tracking-tight">
          Resend
        </span>
      </div>
    ),
  },
  {
    id: "sendgrid",
    name: "SendGrid",
    render: () => (
      <div className="inline-flex items-center gap-2">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <rect x="6" y="0" width="6" height="6" fill="currentColor" fillOpacity="0.45" />
          <rect x="12" y="0" width="6" height="6" fill="currentColor" />
          <rect x="0" y="6" width="6" height="6" fill="currentColor" fillOpacity="0.45" />
          <rect x="6" y="6" width="6" height="6" fill="currentColor" />
          <rect x="12" y="6" width="6" height="6" fill="currentColor" fillOpacity="0.45" />
          <rect x="0" y="12" width="6" height="6" fill="currentColor" />
          <rect x="6" y="12" width="6" height="6" fill="currentColor" fillOpacity="0.45" />
        </svg>
        <span className="font-latin text-[17px] font-semibold tracking-tight">
          SendGrid
        </span>
      </div>
    ),
  },
];

export function TrustedLogosSection() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";

  return (
    <section className="border-b border-zinc-950/[0.07] dark:border-white/[0.06] bg-white/45 dark:bg-[#09090B]/40 backdrop-blur-sm py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Micro Eyebrow */}
        <p
          className={
            isAr
              ? "text-center text-xs font-semibold text-zinc-500 dark:text-[#71717A] mb-10"
              : "text-center font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-[#71717A] mb-10"
          }
        >
          {isAr
            ? "نتكامل مع أبرز التقنيات السحابية، بوابات الدفع السعودية والعالمية، وأنظمة البريد المؤسسية"
            : "INTEGRATED WITH PRODUCTION CLOUD, PAYMENT GATEWAYS & TRANSACTIONAL MAIL SYSTEMS"}
        </p>

        {/* Clean 2-Row × 6-Column Open Monochrome Ecosystem Wall */}
        <div
          dir="ltr"
          className="grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-9 sm:grid-cols-3 lg:grid-cols-6"
        >
          {ECOSYSTEM_LOGOS.map((logo, idx) => (
            <motion.div
              key={logo.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              aria-label={logo.name}
              className="flex items-center justify-center text-[#18181B]/75 transition-all duration-200 hover:text-[#09090B] hover:scale-[1.04] dark:text-[#E2E8F0]/75 dark:hover:text-[#F8FAFC] select-none"
            >
              {logo.render()}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
