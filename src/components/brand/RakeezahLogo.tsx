"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface RakeezahLogoProps {
  lang?: "ar" | "en";
  variant?: "full" | "mark";
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Iconic geometric architectural monogram for Rakeezah Tech (ركيزة للحلول الرقمية).
 * Built from bold interlocking structural planes and a precision Electric Emerald keystone.
 */
export function RakeezahLogo({
  lang = "ar",
  variant = "full",
  tone = "dark",
  className,
}: RakeezahLogoProps) {
  const isLight = tone === "light";

  return (
    <div className={cn("inline-flex items-center gap-2 sm:gap-3 select-none", className)}>
      {/* Iconic Bold Geometric Brand Mark */}
      <div
        className={cn(
          "relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-200",
          isLight
            ? "bg-[#09090B] shadow-[0_4px_14px_-4px_rgba(9,9,11,0.35)]"
            : "bg-[#141418] border border-white/[0.12] shadow-[0_4px_18px_-4px_rgba(0,0,0,0.65)]"
        )}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Left Structural Pillar (Rakeezah Foundation) */}
          <path
            d="M4.5 4.5H8.5V19.5H4.5V4.5Z"
            fill="#F8FAFC"
          />

          {/* Upper Architectural Cantilever Arch */}
          <path
            d="M10.5 4.5H15.25C17.87 4.5 19.75 6.26 19.75 8.75C19.75 11.24 17.87 13 15.25 13H10.5V9.5H14.9C15.72 9.5 16.25 9.05 16.25 8.75C16.25 8.45 15.72 8 14.9 8H10.5V4.5Z"
            fill="#F8FAFC"
          />

          {/* Electric Emerald Precision Diagonal Keystone */}
          <path
            d="M10.5 14.5H14.6L19.75 19.5H15.15L10.5 14.5Z"
            fill="#10B981"
          />
        </svg>
      </div>

      {/* Crisp Typography Lockup (Natural Arabic kerning, zero broken letter-spacing) */}
      {variant === "full" && (
        <div className="flex flex-col justify-center">
          {lang === "ar" ? (
            <>
              <span
                className={cn(
                  "text-[17px] sm:text-[19px] font-bold leading-snug tracking-normal",
                  isLight ? "text-[#09090B]" : "text-[#F8FAFC]"
                )}
              >
                ركيزة
              </span>
              <span
                className={cn(
                  "-mt-0.5 text-[10px] sm:text-[11px] font-medium leading-tight tracking-normal whitespace-nowrap",
                  isLight ? "text-[#059669]" : "text-[#10B981]"
                )}
              >
                للحلول الرقمية
              </span>
            </>
          ) : (
            <>
              <span
                className={cn(
                  "font-latin text-[13px] sm:text-[15px] font-extrabold leading-none tracking-[0.1em] sm:tracking-[0.14em]",
                  isLight ? "text-[#09090B]" : "text-[#F8FAFC]"
                )}
              >
                RAKEEZAH
              </span>
              <span
                className={cn(
                  "mt-1 sm:mt-1.5 font-mono text-[8px] sm:text-[9.5px] font-semibold uppercase leading-none tracking-[0.12em] sm:tracking-[0.22em] whitespace-nowrap",
                  isLight ? "text-[#059669]" : "text-[#10B981]"
                )}
              >
                TECH SOLUTIONS
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
