import prisma from "@/lib/prisma";
import DashboardClient from "./dashboard-client";
import { startOfDay, subDays, format } from "date-fns";

export default async function AdminDashboard() {
  // Real counts
  const [postsCount, projectsCount, subscribersCount, viewsCount] = await Promise.all([
    prisma.post.count(),
    prisma.project.count(),
    prisma.subscriber.count(),
    prisma.pageView.count(),
  ]);

  // Fetch last 7 days of activity for charts
  const sevenDaysAgo = startOfDay(subDays(new Date(), 7));
  
  const [recentPosts, recentProjects, recentViews] = await Promise.all([
    prisma.post.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: { createdAt: true }
    }),
    prisma.project.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: { createdAt: true }
    }),
    prisma.pageView.findMany({
      where: { timestamp: { gte: sevenDaysAgo } },
      select: { timestamp: true }
    }),
  ]);

  // Format data for Recharts
  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dateStr = format(date, "EEE");
    const dayStart = startOfDay(date);
    const nextDayStart = startOfDay(subDays(date, -1));

    const dayPosts = recentPosts.filter(p => p.createdAt >= dayStart && p.createdAt < nextDayStart).length;
    const dayProjects = recentProjects.filter(p => p.createdAt >= dayStart && p.createdAt < nextDayStart).length;
    const dayViews = recentViews.filter(v => v.timestamp >= dayStart && v.timestamp < nextDayStart).length;

    return {
      name: dateStr,
      posts: dayPosts,
      projects: dayProjects,
      views: dayViews,
    };
  });

  return (
    <DashboardClient 
      postsCount={postsCount} 
      projectsCount={projectsCount} 
      subscribersCount={subscribersCount}
      viewsCount={viewsCount}
      chartData={chartData}
    />
  );
}
