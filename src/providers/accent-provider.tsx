"use client";

import * as React from "react";
import { ThemeAccent } from "@/types/settings";

const ACCENT_STORAGE_KEY = "nexus_admin_accent";

interface AccentContextValue {
  accent: ThemeAccent;
  setAccent: (accent: ThemeAccent) => void;
}

const AccentContext = React.createContext<AccentContextValue | undefined>(undefined);

function getInitialAccent(): ThemeAccent {
  if (typeof window === "undefined") return "blue";
  const stored = localStorage.getItem(ACCENT_STORAGE_KEY) as ThemeAccent | null;
  if (stored && ["blue", "violet", "emerald", "rose", "amber"].includes(stored)) {
    return stored;
  }
  return "blue";
}

export function AccentProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccentState] = React.useState<ThemeAccent>(getInitialAccent);

  React.useEffect(() => {
    document.documentElement.setAttribute("data-accent", accent);
  }, [accent]);

  const setAccent = React.useCallback((value: ThemeAccent) => {
    setAccentState(value);
    localStorage.setItem(ACCENT_STORAGE_KEY, value);
  }, []);

  return (
    <AccentContext.Provider value={{ accent, setAccent }}>
      {children}
    </AccentContext.Provider>
  );
}

export function useAccent(): AccentContextValue {
  const context = React.useContext(AccentContext);
  if (!context) {
    throw new Error("useAccent must be used within an AccentProvider");
  }
  return context;
}
