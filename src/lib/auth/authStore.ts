"use client";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { getFirebaseAuth, getFirebaseDb } from "@/lib/firebase/client";
import { linkGuestTicketsToUser } from "@/lib/tickets/ticketStore";
import type { UserAccount, UserRole } from "@/lib/tickets/types";

interface StoredLocalUser extends UserAccount {
  passwordHash: string;
}

const LOCAL_USERS_KEY = "rakeezah_users_db_v1";
const LOCAL_SESSION_KEY = "rakeezah_auth_session_v1";
const AUTH_EVENT = "rakeezah-auth-updated";

export const DEMO_ADMIN_EMAIL = "admin@rakeezah.sa";
export const DEMO_ADMIN_PASS = "Admin@2030";

function simpleHash(input: string): string {
  // Lightweight deterministic hash for local dev fallback (Firebase Auth handles production hashing)
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `h_${(h >>> 0).toString(16)}`;
}

function broadcastAuth() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(AUTH_EVENT));
}

function ensureLocalUsers(): StoredLocalUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_USERS_KEY);
    const list: StoredLocalUser[] = raw ? JSON.parse(raw) : [];
    const hasAdmin = list.some(
      (u) => u.email.toLowerCase() === DEMO_ADMIN_EMAIL
    );
    if (!hasAdmin) {
      const seeded: StoredLocalUser[] = [
        {
          id: "admin_rakeezah_01",
          name: "إدارة ركيزة الهندسية",
          email: DEMO_ADMIN_EMAIL,
          company: "ركيزة للحلول الرقمية",
          role: "ADMIN",
          passwordHash: simpleHash(DEMO_ADMIN_PASS),
          createdAt: Date.now() - 1000 * 60 * 60 * 24 * 30,
        },
        {
          id: "user_demo_sara",
          name: "أ. سارة الدوسري",
          email: "sara@rawdah-care.sa",
          company: "شركة روضة للخدمات الطبية",
          role: "USER",
          passwordHash: simpleHash("Client@2030"),
          createdAt: Date.now() - 1000 * 60 * 60 * 24 * 5,
        },
        ...list,
      ];
      window.localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return list;
  } catch {
    return [];
  }
}

export function getLocalCurrentUser(): UserAccount | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(LOCAL_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserAccount;
  } catch {
    return null;
  }
}

function setLocalCurrentUser(user: UserAccount | null) {
  if (typeof window === "undefined") return;
  try {
    if (user) {
      window.localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(LOCAL_SESSION_KEY);
    }
  } catch {
    // Ignore
  }
  broadcastAuth();
}

export function subscribeAuthState(
  callback: (user: UserAccount | null) => void
): () => void {
  const fbAuth = getFirebaseAuth();
  const fbDb = getFirebaseDb();

  if (fbAuth && fbDb) {
    return onAuthStateChanged(fbAuth, async (fbUser) => {
      if (!fbUser) {
        callback(null);
        return;
      }
      const userRef = doc(fbDb, "users", fbUser.uid);
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        callback(snap.data() as UserAccount);
      } else {
        const email = (fbUser.email ?? "").toLowerCase();
        const role: UserRole =
          email === DEMO_ADMIN_EMAIL ? "ADMIN" : "USER";
        const account: UserAccount = {
          id: fbUser.uid,
          name: fbUser.displayName || email.split("@")[0] || "Client",
          email,
          role,
          createdAt: Date.now(),
        };
        await setDoc(userRef, account);
        callback(account);
      }
    });
  }

  ensureLocalUsers();
  const emit = () => callback(getLocalCurrentUser());
  emit();

  const onStorage = (e: StorageEvent) => {
    if (e.key === LOCAL_SESSION_KEY) emit();
  };
  window.addEventListener(AUTH_EVENT, emit);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(AUTH_EVENT, emit);
    window.removeEventListener("storage", onStorage);
  };
}

export interface SignUpParams {
  name: string;
  email: string;
  password: string;
  company?: string;
  phone?: string;
  linkTicketId?: string | null;
}

export async function signUpAccount(params: SignUpParams): Promise<{
  user: UserAccount;
  linkedTickets: number;
}> {
  const email = params.email.trim().toLowerCase();
  const name = params.name.trim();
  const fbAuth = getFirebaseAuth();
  const fbDb = getFirebaseDb();

  if (fbAuth && fbDb) {
    const cred = await createUserWithEmailAndPassword(
      fbAuth,
      email,
      params.password
    );
    await updateProfile(cred.user, { displayName: name });
    const role: UserRole = email === DEMO_ADMIN_EMAIL ? "ADMIN" : "USER";
    const account: UserAccount = {
      id: cred.user.uid,
      name,
      email,
      company: params.company?.trim() || "",
      phone: params.phone?.trim() || "",
      role,
      createdAt: Date.now(),
    };
    await setDoc(doc(fbDb, "users", cred.user.uid), account);
    const linkedTickets = await linkGuestTicketsToUser(
      account.id,
      account.email,
      params.linkTicketId
    );
    return { user: account, linkedTickets };
  }

  const users = ensureLocalUsers();
  if (users.some((u) => u.email.toLowerCase() === email)) {
    throw new Error("EMAIL_EXISTS");
  }

  const role: UserRole = email === DEMO_ADMIN_EMAIL ? "ADMIN" : "USER";
  const newUser: StoredLocalUser = {
    id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name,
    email,
    company: params.company?.trim() || "",
    phone: params.phone?.trim() || "",
    role,
    passwordHash: simpleHash(params.password),
    createdAt: Date.now(),
  };

  window.localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify([...users, newUser]));
  const publicUser: UserAccount = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    company: newUser.company,
    phone: newUser.phone,
    role: newUser.role,
    createdAt: newUser.createdAt,
  };
  setLocalCurrentUser(publicUser);

  const linkedTickets = await linkGuestTicketsToUser(
    publicUser.id,
    publicUser.email,
    params.linkTicketId
  );

  return { user: publicUser, linkedTickets };
}

export async function signInAccount(
  emailInput: string,
  password: string,
  linkTicketId?: string | null
): Promise<{ user: UserAccount; linkedTickets: number }> {
  const email = emailInput.trim().toLowerCase();
  const fbAuth = getFirebaseAuth();
  const fbDb = getFirebaseDb();

  if (fbAuth && fbDb) {
    const cred = await signInWithEmailAndPassword(fbAuth, email, password);
    const snap = await getDoc(doc(fbDb, "users", cred.user.uid));
    const user: UserAccount = snap.exists()
      ? (snap.data() as UserAccount)
      : {
          id: cred.user.uid,
          name: cred.user.displayName || email.split("@")[0],
          email,
          role: email === DEMO_ADMIN_EMAIL ? "ADMIN" : "USER",
          createdAt: Date.now(),
        };
    const linkedTickets = await linkGuestTicketsToUser(
      user.id,
      user.email,
      linkTicketId
    );
    return { user, linkedTickets };
  }

  const users = ensureLocalUsers();
  const found = users.find((u) => u.email.toLowerCase() === email);
  if (!found || found.passwordHash !== simpleHash(password)) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const publicUser: UserAccount = {
    id: found.id,
    name: found.name,
    email: found.email,
    company: found.company,
    phone: found.phone,
    role: found.role,
    createdAt: found.createdAt,
  };
  setLocalCurrentUser(publicUser);

  const linkedTickets = await linkGuestTicketsToUser(
    publicUser.id,
    publicUser.email,
    linkTicketId
  );

  return { user: publicUser, linkedTickets };
}

export async function signOutAccount(): Promise<void> {
  const fbAuth = getFirebaseAuth();
  if (fbAuth) {
    await firebaseSignOut(fbAuth);
    return;
  }
  setLocalCurrentUser(null);
}
