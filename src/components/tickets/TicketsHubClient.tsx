"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  MessageSquare,
  ArrowLeft,
  ArrowRight,
  Plus,
  Clock,
  ShieldCheck,
  LogIn,
  UserCheck,
  LayoutDashboard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { BorderBeamSvg } from "@/components/ui/BorderBeamSvg";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import {
  findTicketByCode,
  getSavedClientTickets,
  subscribeAllTickets,
  subscribeUserTickets,
} from "@/lib/tickets/ticketStore";
import {
  PRIORITY_META,
  SERVICE_LABELS,
  TICKET_STATUS_META,
  type SavedClientTicketRef,
  type TicketRecord,
} from "@/lib/tickets/types";
import { cn } from "@/lib/utils";

export function TicketsHubClient() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const router = useRouter();
  const { user, isAdmin } = useAuth();
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const [lookupId, setLookupId] = useState("");
  const [lookupError, setLookupError] = useState("");
  const [searching, setSearching] = useState(false);

  const [accountTickets, setAccountTickets] = useState<TicketRecord[]>([]);
  const [savedGuestRefs, setSavedGuestRefs] = useState<SavedClientTicketRef[]>([]);
  const [allMap, setAllMap] = useState<Record<string, TicketRecord>>({});

  useEffect(() => {
    if (user) {
      return subscribeUserTickets(user.id, (list) => {
        setAccountTickets(list);
      });
    }
    return subscribeAllTickets((all) => {
      const map: Record<string, TicketRecord> = {};
      for (const t of all) map[t.id] = t;
      setAllMap(map);
      setSavedGuestRefs(getSavedClientTickets());
    });
  }, [user]);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = lookupId.trim().toUpperCase();
    if (!clean) return;
    setLookupError("");
    setSearching(true);
    try {
      const found = await findTicketByCode(clean);
      if (!found) {
        setLookupError(
          isAr
            ? "لم نعثر على تذكرة بهذا الرقم. جرّب مثالاً: TCK-84920"
            : "No ticket found with this ID. Try e.g. TCK-84920"
        );
        return;
      }
      router.push(`/tickets/${found.trackingCode}`);
    } finally {
      setSearching(false);
    }
  };

  const displayTickets: TicketRecord[] = user
    ? accountTickets
    : savedGuestRefs
        .map((r) => allMap[r.id])
        .filter((t): t is TicketRecord => Boolean(t));

  return (
    <div className="bg-transparent pt-32 pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Badge variant="accent" className="mb-3">
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>
                {user
                  ? isAr
                    ? `بوابة العميل · ${user.name}`
                    : `MY TICKETS · ${user.name}`
                  : isAr
                  ? "بوابة التذاكر والدعم المباشر"
                  : "SUPPORT & TICKET TRACKING PORTAL"}
              </span>
            </Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#09090B] dark:text-[#F8FAFC] sm:text-5xl">
              {user
                ? isAr
                  ? "طلباتي وتذاكر الدعم"
                  : "My Tickets & Live Threads"
                : isAr
                ? "تتبّع تذكرتك أو أدر طلباتك"
                : "Track Any Ticket or Sign In"}
            </h1>
            <p className="mt-3 text-base text-zinc-600 dark:text-[#94A3B8]">
              {isAr
                ? "ابحث مباشرة برقم التذكرة (مثل TCK-84920) لعرض الحالة والمحادثة، أو سجّل الدخول لعرض جميع تذاكرك المرتبطة بحسابك."
                : "Look up any ticket by Tracking ID (e.g., TCK-84920) for instant status and chat access, or sign in to view all tickets linked to your account."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isAdmin && (
              <Button asChild variant="secondary" size="md">
                <Link href="/admin">
                  <LayoutDashboard className="h-4 w-4 text-[#10B981]" strokeWidth={1.6} />
                  <span>{isAr ? "لوحة Jira للإدارة" : "Admin Jira Board"}</span>
                </Link>
              </Button>
            )}
            {!user && (
              <Button asChild variant="secondary" size="md">
                <Link href="/auth?mode=login">
                  <LogIn className="h-4 w-4" strokeWidth={1.6} />
                  <span>{isAr ? "تسجيل الدخول / حساب جديد" : "Login / Sign Up"}</span>
                </Link>
              </Button>
            )}
            <Button asChild variant="primary" size="md">
              <Link href="/contact">
                <Plus className="h-4 w-4" strokeWidth={2} />
                <span>{isAr ? "تذكرة مشروع جديدة" : "New Ticket"}</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Public Ticket ID Lookup Search Bar */}
        <div className="arch-glass-card relative rounded-2xl p-6">
          <BorderBeamSvg rx={15} />
          <form onSubmit={handleLookup} className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="ticket-lookup"
                className="text-sm font-bold text-[#09090B] dark:text-[#F8FAFC]"
              >
                {isAr
                  ? "البحث العام برقم التذكرة (للزوار والأعضاء)"
                  : "Public Ticket Tracking Lookup (Guest & Registered)"}
              </label>
              <button
                type="button"
                onClick={() => setLookupId("TCK-84920")}
                className="font-mono text-[11px] text-[#059669] hover:underline dark:text-[#10B981] cursor-pointer"
                dir="ltr"
              >
                {isAr ? "جرّب: TCK-84920" : "Try: TCK-84920"}
              </button>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
                  strokeWidth={1.5}
                />
                <Input
                  id="ticket-lookup"
                  dir="ltr"
                  value={lookupId}
                  onChange={(e) => setLookupId(e.target.value)}
                  placeholder="TCK-84920"
                  className="ps-10 font-mono uppercase"
                />
              </div>
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={searching || !lookupId.trim()}
                className="h-11 px-6"
              >
                <span>{isAr ? "تتبع وفتح المحادثة" : "Track & Open Chat"}</span>
                <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
              </Button>
            </div>
            {lookupError && (
              <p className="text-xs text-red-500 dark:text-red-400">{lookupError}</p>
            )}
          </form>
        </div>

        {/* Ticket List Section */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {user && (
                <UserCheck className="h-4 w-4 text-[#059669] dark:text-[#10B981]" strokeWidth={1.75} />
              )}
              <h2 className="text-lg font-bold text-[#09090B] dark:text-[#F8FAFC]">
                {user
                  ? isAr
                    ? `التذاكر المرتبطة بحسابك (${user.email})`
                    : `Tickets Linked to Your Account (${user.email})`
                  : isAr
                  ? "تذاكرك المحفوظة على هذا الجهاز (وضع الزائر)"
                  : "Guest Tickets Saved on This Device"}
              </h2>
            </div>
            <span className="font-mono text-xs text-zinc-500 dark:text-[#64748B]" dir="ltr">
              {displayTickets.length} TICKETS
            </span>
          </div>

          {displayTickets.length === 0 ? (
            <div className="arch-glass-card rounded-2xl p-10 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-950/10 bg-zinc-50 text-zinc-400 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <MessageSquare className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <p className="mx-auto max-w-md text-sm text-zinc-600 dark:text-[#94A3B8]">
                {user
                  ? isAr
                    ? "لا توجد تذاكر مرتبطة بحسابك بعد. أرسل طلبك الأول لبدء المحادثة الفورية."
                    : "No tickets linked to your account yet. Submit your first project brief to start a live thread."
                  : isAr
                  ? "لم تقم بإنشاء تذاكر كزائر على هذا المتصفح بعد — يمكنك البحث برقم تذكرة أعلاه أو تسجيل الدخول."
                  : "No guest tickets saved on this browser yet — look up any Ticket ID above or sign in."}
              </p>
              <Button asChild variant="primary" size="md">
                <Link href="/contact">
                  <span>{isAr ? "إنشاء تذكرة جديدة" : "Submit New Ticket"}</span>
                  <ArrowIcon className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {displayTickets.map((t) => {
                const statusMeta = TICKET_STATUS_META[t.status];
                const prioMeta = PRIORITY_META[t.priority];
                const serviceTitle =
                  SERVICE_LABELS[t.service]?.[lang] ?? t.service;

                return (
                  <Link
                    key={t.id}
                    href={`/tickets/${t.trackingCode}`}
                    className="arch-glass-card group flex flex-col justify-between rounded-2xl p-5 transition-all hover:-translate-y-1"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="font-mono text-xs font-bold text-[#059669] dark:text-[#10B981]"
                            dir="ltr"
                          >
                            {t.trackingCode}
                          </span>
                          <span
                            className={cn(
                              "rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                              prioMeta.badgeClass
                            )}
                          >
                            {prioMeta[lang]}
                          </span>
                        </div>

                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                            statusMeta.badgeClass
                          )}
                        >
                          <span className={cn("h-1.5 w-1.5 rounded-full", statusMeta.dotClass)} />
                          {statusMeta[lang]}
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-bold text-[#09090B] dark:text-[#F8FAFC] group-hover:text-[#059669] dark:group-hover:text-[#10B981] transition-colors">
                        {t.title}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-500 dark:text-[#94A3B8]">
                        {t.company} · {serviceTitle}
                      </p>

                      {t.lastMessagePreview && (
                        <p className="mt-3 line-clamp-2 rounded-lg border border-zinc-950/[0.06] bg-zinc-50/90 px-3 py-2 text-xs text-zinc-600 dark:border-white/[0.06] dark:bg-[#0B0B0E]/80 dark:text-[#94A3B8]">
                          {t.lastMessagePreview}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-zinc-950/[0.07] dark:border-white/[0.07] pt-3 text-xs">
                      <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-[#64748B]">
                        <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>
                          {new Date(t.createdAt).toLocaleDateString(
                            isAr ? "ar-SA" : "en-US"
                          )}
                        </span>
                      </span>

                      <div className="flex items-center gap-2">
                        {t.unreadForClient > 0 && (
                          <span className="rounded-full bg-[#10B981] px-2 py-0.5 font-mono text-[10px] font-bold text-[#052E16]">
                            {t.unreadForClient} {isAr ? "رد جديد" : "NEW"}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 font-semibold text-[#059669] dark:text-[#10B981]">
                          <span>{isAr ? "فتح المحادثة" : "Open Chat"}</span>
                          <ArrowIcon className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
