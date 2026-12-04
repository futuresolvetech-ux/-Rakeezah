"use client";

import React, { useId } from "react";

interface BorderBeamSvgProps {
  rx?: number;
}

/**
 * Animated architectural emerald perimeter beam inspired by high-craft dark UI cards & CTAs.
 */
export function BorderBeamSvg({ rx = 12 }: BorderBeamSvgProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `emerald-beam-${uid}`;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-[1px] h-[calc(100%-2px)] w-[calc(100%-2px)]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <rect
        width="100%"
        height="100%"
        pathLength={100}
        rx={rx}
        stroke={`url(#${gradId})`}
        className="fill-none svg-glow-rect"
      />
    </svg>
  );
}
