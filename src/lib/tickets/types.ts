import type { Locale } from "@/lib/i18n/translations";

export type UserRole = "USER" | "ADMIN";

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  role: UserRole;
  createdAt: number;
}

export type TicketStatus =
  | "open"
  | "in_progress"
  | "waiting_customer"
  | "resolved";

export type TicketPriority = "low" | "medium" | "high" | "urgent";

export type MessageSenderRole = "USER" | "GUEST" | "ADMIN" | "SYSTEM";

export type ActivityEventType =
  | "created"
  | "status_changed"
  | "priority_changed"
  | "assignee_changed"
  | "notes_updated"
  | "account_linked"
  | "archived"
  | "restored"
  | "client_closed";

export interface TicketActivityEvent {
  id: string;
  ticketId: string;
  type: ActivityEventType;
  actorRole: "ADMIN" | "USER" | "GUEST" | "SYSTEM";
  actorName: string;
  summaryAr: string;
  summaryEn: string;
  createdAt: number;
}

export interface TicketAttachment {
  name: string;
  type: string;
  size: number;
  dataUrl: string;
}

export interface TicketRecord {
  id: string; // Human-readable tracking code e.g. TCK-84920
  trackingCode: string;
  accessToken: string;
  userId: string | null;
  requesterType: "USER" | "GUEST";
  title: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  brief: string;
  status: TicketStatus;
  priority: TicketPriority;
  assignee?: string;
  archived?: boolean;
  internalNotes: string;
  createdAt: number;
  updatedAt: number;
  lastMessageAt: number;
  lastMessagePreview: string;
  unreadForAdmin: number;
  unreadForClient: number;
}

export interface TicketMessage {
  id: string;
  ticketId: string;
  senderRole: MessageSenderRole;
  senderName: string;
  text: string;
  attachment?: TicketAttachment;
  createdAt: number;
}

export interface SavedClientTicketRef {
  id: string;
  accessToken: string;
  title: string;
  company: string;
  service: string;
  email: string;
  createdAt: number;
}

export interface CreateTicketInput {
  userId?: string | null;
  title: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  priority?: TicketPriority;
  brief: string;
  lang: Locale;
}

export const JIRA_COLUMNS: TicketStatus[] = [
  "open",
  "in_progress",
  "waiting_customer",
  "resolved",
];

export const ENGINEERING_ASSIGNEES = [
  "م. فهد السبيعي (Principal Architect)",
  "م. طارق الحربي (ERP / Backend)",
  "م. ريم العتيبي (AI / RAG Lead)",
  "م. عمر الغامدي (GIS & Mobile)",
];

export const TICKET_STATUS_META: Record<
  TicketStatus,
  {
    ar: string;
    en: string;
    shortAr: string;
    shortEn: string;
    step: number;
    dotClass: string;
    badgeClass: string;
  }
> = {
  open: {
    ar: "مفتوحة · قيد الانتظار",
    en: "Open / To Do",
    shortAr: "مفتوحة",
    shortEn: "Open",
    step: 1,
    dotClass: "bg-sky-500",
    badgeClass:
      "border-sky-500/35 bg-sky-500/12 text-sky-700 dark:text-sky-300",
  },
  in_progress: {
    ar: "قيد التنفيذ والمراجعة",
    en: "In Progress",
    shortAr: "قيد التنفيذ",
    shortEn: "In Progress",
    step: 2,
    dotClass: "bg-amber-500",
    badgeClass:
      "border-amber-500/35 bg-amber-500/12 text-amber-700 dark:text-amber-300",
  },
  waiting_customer: {
    ar: "بانتظار رد العميل",
    en: "Waiting for Customer",
    shortAr: "بانتظار العميل",
    shortEn: "Waiting",
    step: 3,
    dotClass: "bg-violet-500",
    badgeClass:
      "border-violet-500/35 bg-violet-500/12 text-violet-700 dark:text-violet-300",
  },
  resolved: {
    ar: "تم الحل / مغلقة",
    en: "Resolved / Closed",
    shortAr: "تم الحل",
    shortEn: "Resolved",
    step: 4,
    dotClass: "bg-[#10B981]",
    badgeClass:
      "border-[#10B981]/40 bg-[#10B981]/15 text-[#047857] dark:text-[#10B981]",
  },
};

export const PRIORITY_META: Record<
  TicketPriority,
  {
    ar: string;
    en: string;
    badgeClass: string;
  }
> = {
  low: {
    ar: "منخفضة",
    en: "Low",
    badgeClass:
      "border-zinc-400/30 bg-zinc-500/10 text-zinc-600 dark:text-zinc-400",
  },
  medium: {
    ar: "متوسطة",
    en: "Medium",
    badgeClass:
      "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
  high: {
    ar: "عالية",
    en: "High",
    badgeClass:
      "border-amber-500/35 bg-amber-500/12 text-amber-700 dark:text-amber-300",
  },
  urgent: {
    ar: "عاجلة",
    en: "Urgent",
    badgeClass:
      "border-red-500/40 bg-red-500/12 text-red-600 dark:text-red-400",
  },
};

export const SERVICE_LABELS: Record<string, { ar: string; en: string }> = {
  apps: { ar: "منصة ويب / تطبيق جوال", en: "Web Platform / Mobile App" },
  erp: { ar: "نظام ERP / SaaS مؤسسي", en: "Enterprise ERP / SaaS" },
  ai: { ar: "ذكاء اصطناعي وأتمتة", en: "AI Agents & Automation" },
  gis: { ar: "أنظمة مكانية وخرائط GIS", en: "GIS & Spatial Systems" },
  consulting: { ar: "استشارة ومراجعة معمارية", en: "Architecture Review" },
};
