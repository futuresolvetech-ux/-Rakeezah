"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Kanban,
  List,
  Search,
  Lock,
  LogOut,
  GripVertical,
  MessageSquare,
  Calendar,
  User,
  UserX,
  Plus,
  ShieldAlert,
  Loader2,
  Archive,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { BorderBeamSvg } from "@/components/ui/BorderBeamSvg";
import { JiraTicketDrawer } from "@/components/admin/JiraTicketDrawer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import {
  subscribeAllTickets,
  updateTicketStatus,
  getRealtimeBackendMode,
} from "@/lib/tickets/ticketStore";
import {
  JIRA_COLUMNS,
  PRIORITY_META,
  TICKET_STATUS_META,
  type TicketPriority,
  type TicketRecord,
  type TicketStatus,
} from "@/lib/tickets/types";
import { cn } from "@/lib/utils";

type ViewMode = "board" | "list";

export function AdminDashboardClient() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const { user, loading: authLoading, isAdmin, signIn, signOut } = useAuth();
  const backendMode = getRealtimeBackendMode();

  // Admin Login Form state (RBAC gate)
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);

  // Jira Board state
  const [tickets, setTickets] = useState<TicketRecord[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>("board");
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<"all" | TicketPriority>("all");
  const [requesterFilter, setRequesterFilter] = useState<"all" | "USER" | "GUEST">("all");
  const [archiveFilter, setArchiveFilter] = useState<"active" | "archived">("active");
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

  // Drag-and-Drop state
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<TicketStatus | null>(null);

  useEffect(() => {
    if (!isAdmin) return;
    return subscribeAllTickets((list) => {
      setTickets(list);
    });
  }, [isAdmin]);

  const archivedCount = useMemo(
    () => tickets.filter((t) => Boolean(t.archived)).length,
    [tickets]
  );

  const filteredTickets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tickets.filter((t) => {
      const isArchived = Boolean(t.archived);
      if (archiveFilter === "active" && isArchived) return false;
      if (archiveFilter === "archived" && !isArchived) return false;
      if (priorityFilter !== "all" && t.priority !== priorityFilter) return false;
      if (requesterFilter !== "all" && t.requesterType !== requesterFilter)
        return false;
      if (!q) return true;
      return (
        t.trackingCode.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q) ||
        t.company.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.email.toLowerCase().includes(q) ||
        (t.assignee ?? "").toLowerCase().includes(q)
      );
    });
  }, [tickets, searchQuery, priorityFilter, requesterFilter, archiveFilter]);

  const activeTicket = useMemo(
    () => tickets.find((t) => t.id === selectedTicketId) ?? null,
    [tickets, selectedTicketId]
  );

  const totalUnread = useMemo(
    () => tickets.reduce((sum, t) => sum + (t.unreadForAdmin || 0), 0),
    [tickets]
  );

  const handleAdminSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginBusy(true);
    try {
      const res = await signIn(loginEmail, loginPass);
      if (res.user.role !== "ADMIN") {
        setLoginError(
          isAr
            ? "هذا الحساب لا يملك صلاحية ADMIN. يرجى تسجيل الدخول بحساب الإدارة."
            : "This account does not have ADMIN role privileges."
        );
      }
    } catch {
      setLoginError(
        isAr
          ? "بيانات الدخول غير صحيحة."
          : "Invalid admin email or password."
      );
    } finally {
      setLoginBusy(false);
    }
  };

  const handleDropOnColumn = async (targetStatus: TicketStatus) => {
    setDragOverColumn(null);
    if (!draggingId) return;
    const dragged = tickets.find((t) => t.id === draggingId);
    setDraggingId(null);
    if (!dragged || dragged.status === targetStatus) return;
    await updateTicketStatus(
      dragged.id,
      targetStatus,
      lang,
      user?.name || "إدارة ركيزة"
    );
  };

  if (authLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center pt-28">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-zinc-300 border-t-[#10B981] dark:border-white/10" />
      </div>
    );
  }

  /* ---------------- Strict RBAC Gate (ADMIN Role Only) ---------------- */
  if (!user || !isAdmin) {
    return (
      <div className="mx-auto max-w-md px-4 pt-36 pb-24">
        <div className="arch-glass-card relative rounded-3xl p-7 sm:p-8">
          <BorderBeamSvg rx={23} />
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#10B981]/30 bg-[#10B981]/12 text-[#059669] dark:text-[#10B981]">
              {user ? (
                <ShieldAlert className="h-6 w-6 text-amber-500" strokeWidth={1.6} />
              ) : (
                <Lock className="h-5 w-5" strokeWidth={1.6} />
              )}
            </div>
            <h1 className="mt-4 text-2xl font-bold text-[#09090B] dark:text-[#F8FAFC]">
              {isAr ? "لوحة إدارة التذاكر (Jira Desk)" : "Admin Jira Ticket Board"}
            </h1>
            <p className="mt-1.5 text-xs text-zinc-600 dark:text-[#94A3B8]">
              {user
                ? isAr
                  ? `أنت مسجل حالياً كعميل (${user.email}). هذه الصفحة محمية لصلاحية ADMIN فقط.`
                  : `Signed in as USER (${user.email}). This workspace requires the ADMIN role.`
                : isAr
                ? "مسار محمي بنظام الصلاحيات (RBAC) — سجل الدخول بحساب ADMIN للمتابعة."
                : "Role-Based Access Protected (RBAC) — sign in with an ADMIN account."}
            </p>
          </div>

          <form onSubmit={handleAdminSignIn} className="space-y-3.5">
            <Input
              type="email"
              dir="ltr"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="admin@rakeezah.sa"
            />
            <Input
              type="password"
              dir="ltr"
              value={loginPass}
              onChange={(e) => setLoginPass(e.target.value)}
              placeholder="••••••••"
            />
            {loginError && (
              <p className="text-center text-xs text-red-500 dark:text-red-400">
                {loginError}
              </p>
            )}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={loginBusy}
              className="w-full"
            >
              {loginBusy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <span>{isAr ? "تسجيل الدخول" : "Sign In"}</span>
              )}
            </Button>
          </form>
        </div>
      </div>
    );
  }

  /* ---------------- Jira-Style Admin Workspace ---------------- */
  return (
    <div className="bg-transparent pt-28 pb-20 sm:pt-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Workspace Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-extrabold text-[#09090B] dark:text-[#F8FAFC] sm:text-3xl">
                {isAr ? "لوحة إدارة التذاكر (Jira Workspace)" : "Jira Ticket Management Board"}
              </h1>
              <Badge variant="accent">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
                {backendMode === "firebase" ? "FIREBASE CLOUD" : "REALTIME SYNC"}
              </Badge>
              {totalUnread > 0 && (
                <span className="rounded-full bg-[#10B981] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#052E16]">
                  {totalUnread} {isAr ? "رسائل جديدة" : "UNREAD"}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-zinc-600 dark:text-[#94A3B8]">
              {isAr
                ? "اسحب وأفلت التذاكر بين الأعمدة لتحديث حالتها لحظياً لدى العميل، أو اضغط على أي تذكرة لفتح التفاصيل والشات المباشر."
                : "Drag & drop cards across columns to sync status instantly to the customer, or click any card to open the detail drawer & 1-to-1 chat."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Kanban vs List View Switcher */}
            <div className="inline-flex items-center rounded-xl border border-zinc-950/10 bg-white/85 p-1 dark:border-white/[0.09] dark:bg-[#111114]">
              <button
                type="button"
                onClick={() => setViewMode("board")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                  viewMode === "board"
                    ? "bg-[#10B981] text-[#052E16]"
                    : "text-zinc-600 hover:text-[#09090B] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                )}
              >
                <Kanban className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{isAr ? "لوحة Kanban" : "Board"}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                  viewMode === "list"
                    ? "bg-[#10B981] text-[#052E16]"
                    : "text-zinc-600 hover:text-[#09090B] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                )}
              >
                <List className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{isAr ? "قائمة Backlog" : "List"}</span>
              </button>
            </div>

            <Button asChild variant="secondary" size="sm">
              <Link href="/contact">
                <Plus className="h-3.5 w-3.5" />
                <span>{isAr ? "تذكرة جديدة" : "New Ticket"}</span>
              </Link>
            </Button>

            <Button variant="ghost" size="sm" onClick={() => signOut()}>
              <LogOut className="h-4 w-4" strokeWidth={1.5} />
              <span>{isAr ? "خروج" : "Sign Out"}</span>
            </Button>
          </div>
        </div>

        {/* Jira Filter Toolbar */}
        <div className="arch-glass-card flex flex-col gap-3 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
              strokeWidth={1.5}
            />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isAr
                  ? "بحث برقم التذكرة، العنوان، الشركة، أو البريد..."
                  : "Search by TCK-ID, title, company, or email..."
              }
              className="h-10 ps-10"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Priority Filter */}
            <select
              value={priorityFilter}
              onChange={(e) =>
                setPriorityFilter(e.target.value as "all" | TicketPriority)
              }
              className="h-10 rounded-xl border border-zinc-950/10 bg-white px-3 text-xs font-medium text-[#09090B] dark:border-white/[0.1] dark:bg-[#0B0B0E] dark:text-[#F8FAFC]"
            >
              <option value="all">
                {isAr ? "كل الأولويات" : "All Priorities"}
              </option>
              <option value="urgent">{PRIORITY_META.urgent[lang]}</option>
              <option value="high">{PRIORITY_META.high[lang]}</option>
              <option value="medium">{PRIORITY_META.medium[lang]}</option>
              <option value="low">{PRIORITY_META.low[lang]}</option>
            </select>

            {/* Requester Type Filter */}
            <select
              value={requesterFilter}
              onChange={(e) =>
                setRequesterFilter(e.target.value as "all" | "USER" | "GUEST")
              }
              className="h-10 rounded-xl border border-zinc-950/10 bg-white px-3 text-xs font-medium text-[#09090B] dark:border-white/[0.1] dark:bg-[#0B0B0E] dark:text-[#F8FAFC]"
            >
              <option value="all">
                {isAr ? "العملاء + الزوار" : "All Requesters"}
              </option>
              <option value="USER">
                {isAr ? "مستخدم مسجل فقط" : "Registered Users"}
              </option>
              <option value="GUEST">{isAr ? "زوار فقط" : "Guests Only"}</option>
            </select>

            {/* Active vs Archived Filter */}
            <div className="inline-flex items-center rounded-xl border border-zinc-950/10 bg-white p-0.5 dark:border-white/[0.1] dark:bg-[#0B0B0E]">
              <button
                type="button"
                onClick={() => setArchiveFilter("active")}
                className={cn(
                  "rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                  archiveFilter === "active"
                    ? "bg-[#10B981]/15 text-[#047857] dark:text-[#10B981]"
                    : "text-zinc-500 dark:text-[#94A3B8]"
                )}
              >
                {isAr ? "النشطة" : "Active"}
              </button>
              <button
                type="button"
                onClick={() => setArchiveFilter("archived")}
                className={cn(
                  "inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                  archiveFilter === "archived"
                    ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    : "text-zinc-500 dark:text-[#94A3B8]"
                )}
              >
                <Archive className="h-3 w-3" />
                <span>{isAr ? "الأرشيف" : "Archived"}</span>
                {archivedCount > 0 && (
                  <span className="font-mono text-[10px]" dir="ltr">
                    ({archivedCount})
                  </span>
                )}
              </button>
            </div>

            <span className="font-mono text-xs text-zinc-500 dark:text-[#64748B] px-2" dir="ltr">
              {filteredTickets.length} / {tickets.length} ISSUES
            </span>
          </div>
        </div>

        {/* VIEW 1: JIRA KANBAN BOARD (4 Drag-and-Drop Columns) */}
        {viewMode === "board" ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {JIRA_COLUMNS.map((colStatus) => {
              const colMeta = TICKET_STATUS_META[colStatus];
              const colTickets = filteredTickets.filter(
                (t) => t.status === colStatus
              );
              const isDropTarget = dragOverColumn === colStatus;

              return (
                <div
                  key={colStatus}
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (dragOverColumn !== colStatus) setDragOverColumn(colStatus);
                  }}
                  onDragLeave={() => {
                    if (dragOverColumn === colStatus) setDragOverColumn(null);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleDropOnColumn(colStatus);
                  }}
                  className={cn(
                    "flex min-h-[180px] md:min-h-[540px] flex-col rounded-2xl border p-3.5 transition-all duration-200",
                    isDropTarget
                      ? "border-[#10B981] bg-[#10B981]/[0.07] ring-2 ring-[#10B981]/25"
                      : "border-zinc-950/[0.08] bg-zinc-100/65 dark:border-white/[0.07] dark:bg-[#0D0D11]/80"
                  )}
                >
                  {/* Column Header */}
                  <div className="mb-3 flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn("h-2.5 w-2.5 rounded-full", colMeta.dotClass)}
                      />
                      <h2 className="text-xs font-bold uppercase tracking-wide text-[#09090B] dark:text-[#F8FAFC]">
                        {colMeta[lang]}
                      </h2>
                    </div>
                    <span
                      className="rounded-md bg-zinc-200/80 px-2 py-0.5 font-mono text-[11px] font-bold text-zinc-700 dark:bg-white/[0.07] dark:text-[#CBD5E1]"
                      dir="ltr"
                    >
                      {colTickets.length}
                    </span>
                  </div>

                  {/* Draggable Ticket Cards */}
                  <div className="flex-1 space-y-3">
                    {colTickets.map((t) => {
                      const prioMeta = PRIORITY_META[t.priority];
                      return (
                        <div
                          key={t.id}
                          draggable
                          onDragStart={() => setDraggingId(t.id)}
                          onDragEnd={() => {
                            setDraggingId(null);
                            setDragOverColumn(null);
                          }}
                          onClick={() => setSelectedTicketId(t.id)}
                          className={cn(
                            "group cursor-pointer rounded-xl border border-zinc-950/[0.09] bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10B981]/50 hover:shadow-md dark:border-white/[0.08] dark:bg-[#141419] dark:hover:border-[#10B981]/45",
                            draggingId === t.id && "opacity-50 scale-[0.98]"
                          )}
                        >
                          {/* Top Row: ID + Unread Badge + Drag Handle */}
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span
                                className="font-mono text-[11px] font-bold text-[#059669] dark:text-[#10B981]"
                                dir="ltr"
                              >
                                {t.trackingCode}
                              </span>
                              {t.unreadForAdmin > 0 && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981] px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-[#052E16]">
                                  <MessageSquare className="h-2.5 w-2.5" />
                                  {t.unreadForAdmin}
                                </span>
                              )}
                            </div>
                            <GripVertical
                              className="h-4 w-4 text-zinc-400 opacity-50 group-hover:opacity-100"
                              strokeWidth={1.5}
                            />
                          </div>

                          {/* Title */}
                          <h3 className="mt-2.5 line-clamp-2 text-sm font-bold leading-snug text-[#09090B] dark:text-[#F8FAFC] group-hover:text-[#059669] dark:group-hover:text-[#10B981] transition-colors">
                            {t.title}
                          </h3>

                          {/* Priority & Requester Type Badges */}
                          <div className="mt-3 flex flex-wrap items-center gap-1.5">
                            <span
                              className={cn(
                                "rounded-md border px-2 py-0.5 text-[10px] font-semibold",
                                prioMeta.badgeClass
                              )}
                            >
                              {prioMeta[lang]}
                            </span>
                            <span
                              className={cn(
                                "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-medium",
                                t.requesterType === "USER"
                                  ? "border-[#10B981]/30 bg-[#10B981]/10 text-[#047857] dark:text-[#10B981]"
                                  : "border-zinc-300 bg-zinc-100 text-zinc-600 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-[#94A3B8]"
                              )}
                            >
                              {t.requesterType === "USER" ? (
                                <User className="h-2.5 w-2.5" />
                              ) : (
                                <UserX className="h-2.5 w-2.5" />
                              )}
                              <span>
                                {t.requesterType === "USER"
                                  ? isAr
                                    ? "عميل"
                                    : "User"
                                  : isAr
                                  ? "زائر"
                                  : "Guest"}
                              </span>
                            </span>
                          </div>

                          {/* Footer: Requester Company + Assignee + Created Date */}
                          {t.assignee && (
                            <div className="mt-2.5 inline-flex max-w-full items-center gap-1.5 rounded-md border border-[#10B981]/25 bg-[#10B981]/[0.07] px-2 py-0.5 text-[10.5px] font-medium text-[#047857] dark:text-[#10B981]">
                              <UserCheck className="h-3 w-3 shrink-0" />
                              <span className="truncate">{t.assignee}</span>
                            </div>
                          )}

                          <div className="mt-3.5 flex items-center justify-between border-t border-zinc-950/[0.06] dark:border-white/[0.06] pt-2.5 text-[11px] text-zinc-500 dark:text-[#94A3B8]">
                            <span className="truncate max-w-[60%] font-medium">
                              {t.company}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[10px]" dir="ltr">
                              <Calendar className="h-3 w-3" />
                              {new Date(t.createdAt).toLocaleDateString("en-GB", {
                                day: "2-digit",
                                month: "short",
                              })}
                            </span>
                          </div>
                        </div>
                      );
                    })}

                    {colTickets.length === 0 && (
                      <div className="flex h-28 items-center justify-center rounded-xl border border-dashed border-zinc-300 text-xs text-zinc-400 dark:border-white/[0.08] dark:text-[#64748B]">
                        {isAr ? "اسحب تذكرة هنا" : "Drop ticket here"}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* VIEW 2: JIRA LIST / BACKLOG VIEW */
          <div className="arch-glass-card overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead className="border-b border-zinc-950/[0.08] bg-zinc-50/90 text-xs font-semibold text-zinc-500 dark:border-white/[0.08] dark:bg-[#0D0D11] dark:text-[#94A3B8]">
                  <tr>
                    <th className="px-4 py-3.5 text-start">ID</th>
                    <th className="px-4 py-3.5 text-start">
                      {isAr ? "العنوان" : "Summary"}
                    </th>
                    <th className="px-4 py-3.5 text-start">
                      {isAr ? "مقدّم الطلب" : "Requester"}
                    </th>
                    <th className="px-4 py-3.5 text-start">
                      {isAr ? "الأولوية" : "Priority"}
                    </th>
                    <th className="px-4 py-3.5 text-start">
                      {isAr ? "الحالة" : "Status"}
                    </th>
                    <th className="px-4 py-3.5 text-start">
                      {isAr ? "التاريخ" : "Created"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-950/[0.07] dark:divide-white/[0.06]">
                  {filteredTickets.map((t) => {
                    const stMeta = TICKET_STATUS_META[t.status];
                    const prMeta = PRIORITY_META[t.priority];
                    return (
                      <tr
                        key={t.id}
                        onClick={() => setSelectedTicketId(t.id)}
                        className="cursor-pointer transition-colors hover:bg-zinc-50/80 dark:hover:bg-white/[0.025]"
                      >
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span
                              className="font-mono text-xs font-bold text-[#059669] dark:text-[#10B981]"
                              dir="ltr"
                            >
                              {t.trackingCode}
                            </span>
                            {t.unreadForAdmin > 0 && (
                              <span className="rounded-full bg-[#10B981] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#052E16]">
                                {t.unreadForAdmin}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-[#09090B] dark:text-[#F8FAFC]">
                          <div className="max-w-xs truncate">{t.title}</div>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-zinc-600 dark:text-[#CBD5E1]">
                          <div className="font-medium">{t.name}</div>
                          <div className="text-[11px] text-zinc-400">
                            {t.company} ·{" "}
                            {t.requesterType === "USER" ? "USER" : "GUEST"}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <span
                            className={cn(
                              "rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                              prMeta.badgeClass
                            )}
                          >
                            {prMeta[lang]}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                              stMeta.badgeClass
                            )}
                          >
                            <span
                              className={cn("h-1.5 w-1.5 rounded-full", stMeta.dotClass)}
                            />
                            {stMeta[lang]}
                          </span>
                        </td>
                        <td
                          className="px-4 py-3.5 font-mono text-xs text-zinc-500 dark:text-[#94A3B8] whitespace-nowrap"
                          dir="ltr"
                        >
                          {new Date(t.createdAt).toLocaleDateString("en-GB")}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Jira Slide-Over Ticket Detail Drawer + Integrated 1-to-1 Chat */}
      <JiraTicketDrawer
        ticket={activeTicket}
        adminName={user.name}
        onClose={() => setSelectedTicketId(null)}
      />
    </div>
  );
}
