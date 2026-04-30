"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { logPageView } from "@/lib/actions/stats";

export function PageTracker() {
  const pathname = usePathname();

  useEffect(() => {
    // Don't track admin pages to keep stats clean
    if (!pathname.startsWith("/admin") && !pathname.startsWith("/api")) {
      logPageView(pathname);
    }
  }, [pathname]);

  return null;
}
