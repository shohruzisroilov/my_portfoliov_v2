export const dynamic = "force-dynamic";
export const revalidate = 60;

import prisma from "@/lib/prisma";
import DashboardClient from "./dashboard-client";
import { startOfDay, subDays, format } from "date-fns";
import { unstable_cache } from "next/cache";

function pageLabel(path: string) {
  if (path === "/" || path === "") return "Home";
  const clean = path.replace(/^\/+|\/+$/g, "");
  if (clean === "blog") return "Blog";
  if (clean === "portfolio") return "Portfolio";
  if (clean === "contact") return "Contact";
  if (clean === "about") return "About";
  if (clean.startsWith("blog/")) return "Blog: " + clean.slice(5);
  if (clean.startsWith("portfolio/")) return "Project: " + clean.slice(10);
  return "/" + clean;
}

const getCachedAnalytics = unstable_cache(
  async (todayStart: Date, yesterdayStart: Date, sevenDaysAgo: Date, thirtyDaysAgo: Date) => {
    const [
      viewsCount,
      viewsToday,
      viewsYesterday,
      viewsLast7,
      viewsLast30,
      uniqueVisitorsLast7,
      uniqueVisitorsToday,
      pageGroups,
      pageUniqueGroups,
      recentViews,
    ] = await Promise.all([
      prisma.pageView.count(),
      prisma.pageView.count({ where: { timestamp: { gte: todayStart } } }),
      prisma.pageView.count({ where: { timestamp: { gte: yesterdayStart, lt: todayStart } } }),
      prisma.pageView.count({ where: { timestamp: { gte: sevenDaysAgo } } }),
      prisma.pageView.count({ where: { timestamp: { gte: thirtyDaysAgo } } }),
      prisma.pageView.findMany({
        where: { timestamp: { gte: sevenDaysAgo }, sessionId: { not: null } },
        distinct: ["sessionId"],
        select: { sessionId: true },
      }),
      prisma.pageView.findMany({
        where: { timestamp: { gte: todayStart }, sessionId: { not: null } },
        distinct: ["sessionId"],
        select: { sessionId: true },
      }),
      prisma.pageView.groupBy({
        by: ["path"],
        _count: { path: true },
        orderBy: { _count: { path: "desc" } },
        take: 8,
      }),
      prisma.pageView.findMany({
        where: { sessionId: { not: null } },
        distinct: ["path", "sessionId"],
        select: { path: true, sessionId: true },
      }),
      prisma.pageView.findMany({
        where: { timestamp: { gte: sevenDaysAgo } },
        select: { timestamp: true },
      }),
    ]);
    return {
      viewsCount, viewsToday, viewsYesterday, viewsLast7, viewsLast30,
      uniqueVisitorsLast7, uniqueVisitorsToday, pageGroups, pageUniqueGroups, recentViews,
    };
  },
  ["dashboard-analytics"],
  { revalidate: 60, tags: ["analytics"] },
);

export default async function AdminDashboard() {
  const now = new Date();
  const todayStart = startOfDay(now);
  const yesterdayStart = startOfDay(subDays(now, 1));
  const sevenDaysAgo = startOfDay(subDays(now, 7));
  const thirtyDaysAgo = startOfDay(subDays(now, 30));

  const analyticsPromise = getCachedAnalytics(todayStart, yesterdayStart, sevenDaysAgo, thirtyDaysAgo);

  const [
    postsCount,
    publishedPostsCount,
    projectsCount,
    featuredProjectsCount,
    subscribersCount,
    messagesCount,
    unreadMessagesCount,
    subsLast7,
    messagesLast7,
    recentPosts,
    recentProjects,
    latestMessages,
    latestSubscribers,
    analytics,
  ] = await Promise.all([
    prisma.post.count(),
    prisma.post.count({ where: { published: true } }),
    prisma.project.count(),
    prisma.project.count({ where: { featured: true } }),
    prisma.subscriber.count(),
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.subscriber.count({ where: { createdAt: { gte: sevenDaysAgo } } }),
    prisma.contactMessage.count({ where: { createdAt: { gte: sevenDaysAgo } } }),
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
    prisma.subscriber.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, email: true, createdAt: true },
    }),
    analyticsPromise,
  ]);

  const {
    viewsCount, viewsToday, viewsYesterday, viewsLast7, viewsLast30,
    uniqueVisitorsLast7, uniqueVisitorsToday, pageGroups, pageUniqueGroups, recentViews,
  } = analytics;

  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(now, 6 - i);
    const dayStart = startOfDay(date);
    const nextDayStart = startOfDay(subDays(date, -1));
    return {
      name: format(date, "EEE"),
      posts: recentPosts.filter((p) => p.createdAt >= dayStart && p.createdAt < nextDayStart).length,
      projects: recentProjects.filter((p) => p.createdAt >= dayStart && p.createdAt < nextDayStart).length,
      views: recentViews.filter((v) => v.timestamp >= dayStart && v.timestamp < nextDayStart).length,
    };
  });

  const uniqueByPath = new Map<string, number>();
  for (const r of pageUniqueGroups) {
    uniqueByPath.set(r.path, (uniqueByPath.get(r.path) ?? 0) + 1);
  }

  const totalTopViews = pageGroups.reduce((s, p) => s + p._count.path, 0) || 1;
  const topPages = pageGroups.map((g) => ({
    path: g.path,
    label: pageLabel(g.path),
    views: g._count.path,
    uniqueVisitors: uniqueByPath.get(g.path) ?? 0,
    percent: Math.round((g._count.path / totalTopViews) * 100),
  }));

  let viewsTrend = 0;
  if (viewsYesterday > 0) {
    viewsTrend = Math.round(((viewsToday - viewsYesterday) / viewsYesterday) * 100);
  } else if (viewsToday > 0) {
    viewsTrend = 100;
  }

  return (
    <DashboardClient
      postsCount={postsCount}
      publishedPostsCount={publishedPostsCount}
      projectsCount={projectsCount}
      featuredProjectsCount={featuredProjectsCount}
      subscribersCount={subscribersCount}
      viewsCount={viewsCount}
      messagesCount={messagesCount}
      unreadMessagesCount={unreadMessagesCount}
      viewsToday={viewsToday}
      viewsYesterday={viewsYesterday}
      viewsLast7={viewsLast7}
      viewsLast30={viewsLast30}
      uniqueVisitorsToday={uniqueVisitorsToday.length}
      uniqueVisitorsLast7={uniqueVisitorsLast7.length}
      viewsTrend={viewsTrend}
      subsLast7={subsLast7}
      messagesLast7={messagesLast7}
      topPages={topPages}
      latestMessages={latestMessages.map((m) => ({
        ...m,
        createdAt: m.createdAt.toISOString(),
      }))}
      latestSubscribers={latestSubscribers.map((s) => ({
        ...s,
        createdAt: s.createdAt.toISOString(),
      }))}
      chartData={chartData}
    />
  );
}
