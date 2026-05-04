"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { logPageView } from "@/lib/actions/stats";

const SESSION_KEY = "pt_session_id";
const DWELL_MS = 3000;

function getSessionId(): string {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return "anon-" + Math.random().toString(36).slice(2, 10);
  }
}

export function PageTracker() {
  const pathname = usePathname();
  const loggedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (pathname.startsWith("/admin") || pathname.startsWith("/api")) return;
    if (loggedRef.current.has(pathname)) return;

    const timer = setTimeout(() => {
      const sessionId = getSessionId();
      const referrer = document.referrer || undefined;
      loggedRef.current.add(pathname);
      logPageView(pathname, sessionId, referrer).catch(() => {
        loggedRef.current.delete(pathname);
      });
    }, DWELL_MS);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
