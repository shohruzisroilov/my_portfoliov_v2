"use server";

import prisma from "@/lib/prisma";

export async function logPageView(path: string) {
  try {
    const prismaAny = prisma as any;
    if (prismaAny.pageView) {
      await prismaAny.pageView.create({
        data: { path },
      });
    }
  } catch (error) {
    console.error("Failed to log page view:", error);
  }
}

export async function addSubscriber(email: string) {
  try {
    const prismaAny = prisma as any;
    if (prismaAny.subscriber) {
      await prismaAny.subscriber.create({
        data: { email },
      });
      return { success: true };
    }
    return { error: "Subscriber model not found in client." };
  } catch (error: any) {
    if (error.code === 'P2002') {
      return { error: "Already subscribed!" };
    }
    return { error: "Failed to subscribe." };
  }
}
