"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";

const online = "SYSTEM ONLINE";
const openingMessages: Readonly<Partial<Record<string, string>>> = {
  "/": "OPENING HOME.EXE",
  "/projects": "OPENING PROJECTS.EXE",
  "/about": "READING ABOUT-TEJAS.TXT",
  "/contact": "OPENING CONTACT.EXE",
};

const StatusContext = createContext(online);
const EntryContext = createContext<((pathname: string, animated: boolean) => (() => void) | undefined) | null>(null);

export function TransitionStatusProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState(online);
  const current = useRef<symbol | undefined>(undefined);
  const committedPath = useRef<string | undefined>(undefined);

  const beginEntry = useCallback((pathname: string, animated: boolean) => {
    const previousPath = committedPath.current;
    committedPath.current = pathname;
    // The server-rendered page is already visible on direct visits and refreshes.
    if (!animated || previousPath === undefined || previousPath === pathname) return;

    const entry = Symbol();
    current.current = entry;
    setStatus(openingMessages[pathname] ?? online);

    return () => {
      if (current.current !== entry) return;
      current.current = undefined;
      setStatus(online);
    };
  }, []);

  return (
    <EntryContext.Provider value={beginEntry}>
      <StatusContext.Provider value={status}>{children}</StatusContext.Provider>
    </EntryContext.Provider>
  );
}

export function useRouteEntry() {
  return useContext(EntryContext);
}

export function TransitionStatus() {
  const status = useContext(StatusContext);

  return (
    <span className="system-status grid font-mono text-meta font-medium">
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">{openingMessages["/about"]}</span>
      <span className="col-start-1 row-start-1">{status}</span>
    </span>
  );
}
