import React, { Suspense } from "react";
import type { Metadata } from "next";
import { AuthPageClient } from "@/components/auth/AuthPageClient";

export const metadata: Metadata = {
  title: "تسجيل الدخول وإنشاء حساب | Auth Portal",
  description:
    "سجل الدخول أو أنشئ حساباً لمتابعة جميع تذاكر مشاريعك ومحادثاتك الهندسية مع فريق ركيزة للحلول الرقمية.",
};

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-300 border-t-[#10B981] dark:border-white/10" />
        </div>
      }
    >
      <AuthPageClient />
    </Suspense>
  );
}
