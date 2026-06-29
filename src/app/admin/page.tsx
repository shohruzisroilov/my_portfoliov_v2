export const dynamic = "force-dynamic";
export const revalidate = 60;

import prisma from "@/lib/prisma";
import DashboardClient from "./dashboard-client";
import { startOfDay, subDays, format } from "date-fns";

export default async function AdminDashboard() {
  const now = new Date();
  const sevenDaysAgo = startOfDay(subDays(now, 7));

  const [
    postsCount,
    publishedPostsCount,
    projectsCount,
    featuredProjectsCount,
    messagesCount,
    unreadMessagesCount,
    recentPosts,
    recentProjects,
    latestMessages,
  ] = await Promise.all([
    prisma.post.count(),
    prisma.post.count({ where: { published: true } }),
    prisma.project.count(),
    prisma.project.count({ where: { featured: true } }),
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.post.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: { createdAt: true },
    }),
    prisma.project.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: { createdAt: true },
    }),
    prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, name: true, email: true, message: true, read: true, createdAt: true },
    }),
  ]);

  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(now, 6 - i);
    const dayStart = startOfDay(date);
    const nextDayStart = startOfDay(subDays(date, -1));
    return {
      name: format(date, "EEE"),
      posts: recentPosts.filter((p) => p.createdAt >= dayStart && p.createdAt < nextDayStart).length,
      projects: recentProjects.filter((p) => p.createdAt >= dayStart && p.createdAt < nextDayStart).length,
    };
  });

  return (
    <DashboardClient
      postsCount={postsCount}
      publishedPostsCount={publishedPostsCount}
      projectsCount={projectsCount}
      featuredProjectsCount={featuredProjectsCount}
      messagesCount={messagesCount}
      unreadMessagesCount={unreadMessagesCount}
      latestMessages={latestMessages.map((m) => ({
        ...m,
        createdAt: m.createdAt.toISOString(),
      }))}
      chartData={chartData}
    />
  );
}
