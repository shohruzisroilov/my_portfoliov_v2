export const dynamic = "force-dynamic";

import prisma from "@/lib/prisma";
import { MessagesClient } from "./messages-client";

export default async function MessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  const unreadCount = messages.filter((m) => !m.read).length;

  return <MessagesClient messages={messages} unreadCount={unreadCount} />;
}
