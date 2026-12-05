"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Send,
  Paperclip,
  ExternalLink,
  Save,
  Check,
  Sparkles,
  FileText,
  Download,
  User,
  Mail,
  Phone,
  Building2,
  Briefcase,
  StickyNote,
  UserCheck,
  History,
  Archive,
  ArchiveRestore,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/providers/LanguageProvider";
import {
  subscribeMessages,
  subscribeTicketActivity,
  sendTicketMessage,
  updateTicketStatus,
  updateTicketPriority,
  updateTicketAssignee,
  updateTicketInternalNotes,
  toggleTicketArchive,
  deleteTicketPermanent,
  markTicketRead,
} from "@/lib/tickets/ticketStore";
import {
  readFileAsAttachment,
  formatFileSize,
} from "@/lib/tickets/attachments";
import {
  ENGINEERING_ASSIGNEES,
  JIRA_COLUMNS,
  PRIORITY_META,
  SERVICE_LABELS,
  TICKET_STATUS_META,
  type TicketActivityEvent,
  type TicketAttachment,
  type TicketMessage,
  type TicketPriority,
  type TicketRecord,
  type TicketStatus,
} from "@/lib/tickets/types";
import { cn } from "@/lib/utils";

interface JiraTicketDrawerProps {
  ticket: TicketRecord | null;
  adminName: string;
  onClose: () => void;
}

const QUICK_REPLIES = {
  ar: [
    "مرحباً بك في ركيزة! استلمنا التذكرة وجاري المراجعة الهندسية. هل يناسبك اجتماع اليوم الساعة 2 ظهراً؟",
    "تم تجهيز اتفاقية عدم الإفصاح (Mutual NDA) وإرسالها للاعتماد.",
    "تم إرسال العرض الفني والمالي — بانتظار ردكم الكريم للمتابعة.",
  ],
  en: [
    "Welcome to Rakeezah Tech! We received your ticket and started review. Are you free for a quick call today at 2 PM KSA?",
    "Mutual NDA has been prepared and shared for signature.",
    "Technical RFC & milestone proposal sent — waiting for your confirmation.",
  ],
};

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

export function JiraTicketDrawer({
  ticket,
  adminName,
  onClose,
}: JiraTicketDrawerProps) {
  const { lang, dir } = useLanguage();
  const isAr = lang === "ar";
  const [messages, setMessages] = useState<TicketMessage[]>([]);
  const [activity, setActivity] = useState<TicketActivityEvent[]>([]);
  const [replyText, setReplyText] = useState("");
  const [attachment, setAttachment] = useState<TicketAttachment | null>(null);
  const [attachError, setAttachError] = useState("");
  const [sending, setSending] = useState(false);

  const [notesDraft, setNotesDraft] = useState("");
  const [notesSaved, setNotesSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [mobileTab, setMobileTab] = useState<"chat" | "details">("chat");

  const fileRef = useRef<HTMLInputElement | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Sync messages, activity log & mark read when ticket opens
  const ticketId = ticket?.id ?? null;
  const ticketNotes = ticket?.internalNotes ?? "";

  useEffect(() => {
    if (!ticketId) return;
    const unsubMsgs = subscribeMessages(ticketId, setMessages);
    const unsubAct = subscribeTicketActivity(ticketId, setActivity);
    markTicketRead(ticketId, "admin").catch(() => {});

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unsubMsgs();
      unsubAct();
      window.removeEventListener("keydown", onKey);
    };
  }, [ticketId, onClose]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, ticketId]);

  const activeNotesValue =
    notesDraft !== "" || notesSaved ? notesDraft : ticketNotes;

  const handleSaveNotes = async () => {
    if (!ticket) return;
    await updateTicketInternalNotes(ticket.id, activeNotesValue, adminName);
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 1800);
  };

  const handleDeletePermanent = async () => {
    if (!ticket || deleting) return;
    setDeleting(true);
    try {
      await deleteTicketPermanent(ticket.id);
      setConfirmDelete(false);
      onClose();
    } finally {
      setDeleting(false);
    }
  };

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
            ? "الحد الأقصى للملفات 650 كيلوبايت (الصور تُضغط تلقائياً)."
            : "Max file size is 650 KB (images are auto-compressed)."
          : isAr
          ? "تعذر قراءة الملف."
          : "Could not read file."
      );
    } finally {
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticket || (!replyText.trim() && !attachment) || sending) return;
    setSending(true);
    try {
      await sendTicketMessage(ticket.id, {
        senderRole: "ADMIN",
        senderName: adminName,
        text: replyText,
        attachment: attachment ?? undefined,
      });
      setReplyText("");
      setAttachment(null);
    } finally {
      setSending(false);
    }
  };

  const slideOffset = dir === "rtl" ? "-100%" : "100%";

  return (
    <AnimatePresence>
      {ticket && (
        <div
          className="fixed inset-0 z-[60] flex justify-end"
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

          <motion.aside
            initial={{ x: slideOffset }}
            animate={{ x: 0 }}
            exit={{ x: slideOffset }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-[100dvh] w-full max-w-5xl flex-col border-s border-zinc-950/10 bg-[#FAFAFA] dark:border-white/[0.1] dark:bg-[#0B0B0E] shadow-2xl"
          >
            {/* Top Jira Issue Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-950/[0.08] bg-white px-5 py-4 dark:border-white/[0.08] dark:bg-[#09090B] sm:px-6">
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <span
                  className="rounded-md border border-[#10B981]/30 bg-[#10B981]/12 px-2.5 py-1 font-mono text-xs font-bold text-[#047857] dark:text-[#10B981]"
                  dir="ltr"
                >
                  {ticket.trackingCode}
                </span>
                <Badge variant="mono">
                  {ticket.requesterType === "USER"
                    ? isAr
                      ? "مستخدم مسجل"
                      : "REGISTERED USER"
                    : isAr
                    ? "زائر"
                    : "GUEST"}
                </Badge>
                <span className="truncate text-sm font-bold text-[#09090B] dark:text-[#F8FAFC]">
                  {ticket.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Button asChild variant="secondary" size="sm">
                  <Link href={`/tickets/${ticket.trackingCode}`} target="_blank">
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{isAr ? "عرض صفحة العميل" : "Client Page"}</span>
                  </Link>
                </Button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-950/10 bg-zinc-50 text-zinc-600 hover:text-[#09090B] dark:border-white/[0.1] dark:bg-[#141418] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
            </div>

            {/* Mobile Tab Switcher (Chat vs Details) */}
            <div className="grid grid-cols-2 border-b border-zinc-950/[0.08] bg-zinc-50 p-1.5 dark:border-white/[0.08] dark:bg-[#0E0E12] lg:hidden">
              <button
                type="button"
                onClick={() => setMobileTab("chat")}
                className={cn(
                  "rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer",
                  mobileTab === "chat"
                    ? "bg-[#10B981] text-[#052E16]"
                    : "text-zinc-600 dark:text-[#94A3B8]"
                )}
              >
                {isAr ? "المحادثة المباشرة" : "Live Chat"}
              </button>
              <button
                type="button"
                onClick={() => setMobileTab("details")}
                className={cn(
                  "rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer",
                  mobileTab === "details"
                    ? "bg-[#10B981] text-[#052E16]"
                    : "text-zinc-600 dark:text-[#94A3B8]"
                )}
              >
                {isAr ? "تفاصيل التذكرة" : "Ticket Details"}
              </button>
            </div>

            {/* Split Body: Left/Start = Chat Thread (7 cols), Right/End = Jira Fields & Internal Notes (5 cols) */}
            <div className="grid flex-1 min-h-0 grid-cols-1 overflow-hidden lg:grid-cols-12">
              {/* Dedicated 1-to-1 Chat Thread */}
              <div
                className={cn(
                  "min-h-0 flex-col overflow-hidden border-b border-zinc-950/[0.08] lg:col-span-7 lg:flex lg:border-b-0 lg:border-e dark:border-white/[0.08]",
                  mobileTab === "chat" ? "flex" : "hidden"
                )}
              >
                <div className="flex items-center justify-between border-b border-zinc-950/[0.07] bg-zinc-50/70 px-5 py-3 text-xs font-semibold text-zinc-600 dark:border-white/[0.07] dark:bg-[#0E0E12] dark:text-[#94A3B8]">
                  <span>
                    {isAr
                      ? `المحادثة المباشرة مع ${ticket.name}`
                      : `Direct Thread with ${ticket.name}`}
                  </span>
                  <span className="font-mono text-[10px] text-[#10B981]">
                    REALTIME SYNC
                  </span>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3.5">
                  {messages.map((msg) => {
                    if (msg.senderRole === "SYSTEM") {
                      return (
                        <div key={msg.id} className="flex justify-center">
                          <div className="max-w-md rounded-lg border border-[#10B981]/25 bg-[#10B981]/[0.08] px-3 py-1.5 text-center text-[11px] text-[#047857] dark:text-[#A7F3D0]">
                            {msg.text}
                          </div>
                        </div>
                      );
                    }
                    const isAdmin = msg.senderRole === "ADMIN";
                    const isImage = msg.attachment?.type.startsWith("image/");
                    return (
                      <div
                        key={msg.id}
                        className={cn(
                          "flex flex-col",
                          isAdmin ? "items-start" : "items-end"
                        )}
                      >
                        <div className="mb-1 flex items-center gap-2 px-1 text-[10.5px] text-zinc-500 dark:text-[#64748B]">
                          <span className="font-semibold text-zinc-700 dark:text-[#CBD5E1]">
                            {msg.senderName}
                          </span>
                          <span className="font-mono" dir="ltr">
                            {formatTime(msg.createdAt, lang)}
                          </span>
                        </div>

                        <div
                          className={cn(
                            "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed space-y-2",
                            isAdmin
                              ? "rounded-ts-sm bg-[#10B981] text-[#052E16] font-medium"
                              : "rounded-te-sm border border-zinc-950/10 bg-white text-[#09090B] dark:border-white/[0.1] dark:bg-[#16161C] dark:text-[#F8FAFC]"
                          )}
                        >
                          {msg.text && (
                            <p className="whitespace-pre-wrap">{msg.text}</p>
                          )}
                          {msg.attachment &&
                            (isImage ? (
                              <a
                                href={msg.attachment.dataUrl}
                                download={msg.attachment.name}
                                className="block overflow-hidden rounded-xl border border-black/15"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={msg.attachment.dataUrl}
                                  alt={msg.attachment.name}
                                  className="max-h-52 w-auto object-contain bg-black/20"
                                />
                              </a>
                            ) : (
                              <a
                                href={msg.attachment.dataUrl}
                                download={msg.attachment.name}
                                className="inline-flex items-center gap-2 rounded-lg border border-black/15 bg-black/5 px-2.5 py-1.5 text-xs"
                              >
                                <FileText className="h-3.5 w-3.5" />
                                <span dir="ltr">{msg.attachment.name}</span>
                                <span className="font-mono text-[10px]" dir="ltr">
                                  ({formatFileSize(msg.attachment.size)})
                                </span>
                                <Download className="h-3 w-3" />
                              </a>
                            ))}
                        </div>
                      </div>
                    );
                  })}
                  <div ref={chatEndRef} />
                </div>

                {/* Quick Replies + Composer */}
                <div className="border-t border-zinc-950/[0.08] bg-white p-3.5 dark:border-white/[0.08] dark:bg-[#09090B] space-y-2.5">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                    {QUICK_REPLIES[lang].map((tpl, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setReplyText(tpl)}
                        className="shrink-0 rounded-full border border-zinc-950/10 bg-zinc-50 px-2.5 py-1 text-[11px] text-zinc-600 hover:border-[#10B981] hover:text-[#059669] dark:border-white/[0.08] dark:bg-[#141418] dark:text-[#94A3B8] dark:hover:text-[#10B981] cursor-pointer"
                      >
                        {isAr
                          ? i === 0
                            ? "ترحيب + موعد"
                            : i === 1
                            ? "جاهزية NDA"
                            : "إرسال العرض"
                          : i === 0
                          ? "Welcome + Call"
                          : i === 1
                          ? "NDA Ready"
                          : "Proposal Sent"}
                      </button>
                    ))}
                  </div>

                  {attachment && (
                    <div className="flex items-center justify-between rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1.5 text-xs">
                      <span className="truncate font-mono" dir="ltr">
                        📎 {attachment.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAttachment(null)}
                        className="cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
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
                      ref={fileRef}
                      type="file"
                      accept="image/*,.pdf,.doc,.docx,.txt"
                      onChange={handleFilePick}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-950/12 bg-zinc-50 text-zinc-600 hover:border-[#10B981] dark:border-white/[0.1] dark:bg-[#121216] dark:text-[#94A3B8] cursor-pointer"
                    >
                      <Paperclip className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                    <input
                      type="text"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={
                        isAr ? "اكتب رد الإدارة للعميل..." : "Reply directly to requester..."
                      }
                      className="h-10 min-w-0 flex-1 rounded-xl border border-zinc-950/12 bg-zinc-50 px-3.5 text-base sm:text-sm text-[#09090B] focus:border-[#10B981] focus:outline-none dark:border-white/[0.1] dark:bg-[#121216] dark:text-[#F8FAFC]"
                    />
                    <Button
                      type="submit"
                      variant="primary"
                      size="sm"
                      disabled={(!replyText.trim() && !attachment) || sending}
                      className="h-10 px-3.5 sm:px-4 shrink-0"
                    >
                      <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span className="hidden sm:inline">{isAr ? "إرسال" : "Send"}</span>
                    </Button>
                  </form>
                </div>
              </div>

              {/* Right/End Jira Inspector Pane: Status, Priority, Requester Details & Internal Notes */}
              <div
                className={cn(
                  "min-h-0 overflow-y-auto bg-white/70 p-5 dark:bg-[#0D0D11] lg:col-span-5 lg:block space-y-5",
                  mobileTab === "details" ? "block" : "hidden"
                )}
              >
                {/* Status Dropdown */}
                <div className="space-y-1.5">
                  <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#64748B]">
                    {isAr ? "الحالة (تحديث فوري للعميل)" : "Status (Live Sync)"}
                  </label>
                  <select
                    value={ticket.status}
                    onChange={(e) =>
                      updateTicketStatus(
                        ticket.id,
                        e.target.value as TicketStatus,
                        lang,
                        adminName
                      )
                    }
                    className="h-10 w-full rounded-xl border border-zinc-950/12 bg-white px-3 text-base sm:text-sm font-semibold text-[#09090B] focus:border-[#10B981] focus:outline-none dark:border-white/[0.1] dark:bg-[#141418] dark:text-[#F8FAFC]"
                  >
                    {JIRA_COLUMNS.map((st) => (
                      <option key={st} value={st}>
                        {TICKET_STATUS_META[st][lang]}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Assignee Selector */}
                <div className="space-y-1.5">
                  <label className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#64748B]">
                    <UserCheck className="h-3.5 w-3.5 text-[#10B981]" />
                    <span>{isAr ? "المهندس المسؤول (Assignee)" : "Assigned Engineer"}</span>
                  </label>
                  <select
                    value={ticket.assignee ?? ""}
                    onChange={(e) =>
                      updateTicketAssignee(ticket.id, e.target.value, adminName)
                    }
                    className="h-10 w-full rounded-xl border border-zinc-950/12 bg-white px-3 text-base sm:text-sm font-medium text-[#09090B] focus:border-[#10B981] focus:outline-none dark:border-white/[0.1] dark:bg-[#141418] dark:text-[#F8FAFC]"
                  >
                    <option value="">
                      {isAr ? "— غير معيّن بعد —" : "— Unassigned —"}
                    </option>
                    {ENGINEERING_ASSIGNEES.map((eng) => (
                      <option key={eng} value={eng}>
                        {eng}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Priority Selector */}
                <div className="space-y-1.5">
                  <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#64748B]">
                    {isAr ? "الأولوية (Priority)" : "Priority"}
                  </label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(["low", "medium", "high", "urgent"] as TicketPriority[]).map(
                      (p) => {
                        const active = ticket.priority === p;
                        return (
                          <button
                            key={p}
                            type="button"
                            onClick={() => updateTicketPriority(ticket.id, p, adminName)}
                            className={cn(
                              "rounded-lg border py-1.5 text-[11px] font-semibold transition-all cursor-pointer",
                              active
                                ? PRIORITY_META[p].badgeClass
                                : "border-zinc-950/10 bg-zinc-50 text-zinc-500 dark:border-white/[0.08] dark:bg-[#141418] dark:text-[#94A3B8]"
                            )}
                          >
                            {PRIORITY_META[p][lang]}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                {/* Requester Details */}
                <div className="rounded-2xl border border-zinc-950/[0.08] bg-zinc-50/80 p-4 dark:border-white/[0.08] dark:bg-[#121216] space-y-2.5 text-xs">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#64748B]">
                    {isAr ? "بيانات مقدّم الطلب" : "Requester Info"}
                  </div>
                  <div className="flex items-center gap-2 text-[#09090B] dark:text-[#F8FAFC]">
                    <User className="h-3.5 w-3.5 text-[#10B981]" />
                    <span className="font-semibold">{ticket.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-600 dark:text-[#CBD5E1]">
                    <Building2 className="h-3.5 w-3.5 text-[#10B981]" />
                    <span>{ticket.company}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-zinc-600 dark:text-[#CBD5E1]" dir="ltr">
                    <Mail className="h-3.5 w-3.5 text-[#10B981]" />
                    <span>{ticket.email}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-zinc-600 dark:text-[#CBD5E1]" dir="ltr">
                    <Phone className="h-3.5 w-3.5 text-[#10B981]" />
                    <span>+966 {ticket.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-600 dark:text-[#CBD5E1]">
                    <Briefcase className="h-3.5 w-3.5 text-[#10B981]" />
                    <span>
                      {SERVICE_LABELS[ticket.service]?.[lang] ?? ticket.service} ·{" "}
                      <strong>{ticket.budget}</strong>
                    </span>
                  </div>
                </div>

                {/* Ticket Description */}
                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#64748B]">
                    {isAr ? "وصف الطلب" : "Description"}
                  </div>
                  <p className="rounded-xl border border-zinc-950/[0.08] bg-zinc-50/80 p-3.5 text-xs leading-relaxed text-zinc-700 dark:border-white/[0.08] dark:bg-[#121216] dark:text-[#CBD5E1]">
                    {ticket.brief}
                  </p>
                </div>

                {/* Private Internal Admin Notes */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      <StickyNote className="h-3.5 w-3.5" />
                      <span>
                        {isAr ? "ملاحظات داخلية (للإدارة فقط)" : "Internal Admin Notes"}
                      </span>
                    </label>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={handleSaveNotes}
                      className="h-7 px-2.5 text-[11px]"
                    >
                      {notesSaved ? (
                        <>
                          <Check className="h-3 w-3 text-[#10B981]" />
                          <span>{isAr ? "تم الحفظ" : "Saved"}</span>
                        </>
                      ) : (
                        <>
                          <Save className="h-3 w-3" />
                          <span>{isAr ? "حفظ" : "Save"}</span>
                        </>
                      )}
                    </Button>
                  </div>
                  <Textarea
                    rows={3}
                    value={activeNotesValue}
                    onChange={(e) => {
                      setNotesDraft(e.target.value);
                      setNotesSaved(false);
                    }}
                    placeholder={
                      isAr
                        ? "أضف ملاحظات معمارية أو تسعير داخلي (لن تظهر للعميل)..."
                        : "Private engineering or commercial notes (hidden from customer)..."
                    }
                    className="min-h-[84px] text-xs"
                  />
                </div>

                {/* Live Activity / Audit Log Timeline */}
                <div className="space-y-2.5 border-t border-zinc-950/[0.08] dark:border-white/[0.08] pt-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#94A3B8]">
                      <History className="h-3.5 w-3.5 text-[#10B981]" />
                      <span>{isAr ? "سجل النشاط (Activity Log)" : "Audit Activity Log"}</span>
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400 dark:text-[#64748B]" dir="ltr">
                      {activity.length} EVENTS
                    </span>
                  </div>

                  {activity.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-zinc-300 px-3 py-2.5 text-[11px] text-zinc-500 dark:border-white/[0.08] dark:text-[#64748B]">
                      {isAr ? "لا توجد أحداث مسجّلة بعد." : "No audit events recorded yet."}
                    </p>
                  ) : (
                    <div className="max-h-48 overflow-y-auto space-y-2 pe-1">
                      {activity.map((ev) => (
                        <div
                          key={ev.id}
                          className="rounded-xl border border-zinc-950/[0.07] bg-zinc-50/80 px-3 py-2 text-[11px] dark:border-white/[0.07] dark:bg-[#121216]"
                        >
                          <div className="flex items-center justify-between gap-2 text-[10px] text-zinc-500 dark:text-[#64748B]">
                            <span className="font-semibold text-zinc-700 dark:text-[#CBD5E1] truncate">
                              {ev.actorName}
                            </span>
                            <span className="font-mono shrink-0" dir="ltr">
                              {formatTime(ev.createdAt, lang)}
                            </span>
                          </div>
                          <p className="mt-0.5 text-zinc-700 dark:text-[#94A3B8] leading-snug">
                            {isAr ? ev.summaryAr : ev.summaryEn}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Admin Archive & Delete Controls */}
                <div className="space-y-2.5 border-t border-zinc-950/[0.08] dark:border-white/[0.08] pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() =>
                        toggleTicketArchive(
                          ticket.id,
                          !ticket.archived,
                          adminName
                        )
                      }
                      className="flex-1"
                    >
                      {ticket.archived ? (
                        <>
                          <ArchiveRestore className="h-3.5 w-3.5 text-[#10B981]" />
                          <span>{isAr ? "استعادة من الأرشيف" : "Restore Ticket"}</span>
                        </>
                      ) : (
                        <>
                          <Archive className="h-3.5 w-3.5 text-amber-500" />
                          <span>{isAr ? "أرشفة التذكرة" : "Archive Ticket"}</span>
                        </>
                      )}
                    </Button>

                    {!confirmDelete && (
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => setConfirmDelete(true)}
                        className="border-red-500/30 text-red-600 hover:border-red-500 hover:bg-red-500/10 dark:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>{isAr ? "حذف" : "Delete"}</span>
                      </Button>
                    )}
                  </div>

                  {confirmDelete && (
                    <div className="rounded-xl border border-red-500/35 bg-red-500/10 p-3 space-y-2">
                      <p className="text-xs font-medium text-red-600 dark:text-red-300">
                        {isAr
                          ? "حذف التذكرة وجميع رسائلها نهائياً؟ لا يمكن التراجع."
                          : "Permanently delete this ticket and all messages? This cannot be undone."}
                      </p>
                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          disabled={deleting}
                          onClick={handleDeletePermanent}
                          className="flex-1 border-red-500 bg-red-600 text-white hover:bg-red-700"
                        >
                          {deleting
                            ? isAr
                              ? "جاري الحذف..."
                              : "Deleting..."
                            : isAr
                            ? "تأكيد الحذف النهائي"
                            : "Confirm Delete"}
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => setConfirmDelete(false)}
                        >
                          {isAr ? "إلغاء" : "Cancel"}
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
