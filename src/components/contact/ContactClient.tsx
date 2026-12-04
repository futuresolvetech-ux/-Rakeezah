"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  MessageSquare,
  Mail,
  Copy,
  Check,
  Clock,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  ShieldCheck,
  ArrowUpLeft,
  ArrowUpRight,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { GuestConversionModal } from "@/components/tickets/GuestConversionModal";
import { createTicket } from "@/lib/tickets/ticketStore";
import {
  PRIORITY_META,
  type TicketPriority,
  type TicketRecord,
} from "@/lib/tickets/types";
import { cn } from "@/lib/utils";

interface FormState {
  title: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  priority: TicketPriority;
  brief: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  title: "",
  name: "",
  email: "",
  company: "",
  phone: "",
  service: "",
  budget: "",
  priority: "medium",
  brief: "",
};

function subscribeKsaClock(callback: () => void) {
  const id = window.setInterval(callback, 60_000);
  return () => window.clearInterval(id);
}

function getKsaOpenSnapshot(): boolean | null {
  try {
    const now = new Date();
    const ksaDay = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Riyadh",
      weekday: "short",
    }).format(now);
    const ksaHour = Number(
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Riyadh",
        hour: "2-digit",
        hour12: false,
      }).format(now)
    );
    const workDays = ["Sun", "Mon", "Tue", "Wed", "Thu"];
    return workDays.includes(ksaDay) && ksaHour >= 9 && ksaHour < 18;
  } catch {
    return true;
  }
}

function getKsaServerSnapshot(): boolean | null {
  return null;
}

export function ContactClient() {
  const { lang, t } = useLanguage();
  const isAr = lang === "ar";
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(() => {
    const preselected = searchParams.get("service");
    const preBrief = searchParams.get("brief");
    const allowed = new Set(["apps", "erp", "ai", "gis", "consulting"]);
    return {
      ...INITIAL_FORM,
      service: preselected && allowed.has(preselected) ? preselected : "",
      brief: preBrief ? preBrief.slice(0, 600) : "",
    };
  });
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdTicket, setCreatedTicket] = useState<TicketRecord | null>(null);
  const [guestModalTicket, setGuestModalTicket] = useState<TicketRecord | null>(null);
  const [copiedTicketLink, setCopiedTicketLink] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const isKsaOpen = useSyncExternalStore(
    subscribeKsaClock,
    getKsaOpenSnapshot,
    getKsaServerSnapshot
  );

  // Derived effective values so logged-in users have name/email/company pre-populated cleanly
  const effectiveName = form.name || user?.name || "";
  const effectiveEmail = form.email || user?.email || "";
  const effectiveCompany = form.company || user?.company || "";

  const CornerIcon = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  const validateField = (field: keyof FormState, value: string): string | undefined => {
    const e = t.contactPage.form.errors;
    switch (field) {
      case "title":
        return value.trim().length < 4
          ? isAr
            ? "يرجى إدخال عنوان مختصر للتذكرة (4 أحرف على الأقل)."
            : "Please enter a short ticket title (at least 4 characters)."
          : undefined;
      case "name":
        return value.trim().length < 2 ? e.name : undefined;
      case "email":
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
          ? isAr
            ? "يرجى إدخال بريد إلكتروني صحيح."
            : "Please enter a valid email address."
          : undefined;
      case "company":
        return value.trim().length < 2 ? e.company : undefined;
      case "phone": {
        const digits = value.replace(/\D/g, "");
        return !/^5\d{8}$/.test(digits) ? e.phone : undefined;
      }
      case "service":
        return !value ? e.service : undefined;
      case "budget":
        return !value ? e.budget : undefined;
      case "brief":
        return value.trim().length < 15 ? e.brief : undefined;
      default:
        return undefined;
    }
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    const cleanValue =
      field === "phone" ? value.replace(/[^\d\s-]/g, "").slice(0, 12) : value;
    setForm((prev) => ({ ...prev, [field]: cleanValue }));
    if (touched[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateField(field, cleanValue),
      }));
    }
  };

  const handleFieldBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const val =
      field === "name"
        ? effectiveName
        : field === "email"
        ? effectiveEmail
        : field === "company"
        ? effectiveCompany
        : form[field];
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, val),
    }));
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();

    const resolvedValues: FormState = {
      ...form,
      name: effectiveName,
      email: effectiveEmail,
      company: effectiveCompany,
    };

    const allFields: (keyof FormState)[] = [
      "title",
      "name",
      "email",
      "company",
      "phone",
      "service",
      "budget",
      "brief",
    ];
    const nextErrors: FormErrors = {};
    const nextTouched: Partial<Record<keyof FormState, boolean>> = {};

    for (const f of allFields) {
      nextTouched[f] = true;
      const err = validateField(f, resolvedValues[f]);
      if (err) nextErrors[f] = err;
    }

    setTouched(nextTouched);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const budgetLabel =
        t.contactPage.form.budgets.find((b) => b.id === form.budget)?.label ??
        form.budget;
      const ticket = await createTicket({
        userId: user?.id ?? null,
        title: resolvedValues.title,
        name: resolvedValues.name,
        email: resolvedValues.email,
        company: resolvedValues.company,
        phone: resolvedValues.phone,
        service: resolvedValues.service,
        budget: budgetLabel,
        priority: resolvedValues.priority,
        brief: resolvedValues.brief,
        lang,
      });
      setCreatedTicket(ticket);
      // Show Guest-to-User Conversion Popup for guest submissions!
      if (!user) {
        setGuestModalTicket(ticket);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setTouched({});
    setErrors({});
    setCreatedTicket(null);
  };

  const handleCopyTicketLink = async () => {
    if (!createdTicket) return;
    const url = `${window.location.origin}/tickets/${createdTicket.id}?token=${createdTicket.accessToken}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Fallback
    }
    setCopiedTicketLink(true);
    setTimeout(() => setCopiedTicketLink(false), 2200);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("sales@rakeezah.sa");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback for clipboard restrictions
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  return (
    <div className="bg-transparent">
      {/* Architectural Header Band (padded for fixed transparent navbar) */}
      <section className="relative overflow-hidden border-b border-zinc-950/[0.08] dark:border-white/[0.07] pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-arch-dots opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981]">
              {t.contactPage.eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-5xl">
              {t.contactPage.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-[#94A3B8] sm:text-lg">
              {t.contactPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Two-Column Architectural Layout (Right in RTL = Form, Left in RTL = Direct Channels) */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Column 1 (Right in RTL): Interactive Project Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="arch-glass-card relative overflow-hidden rounded-2xl p-6 sm:p-8">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#10B981]/45 to-transparent" />

                <AnimatePresence mode="wait">
                  {createdTicket ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="py-8 text-center space-y-6"
                    >
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#10B981]/30 bg-[#10B981]/12 text-[#10B981]">
                        <CheckCircle2 className="h-7 w-7" strokeWidth={1.5} />
                      </div>

                      <div className="space-y-2.5">
                        <Badge variant="accent">
                          {t.contactPage.form.success.badge}
                        </Badge>
                        <h2 className="text-2xl font-bold text-[#09090B] dark:text-[#F8FAFC]">
                          {t.contactPage.form.success.title}
                        </h2>
                        <p className="mx-auto max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-[#94A3B8]">
                          {lang === "ar"
                            ? "تم فتح تذكرة مباشرة وإشعار الفريق الهندسي. يمكنك بدء المحادثة الفورية الآن مع المهندس المختص دون الحاجة لإنشاء حساب."
                            : "A live ticket has been dispatched to our engineering desk. Open the real-time chat right now with zero sign-up required."}
                        </p>
                      </div>

                      {/* Ticket Reference Box + Magic Link Copy */}
                      <div className="mx-auto max-w-md rounded-xl border border-zinc-950/10 bg-zinc-50 dark:border-white/[0.08] dark:bg-[#0B0B0E] p-4 space-y-3">
                        <div>
                          <div className="text-xs text-zinc-500 dark:text-[#94A3B8]">
                            {t.contactPage.form.success.referenceLabel}
                          </div>
                          <div
                            className="mt-1 font-mono text-xl font-bold tracking-wider text-[#059669] dark:text-[#10B981]"
                            dir="ltr"
                          >
                            {createdTicket.id}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleCopyTicketLink}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-950/10 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-[#10B981]/50 dark:border-white/[0.1] dark:bg-[#141418] dark:text-[#CBD5E1] cursor-pointer"
                        >
                          {copiedTicketLink ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.75} />
                              <span>{lang === "ar" ? "تم نسخ رابط المتابعة المباشر" : "Direct Ticket Link Copied"}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                              <span>{lang === "ar" ? "نسخ رابط التذكرة للعودة لاحقاً" : "Copy Magic Link to Return Anytime"}</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <Button asChild variant="primary" size="lg">
                          <Link
                            href={`/tickets/${createdTicket.id}?token=${createdTicket.accessToken}`}
                          >
                            <MessageSquare className="h-4 w-4" strokeWidth={1.75} />
                            <span>
                              {lang === "ar"
                                ? "فتح المحادثة المباشرة مع المهندس الآن"
                                : "Open Live Engineering Chat Now"}
                            </span>
                          </Link>
                        </Button>

                        <Button asChild variant="secondary" size="md">
                          <a
                            href={`https://wa.me/966501234567?text=${encodeURIComponent(
                              `Ref: ${createdTicket.id} - ${form.company}`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <MessageCircle className="h-4 w-4 text-[#10B981]" strokeWidth={1.6} />
                            <span>{t.contactPage.form.success.whatsappFollowup}</span>
                          </a>
                        </Button>

                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={handleReset}
                        >
                          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>{t.contactPage.form.success.newInquiryBtn}</span>
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-950/[0.08] dark:border-white/[0.08] pb-5">
                        <div>
                          <h2 className="text-xl font-bold text-[#09090B] dark:text-[#F8FAFC]">
                            {t.contactPage.form.title}
                          </h2>
                          <p className="mt-1 text-sm text-zinc-600 dark:text-[#94A3B8]">
                            {t.contactPage.form.subtitle}
                          </p>
                        </div>
                        {user ? (
                          <Badge variant="accent">
                            {isAr ? `عميل مسجل: ${user.name}` : `Signed in: ${user.name}`}
                          </Badge>
                        ) : (
                          <Badge variant="mono">
                            {isAr ? "تقديم سريع كزائر" : "GUEST SUBMISSION"}
                          </Badge>
                        )}
                      </div>

                      {/* Ticket Title + Priority */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
                        <div className="space-y-2 sm:col-span-8">
                          <label
                            htmlFor="contact-title"
                            className="block text-xs font-medium text-zinc-700 dark:text-[#CBD5E1]"
                          >
                            {isAr ? "عنوان التذكرة / ملخص المشروع" : "Ticket Summary / Title"}{" "}
                            <span className="text-[#059669] dark:text-[#10B981]">*</span>
                          </label>
                          <Input
                            id="contact-title"
                            value={form.title}
                            onChange={(e) => handleFieldChange("title", e.target.value)}
                            onBlur={() => handleFieldBlur("title")}
                            placeholder={
                              isAr
                                ? "مثال: بناء نظام ERP متعدد المستأجرين مع ZATCA"
                                : "e.g., Multi-Tenant Fleet ERP with ZATCA Phase 2"
                            }
                            aria-invalid={Boolean(errors.title)}
                            className={cn(errors.title && "border-red-500/60")}
                          />
                          {errors.title && (
                            <p className="text-xs text-red-500 dark:text-red-400">{errors.title}</p>
                          )}
                        </div>

                        <div className="space-y-2 sm:col-span-4">
                          <label
                            htmlFor="contact-priority"
                            className="block text-xs font-medium text-zinc-700 dark:text-[#CBD5E1]"
                          >
                            {isAr ? "الأولوية" : "Priority"}
                          </label>
                          <select
                            id="contact-priority"
                            value={form.priority}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                priority: e.target.value as TicketPriority,
                              }))
                            }
                            className="h-11 w-full rounded-lg border border-zinc-950/12 bg-white px-3 text-sm text-[#09090B] focus:border-[#10B981] focus:outline-none dark:border-white/[0.1] dark:bg-[#0B0B0E]/90 dark:text-[#F8FAFC]"
                          >
                            {(["low", "medium", "high", "urgent"] as TicketPriority[]).map((p) => (
                              <option key={p} value={p}>
                                {PRIORITY_META[p][lang]}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Name + Email + Company */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-medium text-zinc-700 dark:text-[#CBD5E1]"
                          >
                            {t.contactPage.form.nameLabel}{" "}
                            <span className="text-[#059669] dark:text-[#10B981]">*</span>
                          </label>
                          <Input
                            id="contact-name"
                            value={effectiveName}
                            onChange={(e) => handleFieldChange("name", e.target.value)}
                            onBlur={() => handleFieldBlur("name")}
                            placeholder={t.contactPage.form.namePlaceholder}
                            aria-invalid={Boolean(errors.name)}
                            className={cn(errors.name && "border-red-500/60")}
                          />
                          {errors.name && (
                            <p className="text-xs text-red-500 dark:text-red-400">{errors.name}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-medium text-zinc-700 dark:text-[#CBD5E1]"
                          >
                            {isAr ? "البريد الإلكتروني" : "Email Address"}{" "}
                            <span className="text-[#059669] dark:text-[#10B981]">*</span>
                          </label>
                          <Input
                            id="contact-email"
                            type="email"
                            dir="ltr"
                            value={effectiveEmail}
                            onChange={(e) => handleFieldChange("email", e.target.value)}
                            onBlur={() => handleFieldBlur("email")}
                            placeholder="name@company.sa"
                            aria-invalid={Boolean(errors.email)}
                            className={cn(errors.email && "border-red-500/60")}
                          />
                          {errors.email && (
                            <p className="text-xs text-red-500 dark:text-red-400">{errors.email}</p>
                          )}
                        </div>

                        <div className="space-y-2 sm:col-span-2">
                          <label
                            htmlFor="contact-company"
                            className="block text-xs font-medium text-zinc-700 dark:text-[#CBD5E1]"
                          >
                            {t.contactPage.form.companyLabel}{" "}
                            <span className="text-[#059669] dark:text-[#10B981]">*</span>
                          </label>
                          <Input
                            id="contact-company"
                            value={effectiveCompany}
                            onChange={(e) => handleFieldChange("company", e.target.value)}
                            onBlur={() => handleFieldBlur("company")}
                            placeholder={t.contactPage.form.companyPlaceholder}
                            aria-invalid={Boolean(errors.company)}
                            className={cn(errors.company && "border-red-500/60")}
                          />
                          {errors.company && (
                            <p className="text-xs text-red-500 dark:text-red-400">{errors.company}</p>
                          )}
                        </div>
                      </div>

                      {/* Saudi Phone / WhatsApp with +966 Prefix */}
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-medium text-zinc-700 dark:text-[#CBD5E1]"
                        >
                          {t.contactPage.form.phoneLabel}{" "}
                          <span className="text-[#059669] dark:text-[#10B981]">*</span>
                        </label>
                        <div className="flex" dir="ltr">
                          <div className="inline-flex h-11 items-center gap-1.5 rounded-l-lg border border-r-0 border-zinc-950/12 bg-zinc-100 px-3.5 font-mono text-xs font-medium text-[#09090B] dark:border-white/[0.1] dark:bg-[#18181B] dark:text-[#F8FAFC]">
                            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                            <span>+966</span>
                          </div>
                          <Input
                            id="contact-phone"
                            type="tel"
                            inputMode="tel"
                            value={form.phone}
                            onChange={(e) => handleFieldChange("phone", e.target.value)}
                            onBlur={() => handleFieldBlur("phone")}
                            placeholder={t.contactPage.form.phonePlaceholder}
                            aria-invalid={Boolean(errors.phone)}
                            className={cn(
                              "rounded-l-none font-mono",
                              errors.phone && "border-red-500/60"
                            )}
                          />
                        </div>
                        {errors.phone && (
                          <p className="text-xs text-red-500 dark:text-red-400">{errors.phone}</p>
                        )}
                      </div>

                      {/* Service Type Selector */}
                      <div className="space-y-2.5">
                        <span className="block text-xs font-medium text-zinc-700 dark:text-[#CBD5E1]">
                          {t.contactPage.form.serviceLabel}{" "}
                          <span className="text-[#059669] dark:text-[#10B981]">*</span>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {t.contactPage.form.services.map((srv) => {
                            const selected = form.service === srv.id;
                            return (
                              <button
                                key={srv.id}
                                type="button"
                                onClick={() => {
                                  setTouched((prev) => ({ ...prev, service: true }));
                                  handleFieldChange("service", srv.id);
                                  setErrors((prev) => ({ ...prev, service: undefined }));
                                }}
                                className={cn(
                                  "rounded-lg border px-3.5 py-2 text-xs font-medium transition-all cursor-pointer",
                                  selected
                                    ? "border-[#10B981] bg-[#10B981]/12 text-[#047857] dark:text-[#F8FAFC]"
                                    : "border-zinc-950/10 bg-zinc-50 text-zinc-600 hover:border-zinc-950/25 hover:text-[#09090B] dark:border-white/[0.08] dark:bg-[#0F0F12] dark:text-[#94A3B8] dark:hover:border-white/[0.18] dark:hover:text-[#F8FAFC]"
                                )}
                              >
                                {srv.label}
                              </button>
                            );
                          })}
                        </div>
                        {errors.service && (
                          <p className="text-xs text-red-500 dark:text-red-400">{errors.service}</p>
                        )}
                      </div>

                      {/* Estimated Budget Range Selector */}
                      <div className="space-y-2.5">
                        <span className="block text-xs font-medium text-zinc-700 dark:text-[#CBD5E1]">
                          {t.contactPage.form.budgetLabel}{" "}
                          <span className="text-[#059669] dark:text-[#10B981]">*</span>
                        </span>
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                          {t.contactPage.form.budgets.map((b) => {
                            const selected = form.budget === b.id;
                            return (
                              <button
                                key={b.id}
                                type="button"
                                onClick={() => {
                                  setTouched((prev) => ({ ...prev, budget: true }));
                                  handleFieldChange("budget", b.id);
                                  setErrors((prev) => ({ ...prev, budget: undefined }));
                                }}
                                className={cn(
                                  "rounded-lg border px-3 py-2.5 text-center text-xs font-medium transition-all cursor-pointer",
                                  selected
                                    ? "border-[#10B981] bg-[#10B981]/12 text-[#047857] dark:text-[#F8FAFC]"
                                    : "border-zinc-950/10 bg-zinc-50 text-zinc-600 hover:border-zinc-950/25 hover:text-[#09090B] dark:border-white/[0.08] dark:bg-[#0F0F12] dark:text-[#94A3B8] dark:hover:border-white/[0.18] dark:hover:text-[#F8FAFC]"
                                )}
                              >
                                {b.label}
                              </button>
                            );
                          })}
                        </div>
                        {errors.budget && (
                          <p className="text-xs text-red-500 dark:text-red-400">{errors.budget}</p>
                        )}
                      </div>

                      {/* Project Brief */}
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-brief"
                          className="block text-xs font-medium text-zinc-700 dark:text-[#CBD5E1]"
                        >
                          {t.contactPage.form.briefLabel}{" "}
                          <span className="text-[#059669] dark:text-[#10B981]">*</span>
                        </label>
                        <Textarea
                          id="contact-brief"
                          rows={4}
                          value={form.brief}
                          onChange={(e) => handleFieldChange("brief", e.target.value)}
                          onBlur={() => handleFieldBlur("brief")}
                          placeholder={t.contactPage.form.briefPlaceholder}
                          aria-invalid={Boolean(errors.brief)}
                          className={cn(errors.brief && "border-red-500/60")}
                        />
                        {errors.brief && (
                          <p className="text-xs text-red-500 dark:text-red-400">{errors.brief}</p>
                        )}
                      </div>

                      {/* Submit Button + NDA Assurance */}
                      <div className="space-y-3 pt-1">
                        <Button
                          type="submit"
                          size="lg"
                          variant="primary"
                          disabled={isSubmitting}
                          className="w-full"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
                              <span>{t.contactPage.form.submittingBtn}</span>
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4" strokeWidth={1.75} />
                              <span>{t.contactPage.form.submitBtn}</span>
                            </>
                          )}
                        </Button>

                        <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#64748B]">
                          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#10B981]" strokeWidth={1.5} />
                          <span>{t.contactPage.form.requiredNote}</span>
                        </p>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Column 2 (Left in RTL): Direct Channels & Presence */}
            <div className="lg:col-span-5 space-y-5">
              {/* WhatsApp Business Direct Quick-Action Card */}
              <div className="rounded-2xl border border-[#10B981]/30 bg-emerald-50/75 dark:border-[#10B981]/25 dark:bg-[#111513] p-6 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#10B981]">
                    <MessageCircle className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <Badge variant="accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    {t.contactPage.channels.whatsappBadge}
                  </Badge>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-[#09090B] dark:text-[#F8FAFC]">
                  {t.contactPage.channels.whatsappTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-[#94A3B8]">
                  {t.contactPage.channels.whatsappDesc}
                </p>

                <div className="mt-5">
                  <Button asChild variant="primary" size="md" className="w-full">
                    <a
                      href="https://wa.me/966501234567"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>{t.contactPage.channels.whatsappBtn}</span>
                      <CornerIcon className="h-4 w-4" strokeWidth={1.75} />
                    </a>
                  </Button>
                </div>
              </div>

              {/* Official Email Card with One-Click Copy */}
              <div className="arch-glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-950/10 bg-zinc-50 text-zinc-700 dark:border-white/[0.1] dark:bg-[#0B0B0E] dark:text-[#CBD5E1]">
                    <Mail className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#09090B] dark:text-[#F8FAFC]">
                      {t.contactPage.channels.emailTitle}
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-[#94A3B8]">
                      {t.contactPage.channels.emailDesc}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-zinc-950/10 bg-zinc-50 dark:border-white/[0.08] dark:bg-[#0B0B0E] px-3.5 py-2.5">
                  <a
                    href="mailto:sales@rakeezah.sa"
                    className="font-mono text-sm text-[#09090B] hover:text-[#059669] dark:text-[#F8FAFC] dark:hover:text-[#10B981] transition-colors"
                    dir="ltr"
                  >
                    sales@rakeezah.sa
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer",
                      copiedEmail
                        ? "border-[#10B981]/40 bg-[#10B981]/12 text-[#047857] dark:text-[#10B981]"
                        : "border-zinc-950/10 bg-white text-zinc-700 hover:border-zinc-950/25 dark:border-white/[0.1] dark:bg-[#18181B] dark:text-[#CBD5E1] dark:hover:border-white/[0.2]"
                    )}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>{t.contactPage.channels.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>{t.contactPage.channels.copyBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Working Hours Card */}
              <div className="arch-glass-card rounded-2xl p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[#059669] dark:text-[#10B981]" strokeWidth={1.5} />
                    <h3 className="text-sm font-semibold text-[#09090B] dark:text-[#F8FAFC]">
                      {t.contactPage.channels.hoursTitle}
                    </h3>
                  </div>
                  {isKsaOpen !== null && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                        isKsaOpen
                          ? "bg-[#10B981]/12 text-[#047857] dark:text-[#10B981]"
                          : "bg-zinc-100 text-zinc-600 dark:bg-white/[0.06] dark:text-[#94A3B8]"
                      )}
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          isKsaOpen ? "bg-[#10B981]" : "bg-[#64748B]"
                        )}
                      />
                      {isKsaOpen
                        ? t.contactPage.channels.statusOpen
                        : t.contactPage.channels.statusClosed}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm font-medium text-[#09090B] dark:text-[#F8FAFC]">
                  {t.contactPage.channels.hoursValue}
                </p>
                <p className="mt-1 text-xs text-zinc-600 dark:text-[#94A3B8]">
                  {t.contactPage.channels.hoursSub}
                </p>
              </div>

              {/* Saudi Location Presence Badge */}
              <div className="arch-glass-card relative overflow-hidden rounded-2xl p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-arch-dots opacity-35"
                />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#059669] dark:text-[#10B981]" strokeWidth={1.5} />
                      <h3 className="text-sm font-semibold text-[#09090B] dark:text-[#F8FAFC]">
                        {t.contactPage.channels.locationTitle}
                      </h3>
                    </div>
                    <Badge variant="mono">KSA · HQ</Badge>
                  </div>

                  <p className="mt-3 text-base font-semibold text-[#09090B] dark:text-[#F8FAFC]">
                    {t.contactPage.channels.locationCountry}
                  </p>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-[#94A3B8]">
                    {t.contactPage.channels.locationAddress}
                  </p>

                  <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-zinc-950/10 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-white/[0.08] dark:bg-[#0B0B0E] dark:text-[#94A3B8]" dir="ltr">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    <span>{t.contactPage.channels.coordsLabel}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guest-to-User Conversion Popup Modal */}
      <GuestConversionModal
        ticket={guestModalTicket}
        onClose={() => setGuestModalTicket(null)}
      />
    </div>
  );
}
