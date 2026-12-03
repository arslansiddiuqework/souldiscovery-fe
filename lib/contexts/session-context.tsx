"use client";

import { hasSessionHint } from "@/lib/auth-client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface User {
  _id: string;
  name: string;
  email: string;
  profileImage?: string;
  aiName?: string;
  aiBehavior?: string;
  aiAvatar?: string;
  aiVoice?: string;
  websiteTourCompleted?: boolean;
}

interface SessionContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  logout: () => Promise<void>;
  checkSession: () => Promise<void>;
  patchUser: (partial: Partial<User>) => void;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const checkSession = async () => {
    try {
      // The JWT is in an httpOnly cookie; only the non-secret hint is visible.
      if (!hasSessionHint()) {
        setUser(null);
        setLoading(false);
        return;
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);

      const response = await fetch("/api/auth/me", {
        cache: "no-store",
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (response.ok) {
        const data = await response.json();
        const userData = data.user;
        const { password, ...safeUserData } = userData;
        setUser(safeUserData);
        try {
          const { setWellnessStorageUserId } = await import(
            "@/lib/wellness-plan/storage"
          );
          setWellnessStorageUserId(safeUserData._id || null);
        } catch {
          /* wellness storage optional at boot */
        }
      } else if (response.status === 401 || response.status === 403) {
        // Auth rejection: /api/auth/me already cleared the cookies.
        // 5xx / proxy blips keep the session.
        setUser(null);
        try {
          const { setWellnessStorageUserId } = await import(
            "@/lib/wellness-plan/storage"
          );
          setWellnessStorageUserId(null);
        } catch {
          /* ignore */
        }
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("SessionContext: Error checking session:", error);
      setUser(null);
      // Keep the session on network/abort so a flaky backend does not force logout
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      // Server clears the httpOnly session cookie.
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setUser(null);
      try {
        const { setWellnessStorageUserId } = await import(
          "@/lib/wellness-plan/storage"
        );
        setWellnessStorageUserId(null);
      } catch {
        /* ignore */
      }
      router.push("/");
    }
  };

  const patchUser = (partial: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...partial } : prev));
  };

  useEffect(() => {
    // Sessions now live in an httpOnly cookie. Delete any JWT left in
    // localStorage by the old login flow so XSS cannot read it.
    try {
      localStorage.removeItem("token");
      sessionStorage.removeItem("token");
    } catch {
      /* storage unavailable */
    }
    checkSession();
  }, []);

  return (
    <SessionContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        logout,
        checkSession,
        patchUser,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (context === undefined) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
}
