"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Send,
  Copy,
  Check,
  ShieldCheck,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  Clock,
  Building2,
  Briefcase,
  Sparkles,
  AlertCircle,
  Paperclip,
  X,
  FileText,
  Download,
  UserPlus,
  CheckCircle2,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BorderBeamSvg } from "@/components/ui/BorderBeamSvg";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import {
  subscribeTicket,
  subscribeMessages,
  sendTicketMessage,
  closeTicketByClient,
  markTicketRead,
  getRealtimeBackendMode,
} from "@/lib/tickets/ticketStore";
import {
  readFileAsAttachment,
  formatFileSize,
} from "@/lib/tickets/attachments";
import {
  JIRA_COLUMNS,
  PRIORITY_META,
  TICKET_STATUS_META,
  SERVICE_LABELS,
  type TicketAttachment,
  type TicketMessage,
  type TicketRecord,
} from "@/lib/tickets/types";
import { cn } from "@/lib/utils";

interface TicketChatRoomProps {
  ticketId: string;
}

function formatTime(ts: number, lang: "ar" | "en") {
  try {
    return new Intl.DateTimeFormat(lang === "ar" ? "ar-SA" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(ts));
  } catch {
    return "";
  }
}

export function TicketChatRoom({ ticketId: initialTicketId }: TicketChatRoomProps) {
  const pathname = usePathname();
  const pathMatch = pathname?.match(/^\/tickets\/([^/]+)/);
  const resolvedFromPath = pathMatch ? decodeURIComponent(pathMatch[1]) : "";
  const ticketId =
    resolvedFromPath && resolvedFromPath !== "_"
      ? resolvedFromPath
      : initialTicketId;

  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const { user } = useAuth();
  const BackIcon = isAr ? ArrowRight : ArrowLeft;

  const [ticket, setTicket] = useState<TicketRecord | null | undefined>(undefined);
  const [messages, setMessages] = useState<TicketMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [attachment, setAttachment] = useState<TicketAttachment | null>(null);
  const [attachError, setAttachError] = useState("");
  const [sending, setSending] = useState(false);
  const [closing, setClosing] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const backendMode = getRealtimeBackendMode();

  useEffect(() => {
    if (!ticketId || ticketId === "_") return;
    const unsubTicket = subscribeTicket(ticketId, (data) => {
      setTicket(data);
    });
    const unsubMsgs = subscribeMessages(ticketId, (list) => {
      setMessages(list);
    });
    markTicketRead(ticketId, "client").catch(() => {});

    return () => {
      unsubTicket();
      unsubMsgs();
    };
  }, [ticketId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    if (ticket && ticket.unreadForClient > 0) {
      markTicketRead(ticketId, "client").catch(() => {});
    }
  }, [messages.length, ticket, ticketId]);

  const handleFilePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setAttachError("");
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = await readFileAsAttachment(file);
      setAttachment(parsed);
    } catch (err) {
      const code = err instanceof Error ? err.message : "";
      setAttachError(
        code === "FILE_TOO_LARGE"
          ? isAr
            ? "الحد الأقصى للملفات هو 650 كيلوبايت (الصور تُضغط تلقائياً)."
            : "Maximum file size is 650 KB (images are auto-compressed)."
          : isAr
          ? "تعذر قراءة الملف المرفق."
          : "Could not read attached file."
      );
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticket || (!draft.trim() && !attachment) || sending) return;
    setSending(true);
    try {
      await sendTicketMessage(ticket.id, {
        senderRole: user ? "USER" : "GUEST",
        senderName: user?.name || ticket.name,
        text: draft,
        attachment: attachment ?? undefined,
      });
      setDraft("");
      setAttachment(null);
      setAttachError("");
    } finally {
      setSending(false);
    }
  };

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

  const handleCloseTicket = async () => {
    if (!ticket || closing || ticket.status === "resolved") return;
    setClosing(true);
    try {
      await closeTicketByClient(
        ticket.id,
        user?.name || ticket.name,
        user ? "USER" : "GUEST",
        lang
      );
      setConfirmClose(false);
    } finally {
      setClosing(false);
    }
  };

  if (ticket === undefined) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center pt-28">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-zinc-300 border-t-[#10B981] dark:border-white/10" />
      </div>
    );
  }

  if (ticket === null) {
    return (
      <div className="mx-auto max-w-xl px-4 pt-36 pb-24 text-center">
        <div className="arch-glass-card rounded-3xl p-8 space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-500">
            <AlertCircle className="h-7 w-7" strokeWidth={1.5} />
          </div>
          <h1 className="text-2xl font-bold text-[#09090B] dark:text-[#F8FAFC]">
            {isAr ? "لم يتم العثور على التذكرة" : "Ticket Not Found"}
          </h1>
          <p className="text-sm text-zinc-600 dark:text-[#94A3B8]">
            {isAr
              ? `تأكد من رقم التذكرة (${ticketId}) أو أنشئ طلباً جديداً لفتح محادثة فورية مع الفريق الهندسي.`
              : `Verify ticket ID (${ticketId}) or submit a new technical brief to open a live chat thread.`}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button asChild variant="primary">
              <Link href="/contact">
                {isAr ? "إنشاء تذكرة جديدة" : "Create New Ticket"}
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/tickets">
                {isAr ? "بوابة التذاكر" : "Ticket Portal"}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const statusMeta = TICKET_STATUS_META[ticket.status];
  const priorityMeta = PRIORITY_META[ticket.priority];
  const serviceName = SERVICE_LABELS[ticket.service]?.[lang] ?? ticket.service;

  return (
    <div className="bg-transparent pt-24 pb-16 sm:pt-32 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Breadcrumb & Ticket Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <Link
              href="/tickets"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-[#059669] dark:text-[#94A3B8] dark:hover:text-[#10B981]"
            >
              <BackIcon className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{isAr ? "العودة لبوابة التذاكر" : "Back to Ticket Portal"}</span>
            </Link>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="rounded-lg border border-zinc-950/10 bg-white px-2.5 py-1 font-mono text-sm font-bold text-[#059669] dark:border-white/[0.1] dark:bg-[#141418] dark:text-[#10B981]"
                dir="ltr"
              >
                {ticket.trackingCode}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold",
                  statusMeta.badgeClass
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", statusMeta.dotClass)} />
                {statusMeta[lang]}
              </span>
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                  priorityMeta.badgeClass
                )}
              >
                {isAr ? `أولوية: ${priorityMeta.ar}` : `Priority: ${priorityMeta.en}`}
              </span>
            </div>
            <h1 className="text-xl font-extrabold text-[#09090B] dark:text-[#F8FAFC] sm:text-2xl">
              {ticket.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="mono">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
              {backendMode === "firebase" ? "FIREBASE LIVE" : "REALTIME SYNC"}
            </Badge>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleCopyId}
            >
              {copiedId ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={2} />
                  <span>{isAr ? "تم نسخ الرقم" : "ID Copied"}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{isAr ? "نسخ رقم التذكرة" : "Copy Ticket ID"}</span>
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Real-Time 4-Stage Jira Status Progress Tracker */}
        <div className="arch-glass-card rounded-2xl p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {JIRA_COLUMNS.map((st, idx) => {
              const meta = TICKET_STATUS_META[st];
              const isDone = meta.step < statusMeta.step;
              const isCurrent = meta.step === statusMeta.step;
              return (
                <div
                  key={st}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-xs transition-all duration-300",
                    isCurrent
                      ? "border-[#10B981]/60 bg-[#10B981]/12 text-[#047857] dark:text-[#F8FAFC] font-bold shadow-sm"
                      : isDone
                      ? "border-[#10B981]/25 bg-[#10B981]/[0.05] text-zinc-700 dark:text-[#CBD5E1]"
                      : "border-zinc-950/[0.07] bg-zinc-50/70 text-zinc-400 dark:border-white/[0.06] dark:bg-[#0B0B0E]/60 dark:text-[#64748B]"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold",
                      isCurrent || isDone
                        ? "bg-[#10B981] text-[#052E16]"
                        : "bg-zinc-200 text-zinc-500 dark:bg-white/[0.08] dark:text-[#64748B]"
                    )}
                  >
                    {isDone ? <Check className="h-3 w-3" strokeWidth={2.5} /> : idx + 1}
                  </span>
                  <span className="truncate">{meta[lang]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Split Layout: 1-to-1 Chat Thread (8 cols) + Ticket Spec Sidebar (4 cols) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* 1-to-1 Realtime Chat Thread */}
          <div className="lg:col-span-8">
            <div className="arch-glass-card relative flex h-[72dvh] min-h-[420px] max-h-[620px] sm:h-[620px] flex-col overflow-hidden rounded-3xl">
              <BorderBeamSvg rx={23} />

              {/* Chat Header */}
              <div className="flex items-center justify-between border-b border-zinc-950/[0.08] dark:border-white/[0.08] px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#10B981]">
                    <Sparkles className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#09090B] dark:text-[#F8FAFC]">
                      {isAr
                        ? "المحادثة المباشرة (1-to-1) مع الفريق الهندسي"
                        : "1-to-1 Direct Engineering Thread"}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-[#94A3B8]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                      <span>
                        {isAr
                          ? "يمكنك إرسال الرسائل والملفات ولقطات الشاشة مباشرة"
                          : "Send messages, screenshots & project files in real time"}
                      </span>
                    </div>
                  </div>
                </div>

                <span
                  className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500 dark:text-[#64748B]"
                  dir="ltr"
                >
                  <Clock className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.5} />
                  LIVE SYNC
                </span>
              </div>

              {/* Messages Stream */}
              <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
                {messages.map((msg) => {
                  if (msg.senderRole === "SYSTEM") {
                    return (
                      <div key={msg.id} className="flex justify-center">
                        <div className="max-w-lg rounded-xl border border-[#10B981]/25 bg-[#10B981]/[0.08] px-4 py-2 text-center text-xs leading-relaxed text-[#047857] dark:text-[#A7F3D0]">
                          {msg.text}
                        </div>
                      </div>
                    );
                  }

                  const isClient =
                    msg.senderRole === "USER" || msg.senderRole === "GUEST";
                  const isImage = msg.attachment?.type.startsWith("image/");

                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "flex flex-col",
                        isClient ? "items-start" : "items-end"
                      )}
                    >
                      <div className="mb-1 flex items-center gap-2 px-1 text-[11px] text-zinc-500 dark:text-[#64748B]">
                        <span className="font-semibold text-zinc-700 dark:text-[#CBD5E1]">
                          {msg.senderName}
                        </span>
                        <span className="font-mono text-[10px] uppercase opacity-75" dir="ltr">
                          {msg.senderRole}
                        </span>
                        <span className="font-mono" dir="ltr">
                          {formatTime(msg.createdAt, lang)}
                        </span>
                      </div>

                      <div
                        className={cn(
                          "max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-2.5",
                          isClient
                            ? "rounded-ts-sm bg-[#10B981] text-[#052E16] font-medium shadow-sm"
                            : "rounded-te-sm border border-zinc-950/10 bg-white text-[#09090B] dark:border-white/[0.1] dark:bg-[#16161C] dark:text-[#F8FAFC]"
                        )}
                      >
                        {msg.text && (
                          <p className="whitespace-pre-wrap">{msg.text}</p>
                        )}

                        {msg.attachment && (
                          <div className="pt-1">
                            {isImage ? (
                              <a
                                href={msg.attachment.dataUrl}
                                download={msg.attachment.name}
                                className="block overflow-hidden rounded-xl border border-black/15"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={msg.attachment.dataUrl}
                                  alt={msg.attachment.name}
                                  className="max-h-60 w-auto object-contain bg-black/20"
                                />
                              </a>
                            ) : (
                              <a
                                href={msg.attachment.dataUrl}
                                download={msg.attachment.name}
                                className={cn(
                                  "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium",
                                  isClient
                                    ? "border-[#052E16]/25 bg-[#052E16]/10 text-[#052E16]"
                                    : "border-zinc-950/10 bg-zinc-50 text-zinc-800 dark:border-white/[0.1] dark:bg-[#0B0B0E] dark:text-[#CBD5E1]"
                                )}
                              >
                                <FileText className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                                <span className="max-w-[180px] truncate" dir="ltr">
                                  {msg.attachment.name}
                                </span>
                                <span className="font-mono text-[10px] opacity-75" dir="ltr">
                                  ({formatFileSize(msg.attachment.size)})
                                </span>
                                <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
                <div ref={bottomRef} />
              </div>

              {/* Pending Attachment Preview & Composer */}
              <div className="border-t border-zinc-950/[0.08] bg-white/85 p-3.5 dark:border-white/[0.08] dark:bg-[#0B0B0E]/90 space-y-2">
                {attachment && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 px-3 py-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <Paperclip className="h-3.5 w-3.5 shrink-0 text-[#059669] dark:text-[#10B981]" />
                      <span className="truncate font-mono text-[#09090B] dark:text-[#F8FAFC]" dir="ltr">
                        {attachment.name} ({formatFileSize(attachment.size)})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAttachment(null)}
                      className="text-zinc-500 hover:text-red-500 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}

                {attachError && (
                  <p className="text-xs text-red-500 dark:text-red-400">
                    {attachError}
                  </p>
                )}

                <form onSubmit={handleSend} className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,.pdf,.doc,.docx,.txt,.zip"
                    onChange={handleFilePick}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    title={isAr ? "إرفاق ملف أو لقطة شاشة" : "Attach screenshot or file"}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-950/12 bg-zinc-50 text-zinc-600 transition-colors hover:border-[#10B981] hover:text-[#059669] dark:border-white/[0.1] dark:bg-[#121216] dark:text-[#94A3B8] dark:hover:text-[#10B981] cursor-pointer"
                  >
                    <Paperclip className="h-4 w-4" strokeWidth={1.6} />
                  </button>

                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={
                      isAr
                        ? "اكتب رسالتك أو أرفق لقطة شاشة للمهندس..."
                        : "Write a message or attach a screenshot..."
                    }
                    className="h-11 min-w-0 flex-1 rounded-xl border border-zinc-950/12 bg-zinc-50 px-3.5 sm:px-4 text-base sm:text-sm text-[#09090B] placeholder:text-zinc-400 focus:border-[#10B981] focus:outline-none dark:border-white/[0.1] dark:bg-[#121216] dark:text-[#F8FAFC] dark:placeholder:text-[#64748B]"
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={(!draft.trim() && !attachment) || sending}
                    className="h-11 px-3.5 sm:px-5 shrink-0"
                  >
                    <Send className="h-4 w-4" strokeWidth={1.75} />
                    <span className="hidden sm:inline">
                      {isAr ? "إرسال" : "Send"}
                    </span>
                  </Button>
                </form>
              </div>
            </div>
          </div>

          {/* Right/End Sidebar: Ticket Metadata & Guest Conversion CTA */}
          <div className="lg:col-span-4 space-y-5">
            <div className="arch-glass-card rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-950/[0.08] dark:border-white/[0.08] pb-3">
                <span className="text-sm font-bold text-[#09090B] dark:text-[#F8FAFC]">
                  {isAr ? "تفاصيل التذكرة" : "Ticket Details"}
                </span>
                <Badge variant="mono">
                  {ticket.requesterType === "USER"
                    ? isAr
                      ? "عميل مسجل"
                      : "REGISTERED"
                    : isAr
                    ? "زائر"
                    : "GUEST"}
                </Badge>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#10B981]" strokeWidth={1.5} />
                  <div>
                    <div className="text-[11px] text-zinc-500 dark:text-[#64748B]">
                      {isAr ? "مقدّم الطلب" : "Requester"}
                    </div>
                    <div className="font-semibold text-[#09090B] dark:text-[#F8FAFC]">
                      {ticket.name} — {ticket.company}
                    </div>
                    <div className="font-mono text-xs text-zinc-500 dark:text-[#94A3B8]" dir="ltr">
                      {ticket.email}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#10B981]" strokeWidth={1.5} />
                  <div>
                    <div className="text-[11px] text-zinc-500 dark:text-[#64748B]">
                      {isAr ? "الخدمة المطلوبة" : "Practice Area"}
                    </div>
                    <div className="font-semibold text-[#09090B] dark:text-[#F8FAFC]">
                      {serviceName}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-950/[0.07] bg-zinc-50/90 p-3 dark:border-white/[0.07] dark:bg-[#0B0B0E]/80">
                  <div className="text-[11px] text-zinc-500 dark:text-[#64748B]">
                    {isAr ? "الميزانية التقديرية" : "Estimated Budget"}
                  </div>
                  <div className="mt-0.5 font-mono text-xs font-bold text-[#059669] dark:text-[#10B981]">
                    {ticket.budget}
                  </div>
                </div>

                {ticket.assignee && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-[#10B981]/25 bg-[#10B981]/[0.07] p-3">
                    <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#10B981]" strokeWidth={1.6} />
                    <div>
                      <div className="text-[11px] text-zinc-500 dark:text-[#94A3B8]">
                        {isAr ? "المهندس المسؤول" : "Assigned Engineer"}
                      </div>
                      <div className="mt-0.5 text-xs font-bold text-[#09090B] dark:text-[#F8FAFC]">
                        {ticket.assignee}
                      </div>
                    </div>
                  </div>
                )}

                {ticket.status !== "resolved" && (
                  <div className="pt-2 border-t border-zinc-950/[0.07] dark:border-white/[0.07]">
                    {!confirmClose ? (
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => setConfirmClose(true)}
                        className="w-full"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#10B981]" strokeWidth={1.7} />
                        <span>
                          {isAr ? "تحديد التذكرة كمكتملة (إغلاق)" : "Mark Ticket as Resolved"}
                        </span>
                      </Button>
                    ) : (
                      <div className="rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 p-3 space-y-2.5">
                        <p className="text-xs font-medium text-[#09090B] dark:text-[#F8FAFC]">
                          {isAr
                            ? "هل تريد إغلاق هذه التذكرة وتأكيد اكتمال الحل؟"
                            : "Confirm marking this ticket as resolved?"}
                        </p>
                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="primary"
                            size="sm"
                            disabled={closing}
                            onClick={handleCloseTicket}
                            className="flex-1"
                          >
                            {isAr ? "تأكيد الإغلاق" : "Confirm"}
                          </Button>
                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            onClick={() => setConfirmClose(false)}
                          >
                            {isAr ? "إلغاء" : "Cancel"}
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Guest Upgrade Prompt if not logged in */}
            {!user && (
              <div className="rounded-2xl border border-[#10B981]/30 bg-[#10B981]/[0.07] p-5 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-[#047857] dark:text-[#10B981]">
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.6} />
                  <span>
                    {isAr
                      ? "اربط هذه التذكرة بحسابك"
                      : "Link This Ticket to an Account"}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-zinc-700 dark:text-[#CBD5E1]">
                  {isAr
                    ? "أنشئ حساباً في ثوانٍ لربط هذه التذكرة تلقائياً بملفك الشخصي ومتابعة جميع طلباتك من أي جهاز."
                    : "Sign up in seconds to automatically link this ticket to your dashboard and track all requests across devices."}
                </p>
                <Button asChild variant="primary" size="sm" className="w-full">
                  <Link href={`/auth?mode=signup&link=${ticket.trackingCode}`}>
                    <UserPlus className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>
                      {isAr ? "إنشاء حساب وربط التذكرة" : "Sign Up & Link Ticket"}
                    </span>
                  </Link>
                </Button>
              </div>
            )}

            <Button asChild variant="secondary" size="md" className="w-full">
              <a
                href={`https://wa.me/966501234567?text=${encodeURIComponent(
                  `Ticket ${ticket.trackingCode} - ${ticket.company}`
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="h-4 w-4 text-[#10B981]" strokeWidth={1.6} />
                <span>{isAr ? "متابعة سريعة عبر واتساب" : "Fast-Track on WhatsApp"}</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
