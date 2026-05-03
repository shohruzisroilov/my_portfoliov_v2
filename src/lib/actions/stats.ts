"use server";

import prisma from "@/lib/prisma";

export async function logPageView(path: string) {
  try {
    await prisma.pageView.create({
      data: { path },
    });
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Failed to log page view:", error);
    }
  }
}

export async function addSubscriber(email: string) {
  try {
    await prisma.subscriber.create({
      data: { email },
    });
    return { success: true };
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2002') {
      return { error: "Already subscribed!" };
    }
    return { error: "Failed to subscribe." };
  }
}
