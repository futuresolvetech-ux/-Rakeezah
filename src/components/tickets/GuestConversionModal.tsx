"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Copy,
  Check,
  CheckCircle2,
  UserPlus,
  MessageSquare,
  ShieldCheck,
  Loader2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { BorderBeamSvg } from "@/components/ui/BorderBeamSvg";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import type { TicketRecord } from "@/lib/tickets/types";

interface GuestConversionModalProps {
  ticket: TicketRecord | null;
  onClose: () => void;
}

/**
 * Post-submission modal shown to Guest users after creating a ticket:
 * - Displays human-readable Ticket Tracking ID (e.g., TCK-84920) + Copy ID button
 * - Offers 1-step Sign-Up right inside the modal to automatically link this ticket to a new userId
 * - Or lets the guest dismiss and jump straight to the live ticket chat thread
 */
export function GuestConversionModal({
  ticket,
  onClose,
}: GuestConversionModalProps) {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const router = useRouter();
  const { signUp } = useAuth();

  const [copiedId, setCopiedId] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [linkedSuccess, setLinkedSuccess] = useState(false);

  const handleCopyId = async () => {
    if (!ticket) return;
    try {
      await navigator.clipboard.writeText(ticket.trackingCode);
    } catch {
      // Fallback
    }
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const handleQuickRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticket) return;
    if (password.length < 6) {
      setErrorMsg(
        isAr
          ? "يرجى اختيار كلمة مرور من 6 أحرف على الأقل."
          : "Please enter a password of at least 6 characters."
      );
      return;
    }
    setSubmitting(true);
    setErrorMsg("");
    try {
      await signUp({
        name: ticket.name,
        email: ticket.email,
        password,
        company: ticket.company,
        phone: ticket.phone,
        linkTicketId: ticket.trackingCode,
      });
      setLinkedSuccess(true);
      setTimeout(() => {
        onClose();
        router.push(`/tickets/${ticket.trackingCode}`);
      }, 900);
    } catch (err) {
      const code = err instanceof Error ? err.message : "";
      if (code === "EMAIL_EXISTS" || code.includes("email-already-in-use")) {
        setErrorMsg(
          isAr
            ? "هذا البريد مسجل بالفعل — يمكنك تسجيل الدخول لربط التذكرة تلقائياً."
            : "This email is already registered — sign in to auto-link your ticket."
        );
      } else {
        setErrorMsg(
          isAr
            ? "تعذر إنشاء الحساب، يرجى المحاولة مرة أخرى."
            : "Could not create account. Please try again."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {ticket && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="arch-glass-card relative z-10 w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-3xl p-5 sm:p-7"
          >
            <BorderBeamSvg rx={23} />

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={isAr ? "إغلاق" : "Close"}
              className="absolute top-5 end-5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-950/10 bg-zinc-50 text-zinc-500 hover:text-[#09090B] dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>

            <div className="space-y-5">
              {/* Success Header */}
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#10B981]">
                  <CheckCircle2 className="h-6 w-6" strokeWidth={1.6} />
                </div>
                <div>
                  <Badge variant="accent">
                    {isAr ? "تم إنشاء التذكرة بنجاح" : "Ticket Created"}
                  </Badge>
                  <h2 className="mt-1 text-lg font-bold text-[#09090B] dark:text-[#F8FAFC]">
                    {isAr ? "تذكرتك أصبحت نشطة الآن" : "Your Ticket Is Live"}
                  </h2>
                </div>
              </div>

              {/* Ticket Tracking ID Box + Copy ID */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-950/10 bg-zinc-50/95 px-4 py-3.5 dark:border-white/[0.09] dark:bg-[#0B0B0E]">
                <div>
                  <div className="text-[11px] text-zinc-500 dark:text-[#94A3B8]">
                    {isAr ? "رقم تتبع التذكرة (Ticket ID)" : "Ticket Tracking ID"}
                  </div>
                  <div
                    className="mt-0.5 font-mono text-2xl font-extrabold tracking-wider text-[#059669] dark:text-[#10B981]"
                    dir="ltr"
                  >
                    {ticket.trackingCode}
                  </div>
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleCopyId}
                >
                  {copiedId ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={2} />
                      <span>{isAr ? "تم النسخ" : "Copied"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{isAr ? "نسخ الرقم" : "Copy ID"}</span>
                    </>
                  )}
                </Button>
              </div>

              {/* Conversion Prompt Box */}
              {linkedSuccess ? (
                <div className="rounded-2xl border border-[#10B981]/40 bg-[#10B981]/12 p-4 text-center space-y-1.5">
                  <div className="text-sm font-bold text-[#047857] dark:text-[#10B981]">
                    {isAr
                      ? "تم إنشاء الحساب وربط التذكرة تلقائياً!"
                      : "Account Created & Ticket Linked!"}
                  </div>
                  <p className="text-xs text-zinc-700 dark:text-[#CBD5E1]">
                    {isAr
                      ? "جاري فتح غرفة المحادثة المباشرة الآن..."
                      : "Opening your live ticket discussion thread..."}
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#10B981]/25 bg-[#10B981]/[0.06] p-4 space-y-3.5">
                  <div className="flex items-start gap-2.5">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#10B981]" strokeWidth={1.6} />
                    <p className="text-xs leading-relaxed text-zinc-700 dark:text-[#CBD5E1]">
                      {isAr
                        ? "أنشئ حساباً الآن لربط هذه التذكرة تلقائياً، استلام الإشعارات، ومتابعة جميع طلباتك ومحادثاتك في مكان واحد."
                        : "Create an account now to automatically link this ticket, get notified, and easily track all your requests in one place."}
                    </p>
                  </div>

                  {!showSignUp ? (
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        onClick={() => setShowSignUp(true)}
                      >
                        <UserPlus className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>
                          {isAr ? "إنشاء حساب سريع وربط التذكرة" : "Quick Sign-Up & Link Ticket"}
                        </span>
                      </Button>

                      <Button asChild variant="ghost" size="sm">
                        <Link href={`/auth?mode=login&link=${ticket.trackingCode}`}>
                          {isAr ? "لدي حساب بالفعل" : "Already have an account?"}
                        </Link>
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleQuickRegister} className="space-y-3 pt-1">
                      <div className="rounded-xl border border-zinc-950/[0.08] bg-white/80 px-3 py-2 text-xs text-zinc-600 dark:border-white/[0.08] dark:bg-[#0B0B0E]/80 dark:text-[#94A3B8]">
                        <span className="font-semibold text-[#09090B] dark:text-[#F8FAFC]">
                          {ticket.name}
                        </span>{" "}
                        ·{" "}
                        <span className="font-mono" dir="ltr">
                          {ticket.email}
                        </span>
                      </div>

                      <Input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={
                          isAr
                            ? "اختر كلمة مرور (6 أحرف فأكثر)"
                            : "Choose a password (min 6 chars)"
                        }
                        autoFocus
                      />

                      {errorMsg && (
                        <p className="text-xs text-red-500 dark:text-red-400">
                          {errorMsg}
                        </p>
                      )}

                      <div className="flex items-center gap-2">
                        <Button
                          type="submit"
                          variant="primary"
                          size="sm"
                          disabled={submitting}
                          className="flex-1"
                        >
                          {submitting ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
                          )}
                          <span>
                            {isAr ? "تأكيد وربط التذكرة" : "Create & Link Ticket"}
                          </span>
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowSignUp(false)}
                        >
                          {isAr ? "إلغاء" : "Cancel"}
                        </Button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* Bottom Actions: Continue as Guest to Chat */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-950/[0.08] dark:border-white/[0.08] pt-4">
                <Button variant="ghost" size="sm" onClick={onClose}>
                  {isAr ? "تجاهل لاحقاً" : "Dismiss"}
                </Button>

                <Button asChild variant="secondary" size="md">
                  <Link
                    href={`/tickets/${ticket.trackingCode}?token=${ticket.accessToken}`}
                    onClick={onClose}
                  >
                    <MessageSquare className="h-4 w-4 text-[#10B981]" strokeWidth={1.6} />
                    <span>
                      {isAr ? "فتح محادثة التذكرة كزائر" : "Open Ticket Chat as Guest"}
                    </span>
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
