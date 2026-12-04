import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PortfolioClient } from "@/components/portfolio/PortfolioClient";

export const metadata: Metadata = {
  title: "أعمالنا ودراسات الحالة | Portfolio",
  description:
    "استعرض أبرز المنصات والأنظمة المؤسسية التي هندستها ركيزة للحلول الرقمية في أنظمة ERP، الذكاء الاصطناعي، الخرائط GIS، ومنصات الحجوزات.",
};

export default function PortfolioPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-[#09090B] flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-[#10B981]" />
        </div>
      }
    >
      <PortfolioClient />
    </Suspense>
  );
}
