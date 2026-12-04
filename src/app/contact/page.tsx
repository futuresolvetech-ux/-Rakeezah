import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "تواصل معنا | Contact Us",
  description:
    "تواصل مع الفريق الهندسي في ركيزة للحلول الرقمية بالرياض لحجز استشارة تقنية أو مناقشة بناء نظام ERP، تطبيق، أو حلول ذكاء اصطناعي.",
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-300 border-t-[#10B981] dark:border-white/10" />
        </div>
      }
    >
      <ContactClient />
    </Suspense>
  );
}
