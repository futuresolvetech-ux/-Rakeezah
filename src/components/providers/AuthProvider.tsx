"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import {
  subscribeAuthState,
  signInAccount,
  signUpAccount,
  signOutAccount,
  type SignUpParams,
} from "@/lib/auth/authStore";
import { initFirebaseAnalytics } from "@/lib/firebase/client";
import type { UserAccount } from "@/lib/tickets/types";

interface AuthContextValue {
  user: UserAccount | null;
  loading: boolean;
  isAdmin: boolean;
  signIn: (
    email: string,
    password: string,
    linkTicketId?: string | null
  ) => Promise<{ user: UserAccount; linkedTickets: number }>;
  signUp: (
    params: SignUpParams
  ) => Promise<{ user: UserAccount; linkedTickets: number }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserAccount | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void initFirebaseAnalytics();
    const unsub = subscribeAuthState((nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const signIn = useCallback(
    (email: string, password: string, linkTicketId?: string | null) =>
      signInAccount(email, password, linkTicketId),
    []
  );

  const signUp = useCallback(
    (params: SignUpParams) => signUpAccount(params),
    []
  );

  const signOut = useCallback(() => signOutAccount(), []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAdmin: user?.role === "ADMIN",
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
