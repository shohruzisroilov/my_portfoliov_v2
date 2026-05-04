"use server";

import prisma from "@/lib/prisma";
import { headers } from "next/headers";

const BOT_PATTERN = /bot|crawler|spider|crawling|slurp|facebookexternalhit|preview|fetch|monitor|lighthouse|headless/i;

export async function logPageView(path: string, sessionId: string, referrer?: string) {
  try {
    if (!path || !sessionId) return;
    if (path.startsWith("/admin") || path.startsWith("/api")) return;

    const h = await headers();
    const ua = h.get("user-agent") ?? "";

    if (BOT_PATTERN.test(ua)) return;

    const recent = await prisma.pageView.findFirst({
      where: {
        sessionId,
        path,
        timestamp: { gte: new Date(Date.now() - 30 * 60 * 1000) },
      },
      select: { id: true },
    });
    if (recent) return;

    await prisma.pageView.create({
      data: {
        path,
        sessionId,
        userAgent: ua.slice(0, 500) || null,
        referrer: referrer?.slice(0, 500) || null,
      },
    });
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Failed to log page view:", error);
    }
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function addSubscriber(email: string): Promise<{ success: true } | { error: string }> {
  const trimmed = email.trim().toLowerCase();
  if (!EMAIL_RE.test(trimmed) || trimmed.length > 200) {
    return { error: "Invalid email address" };
  }
  try {
    await prisma.subscriber.create({ data: { email: trimmed } });
    return { success: true };
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
      return { error: "Already subscribed" };
    }
    return { error: "Failed to subscribe" };
  }
}
