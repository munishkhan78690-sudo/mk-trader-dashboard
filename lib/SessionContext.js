"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";

const SessionContext = createContext(null);

const STORAGE_KEY = "mktp:session";

function loadSession() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function SessionProvider({ children }) {
  const [session, setSession] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSession(loadSession());
    setReady(true);
  }, []);

  const persist = useCallback((next) => {
    setSession(next);
    if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    else localStorage.removeItem(STORAGE_KEY);
  }, []);

  const login = useCallback((email) => {
    persist({
      email: email || "trader@example.com",
      loggedInAt: Date.now(),
      activeStrategy: "BTC EMA Crossover Strategy",
      brokerConnected: false,
    });
  }, [persist]);

  const logout = useCallback(() => persist(null), [persist]);

  const setActiveStrategy = useCallback((name) => {
    setSession((prev) => {
      const next = { ...(prev || {}), activeStrategy: name };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const setBrokerConnected = useCallback((val) => {
    setSession((prev) => {
      const next = { ...(prev || {}), brokerConnected: val };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <SessionContext.Provider value={{ session, ready, login, logout, setActiveStrategy, setBrokerConnected }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used within SessionProvider");
  return ctx;
}
