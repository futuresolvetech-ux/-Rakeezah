"use client";

import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  where,
  increment,
} from "firebase/firestore";
import { getFirebaseDb, isFirebaseConfigured } from "@/lib/firebase/client";
import {
  PRIORITY_META,
  TICKET_STATUS_META,
  type ActivityEventType,
  type CreateTicketInput,
  type MessageSenderRole,
  type SavedClientTicketRef,
  type TicketActivityEvent,
  type TicketAttachment,
  type TicketMessage,
  type TicketPriority,
  type TicketRecord,
  type TicketStatus,
} from "@/lib/tickets/types";
import type { Locale } from "@/lib/i18n/translations";

const LOCAL_TICKETS_KEY = "rakeezah_tickets_v2";
const LOCAL_MESSAGES_KEY = "rakeezah_messages_v2";
const LOCAL_ACTIVITY_KEY = "rakeezah_activity_v2";
const MY_TICKETS_KEY = "rakeezah_my_tickets_v2";
const SEEDED_KEY = "rakeezah_tickets_seeded_v2";
const CHANNEL_NAME = "rakeezah_tickets_realtime_v2";

function generateTrackingCode(): string {
  const num = Math.floor(10000 + Math.random() * 90000);
  return `TCK-${num}`;
}

function generateAccessToken(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "").slice(0, 16);
  }
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
}

/* ---------------- Local Fallback Realtime Helpers ---------------- */

function broadcastLocalUpdate() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("rakeezah-tickets-v2-updated"));
  try {
    const ch = new BroadcastChannel(CHANNEL_NAME);
    ch.postMessage({ type: "sync", ts: Date.now() });
    ch.close();
  } catch {
    // Ignore when BroadcastChannel is unavailable
  }
}

function ensureLocalSeed() {
  if (typeof window === "undefined") return;
  try {
    if (window.localStorage.getItem(SEEDED_KEY) === "1") return;
    const existing = window.localStorage.getItem(LOCAL_TICKETS_KEY);
    if (existing && JSON.parse(existing).length > 0) {
      window.localStorage.setItem(SEEDED_KEY, "1");
      return;
    }

    const now = Date.now();
    const seedTickets: TicketRecord[] = [
      {
        id: "TCK-84920",
        trackingCode: "TCK-84920",
        accessToken: "demo84920token01",
        userId: null,
        requesterType: "GUEST",
        title: "تطوير نظام ERP للأساطيل مع ربط ZATCA المرحلة الثانية",
        name: "م. خالد القحطاني",
        email: "khalid@almadar-logistics.sa",
        company: "مجموعة المدار اللوجستية",
        phone: "551234567",
        service: "erp",
        budget: "150 – 400 ألف",
        brief:
          "نحتاج بناء نظام ERP متعدد المستأجرين لإدارة 600 سائق مع تسوية مالية يومية وفوترة إلكترونية ZATCA Phase 2.",
        status: "open",
        priority: "urgent",
        assignee: "م. فهد السبيعي (Principal Architect)",
        archived: false,
        internalNotes: "عميل مؤسسي بالرياض — يُنصح بعرض معمارية أساطيل في الجلسة الأولى.",
        createdAt: now - 1000 * 60 * 55,
        updatedAt: now - 1000 * 60 * 12,
        lastMessageAt: now - 1000 * 60 * 12,
        lastMessagePreview:
          "نحتاج بناء نظام ERP متعدد المستأجرين لإدارة 600 سائق مع ربط ZATCA...",
        unreadForAdmin: 1,
        unreadForClient: 0,
      },
      {
        id: "TCK-73104",
        trackingCode: "TCK-73104",
        accessToken: "demo73104token02",
        userId: "user_demo_sara",
        requesterType: "USER",
        title: "وكيل ذكاء اصطناعي لفرز تذاكر الدعم باللغة العربية (RAG)",
        name: "أ. سارة الدوسري",
        email: "sara@rawdah-care.sa",
        company: "شركة روضة للخدمات الطبية",
        phone: "509876543",
        service: "ai",
        budget: "50 – 150 ألف",
        brief:
          "بناء وكيل RAG عربي معزول داخل سحابتنا الخاصة لفرز تذاكر العملاء والتنبؤ بتجاوز اتفاقيات SLA.",
        status: "in_progress",
        priority: "high",
        assignee: "م. ريم العتيبي (AI / RAG Lead)",
        archived: false,
        internalNotes: "تم توقيع NDA وجاري إعداد الوثيقة المعمارية RFC للعرض يوم الأحد.",
        createdAt: now - 1000 * 60 * 60 * 6,
        updatedAt: now - 1000 * 60 * 35,
        lastMessageAt: now - 1000 * 60 * 35,
        lastMessagePreview: "تم استلام ملف سياسات الدعم الداخلي، وجاري بناء نموذج الفرز الأولي.",
        unreadForAdmin: 0,
        unreadForClient: 1,
      },
      {
        id: "TCK-61842",
        trackingCode: "TCK-61842",
        accessToken: "demo61842token03",
        userId: null,
        requesterType: "GUEST",
        title: "منصة حجوزات مرافق رياضية مع Apple Pay ومدى",
        name: "عبدالله الشمري",
        email: "abdullah@arena-riyadh.sa",
        company: "أرينا الرياض الرياضية",
        phone: "543219876",
        service: "apps",
        budget: "50 – 150 ألف",
        brief:
          "تطبيق جوال ومنصة ويب لحجز 18 ملعب بادل مع تسعير ديناميكي لأوقات الذروة ودفع مقسّم.",
        status: "waiting_customer",
        priority: "medium",
        assignee: "م. عمر الغامدي (GIS & Mobile)",
        archived: false,
        internalNotes: "بانتظار اعتماد العميل على العرض الفني والمالي المرسل.",
        createdAt: now - 1000 * 60 * 60 * 24,
        updatedAt: now - 1000 * 60 * 90,
        lastMessageAt: now - 1000 * 60 * 90,
        lastMessagePreview: "تم إرسال العرض الفني وجدول الدفعات المرحلية — بانتظار اعتمادكم.",
        unreadForAdmin: 0,
        unreadForClient: 1,
      },
    ];

    const seedMessages: Record<string, TicketMessage[]> = {
      "TCK-84920": [
        {
          id: "seed_m1",
          ticketId: "TCK-84920",
          senderRole: "GUEST",
          senderName: "م. خالد القحطاني",
          text: seedTickets[0].brief,
          createdAt: now - 1000 * 60 * 55,
        },
        {
          id: "seed_m2",
          ticketId: "TCK-84920",
          senderRole: "SYSTEM",
          senderName: "نظام ركيزة للتذاكر",
          text: "تم فتح التذكرة TCK-84920 وإحالتها للفريق الهندسي.",
          createdAt: now - 1000 * 60 * 54,
        },
      ],
      "TCK-73104": [
        {
          id: "seed_m3",
          ticketId: "TCK-73104",
          senderRole: "USER",
          senderName: "أ. سارة الدوسري",
          text: seedTickets[1].brief,
          createdAt: now - 1000 * 60 * 60 * 6,
        },
        {
          id: "seed_m4",
          ticketId: "TCK-73104",
          senderRole: "ADMIN",
          senderName: "فريق الحلول — ركيزة",
          text: "تم استلام ملف سياسات الدعم الداخلي، وجاري بناء نموذج الفرز الأولي وإرسال الوثيقة المعمارية قريباً.",
          createdAt: now - 1000 * 60 * 35,
        },
      ],
      "TCK-61842": [
        {
          id: "seed_m5",
          ticketId: "TCK-61842",
          senderRole: "GUEST",
          senderName: "عبدالله الشمري",
          text: seedTickets[2].brief,
          createdAt: now - 1000 * 60 * 60 * 24,
        },
        {
          id: "seed_m6",
          ticketId: "TCK-61842",
          senderRole: "ADMIN",
          senderName: "فريق الحلول — ركيزة",
          text: "تم إرسال العرض الفني وجدول الدفعات المرحلية — بانتظار اعتمادكم لبدء مرحلة التصميم.",
          createdAt: now - 1000 * 60 * 90,
        },
      ],
    };

    const seedActivity: Record<string, TicketActivityEvent[]> = {
      "TCK-84920": [
        {
          id: "seed_a1",
          ticketId: "TCK-84920",
          type: "created",
          actorRole: "GUEST",
          actorName: "م. خالد القحطاني",
          summaryAr: "تم إنشاء التذكرة TCK-84920 (وضع الزائر)",
          summaryEn: "Ticket TCK-84920 created (Guest)",
          createdAt: now - 1000 * 60 * 55,
        },
      ],
      "TCK-73104": [
        {
          id: "seed_a2",
          ticketId: "TCK-73104",
          type: "created",
          actorRole: "USER",
          actorName: "أ. سارة الدوسري",
          summaryAr: "تم إنشاء التذكرة TCK-73104",
          summaryEn: "Ticket TCK-73104 created",
          createdAt: now - 1000 * 60 * 60 * 6,
        },
        {
          id: "seed_a3",
          ticketId: "TCK-73104",
          type: "status_changed",
          actorRole: "ADMIN",
          actorName: "إدارة ركيزة الهندسية",
          summaryAr: "تغيير الحالة إلى: قيد التنفيذ والمراجعة",
          summaryEn: "Status changed to: In Progress",
          createdAt: now - 1000 * 60 * 35,
        },
      ],
      "TCK-61842": [
        {
          id: "seed_a4",
          ticketId: "TCK-61842",
          type: "created",
          actorRole: "GUEST",
          actorName: "عبدالله الشمري",
          summaryAr: "تم إنشاء التذكرة TCK-61842 (وضع الزائر)",
          summaryEn: "Ticket TCK-61842 created (Guest)",
          createdAt: now - 1000 * 60 * 60 * 24,
        },
      ],
    };

    window.localStorage.setItem(LOCAL_TICKETS_KEY, JSON.stringify(seedTickets));
    window.localStorage.setItem(LOCAL_MESSAGES_KEY, JSON.stringify(seedMessages));
    window.localStorage.setItem(LOCAL_ACTIVITY_KEY, JSON.stringify(seedActivity));
    window.localStorage.setItem(SEEDED_KEY, "1");
  } catch {
    // Ignore storage errors
  }
}

function readLocalTickets(): TicketRecord[] {
  if (typeof window === "undefined") return [];
  ensureLocalSeed();
  try {
    const raw = window.localStorage.getItem(LOCAL_TICKETS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as TicketRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalTickets(tickets: TicketRecord[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_TICKETS_KEY, JSON.stringify(tickets));
  } catch {
    // Ignore quota errors
  }
  broadcastLocalUpdate();
}

function readLocalMessages(ticketId: string): TicketMessage[] {
  if (typeof window === "undefined") return [];
  ensureLocalSeed();
  try {
    const raw = window.localStorage.getItem(LOCAL_MESSAGES_KEY);
    if (!raw) return [];
    const map = JSON.parse(raw) as Record<string, TicketMessage[]>;
    return Array.isArray(map[ticketId]) ? map[ticketId] : [];
  } catch {
    return [];
  }
}

function appendLocalMessage(ticketId: string, msg: TicketMessage) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(LOCAL_MESSAGES_KEY);
    const map: Record<string, TicketMessage[]> = raw ? JSON.parse(raw) : {};
    const list = Array.isArray(map[ticketId]) ? map[ticketId] : [];
    map[ticketId] = [...list, msg];
    window.localStorage.setItem(LOCAL_MESSAGES_KEY, JSON.stringify(map));
  } catch {
    // Ignore quota errors
  }
  broadcastLocalUpdate();
}

function readLocalActivity(ticketId: string): TicketActivityEvent[] {
  if (typeof window === "undefined") return [];
  ensureLocalSeed();
  try {
    const raw = window.localStorage.getItem(LOCAL_ACTIVITY_KEY);
    if (!raw) return [];
    const map = JSON.parse(raw) as Record<string, TicketActivityEvent[]>;
    return Array.isArray(map[ticketId]) ? map[ticketId] : [];
  } catch {
    return [];
  }
}

function appendLocalActivity(ticketId: string, event: TicketActivityEvent) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(LOCAL_ACTIVITY_KEY);
    const map: Record<string, TicketActivityEvent[]> = raw ? JSON.parse(raw) : {};
    const list = Array.isArray(map[ticketId]) ? map[ticketId] : [];
    map[ticketId] = [event, ...list];
    window.localStorage.setItem(LOCAL_ACTIVITY_KEY, JSON.stringify(map));
  } catch {
    // Ignore quota errors
  }
  broadcastLocalUpdate();
}

function subscribeLocalEvents(onUpdate: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (e: StorageEvent) => {
    if (
      e.key === LOCAL_TICKETS_KEY ||
      e.key === LOCAL_MESSAGES_KEY ||
      e.key === LOCAL_ACTIVITY_KEY ||
      e.key === MY_TICKETS_KEY
    ) {
      onUpdate();
    }
  };
  window.addEventListener("rakeezah-tickets-v2-updated", onUpdate);
  window.addEventListener("storage", handleStorage);

  let ch: BroadcastChannel | null = null;
  try {
    ch = new BroadcastChannel(CHANNEL_NAME);
    ch.onmessage = () => onUpdate();
  } catch {
    ch = null;
  }

  return () => {
    window.removeEventListener("rakeezah-tickets-v2-updated", onUpdate);
    window.removeEventListener("storage", handleStorage);
    if (ch) ch.close();
  };
}

async function recordActivity(
  ticketId: string,
  payload: {
    type: ActivityEventType;
    actorRole: "ADMIN" | "USER" | "GUEST" | "SYSTEM";
    actorName: string;
    summaryAr: string;
    summaryEn: string;
    createdAt?: number;
  }
): Promise<void> {
  const cleanId = ticketId.trim().toUpperCase();
  const createdAt = payload.createdAt ?? Date.now();
  const db = getFirebaseDb();

  if (db) {
    try {
      await addDoc(collection(db, "tickets", cleanId, "activity"), {
        ticketId: cleanId,
        type: payload.type,
        actorRole: payload.actorRole,
        actorName: payload.actorName,
        summaryAr: payload.summaryAr,
        summaryEn: payload.summaryEn,
        createdAt,
      });
    } catch {
      // Never block primary mutation if audit write fails
    }
    return;
  }

  appendLocalActivity(cleanId, {
    id: `act_${createdAt}_${Math.random().toString(36).slice(2, 6)}`,
    ticketId: cleanId,
    type: payload.type,
    actorRole: payload.actorRole,
    actorName: payload.actorName,
    summaryAr: payload.summaryAr,
    summaryEn: payload.summaryEn,
    createdAt,
  });
}

/* ---------------- Saved Device Ticket Refs (For Guests) ---------------- */

export function saveClientTicketRef(ref: SavedClientTicketRef) {
  if (typeof window === "undefined") return;
  try {
    const existing = getSavedClientTickets();
    const filtered = existing.filter((t) => t.id !== ref.id);
    window.localStorage.setItem(
      MY_TICKETS_KEY,
      JSON.stringify([ref, ...filtered].slice(0, 25))
    );
  } catch {
    // Ignore storage errors
  }
  broadcastLocalUpdate();
}

export function getSavedClientTickets(): SavedClientTicketRef[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(MY_TICKETS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedClientTicketRef[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/* ---------------- Public Realtime API ---------------- */

export function getRealtimeBackendMode(): "firebase" | "local" {
  return isFirebaseConfigured() ? "firebase" : "local";
}

export async function createTicket(input: CreateTicketInput): Promise<TicketRecord> {
  const now = Date.now();
  const trackingCode = generateTrackingCode();
  const accessToken = generateAccessToken();
  const isUser = Boolean(input.userId);
  const cleanEmail = input.email.trim().toLowerCase();

  const welcomeText =
    input.lang === "ar"
      ? `تم فتح التذكرة ${trackingCode} بنجاح وإرسالها للوحة الفريق الهندسي. يمكنك متابعة حالتها والتحدث مباشرة مع المهندس هنا.`
      : `Ticket ${trackingCode} is now live and assigned to our engineering board. Track status changes and chat directly here.`;

  const ticket: TicketRecord = {
    id: trackingCode,
    trackingCode,
    accessToken,
    userId: input.userId ?? null,
    requesterType: isUser ? "USER" : "GUEST",
    title: input.title.trim(),
    name: input.name.trim(),
    email: cleanEmail,
    company: input.company.trim(),
    phone: input.phone.trim(),
    service: input.service,
    budget: input.budget,
    brief: input.brief.trim(),
    status: "open",
    priority: input.priority ?? "medium",
    assignee: "",
    archived: false,
    internalNotes: "",
    createdAt: now,
    updatedAt: now,
    lastMessageAt: now + 10,
    lastMessagePreview: input.brief.trim().slice(0, 90),
    unreadForAdmin: 1,
    unreadForClient: 0,
  };

  const firstMsg: TicketMessage = {
    id: `msg_${now}_1`,
    ticketId: trackingCode,
    senderRole: isUser ? "USER" : "GUEST",
    senderName: ticket.name,
    text: ticket.brief,
    createdAt: now,
  };

  const welcomeMsg: TicketMessage = {
    id: `msg_${now}_2`,
    ticketId: trackingCode,
    senderRole: "SYSTEM",
    senderName: input.lang === "ar" ? "نظام ركيزة للتذاكر" : "Rakeezah Desk",
    text: welcomeText,
    createdAt: now + 10,
  };

  const db = getFirebaseDb();
  if (db) {
    await setDoc(doc(db, "tickets", trackingCode), ticket);
    const msgsCol = collection(db, "tickets", trackingCode, "messages");
    await addDoc(msgsCol, {
      ticketId: trackingCode,
      senderRole: firstMsg.senderRole,
      senderName: firstMsg.senderName,
      text: firstMsg.text,
      createdAt: firstMsg.createdAt,
    });
    await addDoc(msgsCol, {
      ticketId: trackingCode,
      senderRole: welcomeMsg.senderRole,
      senderName: welcomeMsg.senderName,
      text: welcomeMsg.text,
      createdAt: welcomeMsg.createdAt,
    });
  } else {
    const all = readLocalTickets();
    writeLocalTickets([ticket, ...all]);
    appendLocalMessage(trackingCode, firstMsg);
    appendLocalMessage(trackingCode, welcomeMsg);
  }

  await recordActivity(trackingCode, {
    type: "created",
    actorRole: isUser ? "USER" : "GUEST",
    actorName: ticket.name,
    summaryAr: `تم إنشاء التذكرة ${trackingCode} (${isUser ? "عميل مسجل" : "وضع الزائر"})`,
    summaryEn: `Ticket ${trackingCode} created (${isUser ? "Registered User" : "Guest"})`,
    createdAt: now,
  });

  saveClientTicketRef({
    id: trackingCode,
    accessToken,
    title: ticket.title,
    company: ticket.company,
    service: ticket.service,
    email: ticket.email,
    createdAt: now,
  });

  return ticket;
}

/**
 * Automatically links guest tickets matching the user's email or an explicit ticket ID
 * when a guest converts to a registered account.
 */
export async function linkGuestTicketsToUser(
  userId: string,
  email: string,
  explicitTicketId?: string | null
): Promise<number> {
  const cleanEmail = email.trim().toLowerCase();
  const cleanExplicit = explicitTicketId?.trim().toUpperCase() || null;
  const savedGuestIds = new Set(
    getSavedClientTickets()
      .filter((r) => !cleanEmail || r.email === cleanEmail || r.id === cleanExplicit)
      .map((r) => r.id)
  );
  if (cleanExplicit) savedGuestIds.add(cleanExplicit);

  const db = getFirebaseDb();
  let linkedCount = 0;

  if (db) {
    // Link by matching email & unlinked userId == null (aligned with Firestore security rules)
    if (cleanEmail) {
      try {
        const qEmail = query(
          collection(db, "tickets"),
          where("email", "==", cleanEmail),
          where("userId", "==", null)
        );
        const snap = await getDocs(qEmail);
        for (const d of snap.docs) {
          await updateDoc(d.ref, {
            userId,
            requesterType: "USER",
            updatedAt: Date.now(),
          });
          await recordActivity(d.id, {
            type: "account_linked",
            actorRole: "USER",
            actorName: cleanEmail,
            summaryAr: `تم ربط التذكرة تلقائياً بحساب العميل (${cleanEmail})`,
            summaryEn: `Ticket automatically linked to account (${cleanEmail})`,
          });
          linkedCount++;
        }
      } catch {
        // Fallback to explicit ID below if query restricted
      }
    }
    // Link explicit ticket ID if submitted with a different email
    if (cleanExplicit) {
      const ref = doc(db, "tickets", cleanExplicit);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = snap.data() as TicketRecord;
        if (!data.userId) {
          await updateDoc(ref, {
            userId,
            requesterType: "USER",
            updatedAt: Date.now(),
          });
          await recordActivity(cleanExplicit, {
            type: "account_linked",
            actorRole: "USER",
            actorName: cleanEmail || userId,
            summaryAr: `تم ربط التذكرة بحساب العميل (${cleanEmail || userId})`,
            summaryEn: `Ticket linked to account (${cleanEmail || userId})`,
          });
          linkedCount++;
        }
      }
    }
    return linkedCount;
  }

  const all = readLocalTickets();
  const linkedIds: string[] = [];
  const next = all.map((t) => {
    const matchEmail = cleanEmail && t.email.toLowerCase() === cleanEmail;
    const matchExplicit = cleanExplicit && t.id.toUpperCase() === cleanExplicit;
    const matchSaved = savedGuestIds.has(t.id);
    if (!t.userId && (matchEmail || matchExplicit || matchSaved)) {
      linkedCount++;
      linkedIds.push(t.id);
      return {
        ...t,
        userId,
        requesterType: "USER" as const,
        updatedAt: Date.now(),
      };
    }
    return t;
  });

  if (linkedCount > 0) {
    writeLocalTickets(next);
    for (const tid of linkedIds) {
      await recordActivity(tid, {
        type: "account_linked",
        actorRole: "USER",
        actorName: cleanEmail || userId,
        summaryAr: `تم ربط التذكرة تلقائياً بحساب العميل (${cleanEmail})`,
        summaryEn: `Ticket automatically linked to account (${cleanEmail})`,
      });
    }
  }
  return linkedCount;
}

export async function findTicketByCode(
  trackingCode: string
): Promise<TicketRecord | null> {
  const cleanId = trackingCode.trim().toUpperCase();
  if (!cleanId) return null;

  const db = getFirebaseDb();
  if (db) {
    const snap = await getDoc(doc(db, "tickets", cleanId));
    if (!snap.exists()) return null;
    return snap.data() as TicketRecord;
  }

  return (
    readLocalTickets().find((t) => t.trackingCode.toUpperCase() === cleanId) ??
    null
  );
}

/**
 * ADMIN ONLY — subscribes to the entire tickets collection.
 */
export function subscribeAllTickets(
  callback: (tickets: TicketRecord[]) => void
): () => void {
  const db = getFirebaseDb();
  if (db) {
    const q = query(collection(db, "tickets"), orderBy("lastMessageAt", "desc"));
    return onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((d) => d.data() as TicketRecord);
      callback(list);
    });
  }

  const emit = () => {
    const sorted = readLocalTickets().sort(
      (a, b) => b.lastMessageAt - a.lastMessageAt
    );
    callback(sorted);
  };
  emit();
  return subscribeLocalEvents(emit);
}

/**
 * GUEST-SAFE — subscribes ONLY to specific saved ticket document IDs (never lists all tickets).
 */
export function subscribeTicketsByIds(
  ticketIds: string[],
  callback: (tickets: TicketRecord[]) => void
): () => void {
  const uniqueIds = Array.from(
    new Set(ticketIds.map((id) => id.trim().toUpperCase()).filter(Boolean))
  ).slice(0, 25);

  if (uniqueIds.length === 0) {
    callback([]);
    return () => {};
  }

  const db = getFirebaseDb();
  if (db) {
    const recordMap = new Map<string, TicketRecord>();
    const emit = () => {
      const list = Array.from(recordMap.values()).sort(
        (a, b) => b.lastMessageAt - a.lastMessageAt
      );
      callback(list);
    };

    const unsubs = uniqueIds.map((id) =>
      onSnapshot(
        doc(db, "tickets", id),
        (snap) => {
          if (snap.exists()) {
            recordMap.set(id, snap.data() as TicketRecord);
          } else {
            recordMap.delete(id);
          }
          emit();
        },
        () => {
          recordMap.delete(id);
          emit();
        }
      )
    );

    return () => {
      for (const unsub of unsubs) unsub();
    };
  }

  const idSet = new Set(uniqueIds);
  const emit = () => {
    const filtered = readLocalTickets()
      .filter((t) => idSet.has(t.id.toUpperCase()))
      .sort((a, b) => b.lastMessageAt - a.lastMessageAt);
    callback(filtered);
  };
  emit();
  return subscribeLocalEvents(emit);
}

export function subscribeUserTickets(
  userId: string,
  callback: (tickets: TicketRecord[]) => void
): () => void {
  const db = getFirebaseDb();
  if (db) {
    const q = query(
      collection(db, "tickets"),
      where("userId", "==", userId)
    );
    return onSnapshot(q, (snapshot) => {
      const list = snapshot.docs
        .map((d) => d.data() as TicketRecord)
        .sort((a, b) => b.lastMessageAt - a.lastMessageAt);
      callback(list);
    });
  }

  const emit = () => {
    const filtered = readLocalTickets()
      .filter((t) => t.userId === userId)
      .sort((a, b) => b.lastMessageAt - a.lastMessageAt);
    callback(filtered);
  };
  emit();
  return subscribeLocalEvents(emit);
}

export function subscribeTicket(
  ticketId: string,
  callback: (ticket: TicketRecord | null) => void
): () => void {
  const cleanId = ticketId.trim().toUpperCase();
  const db = getFirebaseDb();
  if (db) {
    return onSnapshot(doc(db, "tickets", cleanId), (snap) => {
      callback(snap.exists() ? (snap.data() as TicketRecord) : null);
    });
  }

  const emit = () => {
    const found =
      readLocalTickets().find((t) => t.id.toUpperCase() === cleanId) ?? null;
    callback(found);
  };
  emit();
  return subscribeLocalEvents(emit);
}

export function subscribeMessages(
  ticketId: string,
  callback: (messages: TicketMessage[]) => void
): () => void {
  const cleanId = ticketId.trim().toUpperCase();
  const db = getFirebaseDb();
  if (db) {
    const q = query(
      collection(db, "tickets", cleanId, "messages"),
      orderBy("createdAt", "asc")
    );
    return onSnapshot(q, (snapshot) => {
      const list: TicketMessage[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<TicketMessage, "id">),
      }));
      callback(list);
    });
  }

  const emit = () => {
    const msgs = readLocalMessages(cleanId).sort(
      (a, b) => a.createdAt - b.createdAt
    );
    callback(msgs);
  };
  emit();
  return subscribeLocalEvents(emit);
}

export function subscribeTicketActivity(
  ticketId: string,
  callback: (events: TicketActivityEvent[]) => void
): () => void {
  const cleanId = ticketId.trim().toUpperCase();
  const db = getFirebaseDb();
  if (db) {
    const q = query(
      collection(db, "tickets", cleanId, "activity"),
      orderBy("createdAt", "desc")
    );
    return onSnapshot(
      q,
      (snapshot) => {
        const list: TicketActivityEvent[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<TicketActivityEvent, "id">),
        }));
        callback(list);
      },
      () => {
        callback([]);
      }
    );
  }

  const emit = () => {
    const events = readLocalActivity(cleanId).sort(
      (a, b) => b.createdAt - a.createdAt
    );
    callback(events);
  };
  emit();
  return subscribeLocalEvents(emit);
}

export async function sendTicketMessage(
  ticketId: string,
  payload: {
    senderRole: MessageSenderRole;
    senderName: string;
    text: string;
    attachment?: TicketAttachment;
  }
): Promise<void> {
  const cleanId = ticketId.trim().toUpperCase();
  const text = payload.text.trim();
  if (!text && !payload.attachment) return;

  const now = Date.now();
  const preview =
    text.slice(0, 90) ||
    (payload.attachment ? `📎 ${payload.attachment.name}` : "");

  const db = getFirebaseDb();
  const isFromClient =
    payload.senderRole === "USER" || payload.senderRole === "GUEST";

  if (db) {
    const msgData: Record<string, unknown> = {
      ticketId: cleanId,
      senderRole: payload.senderRole,
      senderName: payload.senderName,
      text,
      createdAt: now,
    };
    if (payload.attachment) msgData.attachment = payload.attachment;

    await addDoc(collection(db, "tickets", cleanId, "messages"), msgData);

    const updates: Record<string, unknown> = {
      updatedAt: now,
      lastMessageAt: now,
      lastMessagePreview: preview,
    };
    if (isFromClient) {
      updates.unreadForAdmin = increment(1);
    } else if (payload.senderRole === "ADMIN") {
      updates.unreadForClient = increment(1);
    }
    await updateDoc(doc(db, "tickets", cleanId), updates);
    return;
  }

  appendLocalMessage(cleanId, {
    id: `msg_${now}_${Math.random().toString(36).slice(2, 6)}`,
    ticketId: cleanId,
    senderRole: payload.senderRole,
    senderName: payload.senderName,
    text,
    attachment: payload.attachment,
    createdAt: now,
  });

  const all = readLocalTickets().map((t) => {
    if (t.id.toUpperCase() !== cleanId) return t;
    return {
      ...t,
      updatedAt: now,
      lastMessageAt: now,
      lastMessagePreview: preview,
      unreadForAdmin: isFromClient ? t.unreadForAdmin + 1 : t.unreadForAdmin,
      unreadForClient:
        payload.senderRole === "ADMIN"
          ? t.unreadForClient + 1
          : t.unreadForClient,
    };
  });
  writeLocalTickets(all);
}

export async function updateTicketStatus(
  ticketId: string,
  status: TicketStatus,
  lang: Locale,
  actorName = "إدارة ركيزة"
): Promise<void> {
  const cleanId = ticketId.trim().toUpperCase();
  const now = Date.now();
  const meta = TICKET_STATUS_META[status];
  const systemText =
    lang === "ar"
      ? `تم نقل حالة التذكرة إلى: ${meta.ar}`
      : `Ticket status moved to: ${meta.en}`;

  const db = getFirebaseDb();
  if (db) {
    await updateDoc(doc(db, "tickets", cleanId), {
      status,
      updatedAt: now,
      lastMessageAt: now,
    });
    await addDoc(collection(db, "tickets", cleanId, "messages"), {
      ticketId: cleanId,
      senderRole: "SYSTEM",
      senderName: lang === "ar" ? "نظام ركيزة" : "Rakeezah Desk",
      text: systemText,
      createdAt: now,
    });
  } else {
    const all = readLocalTickets().map((t) =>
      t.id.toUpperCase() === cleanId
        ? { ...t, status, updatedAt: now, lastMessageAt: now }
        : t
    );
    writeLocalTickets(all);
    appendLocalMessage(cleanId, {
      id: `msg_${now}_sys`,
      ticketId: cleanId,
      senderRole: "SYSTEM",
      senderName: lang === "ar" ? "نظام ركيزة" : "Rakeezah Desk",
      text: systemText,
      createdAt: now,
    });
  }

  await recordActivity(cleanId, {
    type: "status_changed",
    actorRole: "ADMIN",
    actorName,
    summaryAr: `نقل الحالة إلى: ${meta.ar}`,
    summaryEn: `Status moved to: ${meta.en}`,
    createdAt: now,
  });
}

export async function closeTicketByClient(
  ticketId: string,
  actorName: string,
  actorRole: "USER" | "GUEST",
  lang: Locale
): Promise<void> {
  const cleanId = ticketId.trim().toUpperCase();
  const now = Date.now();
  const systemText =
    lang === "ar"
      ? `قام العميل (${actorName}) بتحديد التذكرة كمكتملة ومغلقة.`
      : `Requester (${actorName}) marked this ticket as resolved & closed.`;

  const db = getFirebaseDb();
  if (db) {
    await updateDoc(doc(db, "tickets", cleanId), {
      status: "resolved",
      updatedAt: now,
      lastMessageAt: now,
      lastMessagePreview: systemText.slice(0, 90),
      unreadForAdmin: increment(1),
    });
    await addDoc(collection(db, "tickets", cleanId, "messages"), {
      ticketId: cleanId,
      senderRole: "SYSTEM",
      senderName: lang === "ar" ? "نظام ركيزة" : "Rakeezah Desk",
      text: systemText,
      createdAt: now,
    });
  } else {
    const all = readLocalTickets().map((t) =>
      t.id.toUpperCase() === cleanId
        ? {
            ...t,
            status: "resolved" as const,
            updatedAt: now,
            lastMessageAt: now,
            lastMessagePreview: systemText.slice(0, 90),
            unreadForAdmin: t.unreadForAdmin + 1,
          }
        : t
    );
    writeLocalTickets(all);
    appendLocalMessage(cleanId, {
      id: `msg_${now}_close`,
      ticketId: cleanId,
      senderRole: "SYSTEM",
      senderName: lang === "ar" ? "نظام ركيزة" : "Rakeezah Desk",
      text: systemText,
      createdAt: now,
    });
  }

  await recordActivity(cleanId, {
    type: "client_closed",
    actorRole,
    actorName,
    summaryAr: `أغلق العميل التذكرة كمكتملة`,
    summaryEn: `Requester marked ticket as resolved`,
    createdAt: now,
  });
}

export async function updateTicketPriority(
  ticketId: string,
  priority: TicketPriority,
  actorName = "إدارة ركيزة"
): Promise<void> {
  const cleanId = ticketId.trim().toUpperCase();
  const now = Date.now();
  const meta = PRIORITY_META[priority];
  const db = getFirebaseDb();
  if (db) {
    await updateDoc(doc(db, "tickets", cleanId), { priority, updatedAt: now });
  } else {
    const all = readLocalTickets().map((t) =>
      t.id.toUpperCase() === cleanId ? { ...t, priority, updatedAt: now } : t
    );
    writeLocalTickets(all);
  }

  await recordActivity(cleanId, {
    type: "priority_changed",
    actorRole: "ADMIN",
    actorName,
    summaryAr: `تغيير الأولوية إلى: ${meta.ar}`,
    summaryEn: `Priority set to: ${meta.en}`,
    createdAt: now,
  });
}

export async function updateTicketAssignee(
  ticketId: string,
  assignee: string,
  actorName = "إدارة ركيزة"
): Promise<void> {
  const cleanId = ticketId.trim().toUpperCase();
  const cleanAssignee = assignee.trim();
  const now = Date.now();
  const db = getFirebaseDb();
  if (db) {
    await updateDoc(doc(db, "tickets", cleanId), {
      assignee: cleanAssignee,
      updatedAt: now,
    });
  } else {
    const all = readLocalTickets().map((t) =>
      t.id.toUpperCase() === cleanId
        ? { ...t, assignee: cleanAssignee, updatedAt: now }
        : t
    );
    writeLocalTickets(all);
  }

  await recordActivity(cleanId, {
    type: "assignee_changed",
    actorRole: "ADMIN",
    actorName,
    summaryAr: cleanAssignee
      ? `تعيين المسؤول: ${cleanAssignee}`
      : "إلغاء تعيين المهندس المسؤول",
    summaryEn: cleanAssignee
      ? `Assigned to: ${cleanAssignee}`
      : "Unassigned engineer",
    createdAt: now,
  });
}

export async function updateTicketInternalNotes(
  ticketId: string,
  internalNotes: string,
  actorName = "إدارة ركيزة"
): Promise<void> {
  const cleanId = ticketId.trim().toUpperCase();
  const now = Date.now();
  const db = getFirebaseDb();
  if (db) {
    await updateDoc(doc(db, "tickets", cleanId), {
      internalNotes,
      updatedAt: now,
    });
  } else {
    const all = readLocalTickets().map((t) =>
      t.id.toUpperCase() === cleanId
        ? { ...t, internalNotes, updatedAt: now }
        : t
    );
    writeLocalTickets(all);
  }

  await recordActivity(cleanId, {
    type: "notes_updated",
    actorRole: "ADMIN",
    actorName,
    summaryAr: "تحديث الملاحظات الهندسية الداخلية",
    summaryEn: "Updated private internal engineering notes",
    createdAt: now,
  });
}

export async function toggleTicketArchive(
  ticketId: string,
  archived: boolean,
  actorName = "إدارة ركيزة"
): Promise<void> {
  const cleanId = ticketId.trim().toUpperCase();
  const now = Date.now();
  const db = getFirebaseDb();
  if (db) {
    await updateDoc(doc(db, "tickets", cleanId), {
      archived,
      updatedAt: now,
    });
  } else {
    const all = readLocalTickets().map((t) =>
      t.id.toUpperCase() === cleanId ? { ...t, archived, updatedAt: now } : t
    );
    writeLocalTickets(all);
  }

  await recordActivity(cleanId, {
    type: archived ? "archived" : "restored",
    actorRole: "ADMIN",
    actorName,
    summaryAr: archived ? "أرشفة التذكرة" : "استعادة التذكرة من الأرشيف",
    summaryEn: archived ? "Archived ticket" : "Restored ticket from archive",
    createdAt: now,
  });
}

export async function deleteTicketPermanent(ticketId: string): Promise<void> {
  const cleanId = ticketId.trim().toUpperCase();
  const db = getFirebaseDb();
  if (db) {
    // Delete subcollections (messages & activity) before deleting ticket doc
    const [msgsSnap, actSnap] = await Promise.all([
      getDocs(collection(db, "tickets", cleanId, "messages")),
      getDocs(collection(db, "tickets", cleanId, "activity")),
    ]);
    await Promise.all([
      ...msgsSnap.docs.map((d) => deleteDoc(d.ref)),
      ...actSnap.docs.map((d) => deleteDoc(d.ref)),
    ]);
    await deleteDoc(doc(db, "tickets", cleanId));
    return;
  }

  const all = readLocalTickets().filter((t) => t.id.toUpperCase() !== cleanId);
  writeLocalTickets(all);
  try {
    const rawM = window.localStorage.getItem(LOCAL_MESSAGES_KEY);
    if (rawM) {
      const mapM = JSON.parse(rawM) as Record<string, TicketMessage[]>;
      delete mapM[cleanId];
      window.localStorage.setItem(LOCAL_MESSAGES_KEY, JSON.stringify(mapM));
    }
    const rawA = window.localStorage.getItem(LOCAL_ACTIVITY_KEY);
    if (rawA) {
      const mapA = JSON.parse(rawA) as Record<string, TicketActivityEvent[]>;
      delete mapA[cleanId];
      window.localStorage.setItem(LOCAL_ACTIVITY_KEY, JSON.stringify(mapA));
    }
  } catch {
    // Ignore
  }
  broadcastLocalUpdate();
}

export async function markTicketRead(
  ticketId: string,
  role: "client" | "admin"
): Promise<void> {
  const cleanId = ticketId.trim().toUpperCase();
  const db = getFirebaseDb();
  if (db) {
    await updateDoc(doc(db, "tickets", cleanId), {
      [role === "admin" ? "unreadForAdmin" : "unreadForClient"]: 0,
    });
    return;
  }

  const all = readLocalTickets();
  let changed = false;
  const next = all.map((t) => {
    if (t.id.toUpperCase() !== cleanId) return t;
    if (role === "admin" && t.unreadForAdmin > 0) {
      changed = true;
      return { ...t, unreadForAdmin: 0 };
    }
    if (role === "client" && t.unreadForClient > 0) {
      changed = true;
      return { ...t, unreadForClient: 0 };
    }
    return t;
  });
  if (changed) writeLocalTickets(next);
}
