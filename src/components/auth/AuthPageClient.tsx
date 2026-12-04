"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  LogIn,
  UserPlus,
  ShieldCheck,
  Loader2,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { BorderBeamSvg } from "@/components/ui/BorderBeamSvg";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { cn } from "@/lib/utils";

export function AuthPageClient() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn, signUp } = useAuth();

  const initialMode = searchParams.get("mode") === "signup" ? "signup" : "login";
  const linkTicketId = searchParams.get("link");
  const redirectTarget = searchParams.get("next");

  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError(
        isAr
          ? "يرجى إدخال البريد الإلكتروني وكلمة المرور."
          : "Please enter your email and password."
      );
      return;
    }

    if (mode === "signup" && name.trim().length < 2) {
      setError(
        isAr
          ? "يرجى إدخال الاسم الكامل."
          : "Please enter your full name."
      );
      return;
    }

    if (mode === "signup" && password.length < 6) {
      setError(
        isAr
          ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل."
          : "Password must be at least 6 characters."
      );
      return;
    }

    setLoading(true);
    try {
      const res =
        mode === "signup"
          ? await signUp({
              name,
              company,
              email,
              password,
              linkTicketId,
            })
          : await signIn(email, password, linkTicketId);

      if (res.user.role === "ADMIN") {
        router.push("/admin");
      } else if (linkTicketId) {
        router.push(`/tickets/${linkTicketId}`);
      } else if (redirectTarget) {
        router.push(redirectTarget);
      } else {
        router.push("/tickets");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      if (msg === "EMAIL_EXISTS" || msg.includes("email-already-in-use")) {
        setError(
          isAr
            ? "هذا البريد الإلكتروني مسجل مسبقاً. جرّب تسجيل الدخول."
            : "This email is already registered. Try logging in."
        );
      } else {
        setError(
          isAr
            ? "البريد الإلكتروني أو كلمة المرور غير صحيحة."
            : "Invalid email or password."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-transparent pt-32 pb-24 sm:pt-36">
      <div className="mx-auto max-w-md px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="arch-glass-card relative rounded-3xl p-6 sm:p-8"
        >
          <BorderBeamSvg rx={23} />

          <div className="text-center mb-6">
            <Badge variant="accent" className="mb-3">
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>
                {isAr ? "بوابة العملاء · ACCOUNT" : "CLIENT PORTAL"}
              </span>
            </Badge>
            <h1 className="text-2xl font-extrabold text-[#09090B] dark:text-[#F8FAFC]">
              {mode === "login"
                ? isAr
                  ? "تسجيل الدخول إلى حسابك"
                  : "Sign In to Your Account"
                : isAr
                ? "إنشاء حساب عميل جديد"
                : "Create Client Account"}
            </h1>
            <p className="mt-1.5 text-xs text-zinc-600 dark:text-[#94A3B8]">
              {linkTicketId
                ? isAr
                  ? `سيتم ربط التذكرة ${linkTicketId} بحسابك تلقائياً بعد الدخول.`
                  : `Ticket ${linkTicketId} will automatically link to your account.`
                : isAr
                ? "تابع جميع تذاكرك ومحادثاتك الهندسية في لوحة واحدة متزامنة."
                : "Track all your tickets, real-time status updates, and engineering chats in one place."}
            </p>
          </div>

          {/* Segmented Mode Tabs */}
          <div className="mb-6 grid grid-cols-2 gap-1 rounded-xl border border-zinc-950/10 bg-zinc-100/80 p-1 dark:border-white/[0.08] dark:bg-[#0B0B0E]">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className={cn(
                "inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer",
                mode === "login"
                  ? "bg-white text-[#09090B] shadow-sm dark:bg-[#18181E] dark:text-[#F8FAFC]"
                  : "text-zinc-500 hover:text-[#09090B] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
              )}
            >
              <LogIn className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{isAr ? "تسجيل الدخول" : "Login"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setError("");
              }}
              className={cn(
                "inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer",
                mode === "signup"
                  ? "bg-white text-[#09090B] shadow-sm dark:bg-[#18181E] dark:text-[#F8FAFC]"
                  : "text-zinc-500 hover:text-[#09090B] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
              )}
            >
              <UserPlus className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{isAr ? "إنشاء حساب" : "Sign Up"}</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-zinc-700 dark:text-[#CBD5E1]">
                    {isAr ? "الاسم الكامل" : "Full Name"}
                  </label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isAr ? "م. فهد العتيبي" : "Eng. Fahad Al-Otaibi"}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-zinc-700 dark:text-[#CBD5E1]">
                    {isAr ? "الشركة / المنشأة (اختياري)" : "Company (Optional)"}
                  </label>
                  <Input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={isAr ? "شركة المدار التقنية" : "Al-Madar Tech"}
                  />
                </div>
              </>
            )}

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-zinc-700 dark:text-[#CBD5E1]">
                {isAr ? "البريد الإلكتروني" : "Email Address"}
              </label>
              <Input
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.sa"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-zinc-700 dark:text-[#CBD5E1]">
                {isAr ? "كلمة المرور" : "Password"}
              </label>
              <Input
                type="password"
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-600 dark:text-red-400">
                {error}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={loading}
              className="w-full"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <span>
                    {mode === "login"
                      ? isAr
                        ? "دخول"
                        : "Sign In"
                      : isAr
                      ? "إنشاء الحساب والمتابعة"
                      : "Create Account"}
                  </span>
                  <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
                </>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
