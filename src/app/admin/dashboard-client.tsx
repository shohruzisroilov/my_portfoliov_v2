"use client";

import React from "react";
import { Button, Typography, Tag, Empty } from "antd";
import {
  FileText, Briefcase, Eye, Users, Plus, ArrowUpRight,
  Mail, TrendingUp, TrendingDown, Minus, Calendar, Star,
} from "lucide-react";
import Link from "next/link";
import { DashboardCharts } from "./components/dashboard-charts";
import { ChartData, TopPage, LatestMessage, LatestSubscriber } from "@/types";

const { Text } = Typography;

interface DashboardProps {
  postsCount: number;
  publishedPostsCount: number;
  projectsCount: number;
  featuredProjectsCount: number;
  subscribersCount: number;
  viewsCount: number;
  messagesCount: number;
  unreadMessagesCount: number;
  viewsToday: number;
  viewsYesterday: number;
  viewsLast7: number;
  viewsLast30: number;
  uniqueVisitorsToday: number;
  uniqueVisitorsLast7: number;
  viewsTrend: number;
  subsLast7: number;
  messagesLast7: number;
  topPages: TopPage[];
  latestMessages: LatestMessage[];
  latestSubscribers: LatestSubscriber[];
  chartData: ChartData[];
}

function greeting() {
  const h = new Date().getHours();
  if (h < 6)  return "Late night";
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  if (h < 21) return "Good evening";
  return "Good night";
}

function fmt(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return n.toString();
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "now";
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d} d ago`;
  return new Date(iso).toLocaleDateString();
}

function StatCard({
  label, value, icon: Icon, color, bg, href, action, actionHref, sub,
}: {
  label: string; value: number; icon: React.ElementType;
  color: string; bg: string;
  href?: string | null; action?: string | null; actionHref?: string | null;
  sub?: React.ReactNode;
}) {
  return (
    <div style={{
      background: "#fff", borderRadius: 16, padding: "22px 24px",
      border: "1px solid #f1f5f9", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
      display: "flex", flexDirection: "column", gap: 16,
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{
          width: 42, height: 42, background: bg, borderRadius: 12,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Icon size={20} color={color} />
        </div>
        {href && (
          <Link href={href}>
            <div style={{
              width: 28, height: 28, background: "#f8fafc", borderRadius: 8,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", border: "1px solid #e2e8f0",
            }}>
              <ArrowUpRight size={13} color="#94a3b8" />
            </div>
          </Link>
        )}
      </div>
      <div>
        <div style={{ fontSize: 30, fontWeight: 800, color: "#0f172a", lineHeight: 1, letterSpacing: -1 }}>
          {fmt(value)}
        </div>
        <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 4, fontWeight: 500 }}>
          {label}
        </div>
        {sub && <div style={{ marginTop: 8 }}>{sub}</div>}
      </div>
      {actionHref && action && (
        <Link href={actionHref} style={{ textDecoration: "none" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            fontSize: 12, fontWeight: 600, color, padding: "5px 10px",
            background: bg, borderRadius: 7, cursor: "pointer",
          }}>
            <Plus size={12} />
            {action}
          </div>
        </Link>
      )}
    </div>
  );
}

function TrendBadge({ value }: { value: number }) {
  const Icon = value > 0 ? TrendingUp : value < 0 ? TrendingDown : Minus;
  const color = value > 0 ? "#10b981" : value < 0 ? "#ef4444" : "#94a3b8";
  const bg = value > 0 ? "#ecfdf5" : value < 0 ? "#fef2f2" : "#f8fafc";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      fontSize: 11, fontWeight: 700, color, background: bg,
      padding: "3px 8px", borderRadius: 6,
    }}>
      <Icon size={11} />
      {value > 0 ? "+" : ""}{value}% vs yesterday
    </span>
  );
}

function MiniStat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div style={{ flex: 1, minWidth: 120 }}>
      <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 500, textTransform: "uppercase", letterSpacing: 0.5 }}>
        {label}
      </div>
      <div style={{ fontSize: 22, fontWeight: 800, color, marginTop: 2 }}>
        {fmt(value)}
      </div>
    </div>
  );
}

export default function DashboardClient(p: DashboardProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

      {/* Greeting */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: "#0f172a", letterSpacing: -0.5 }}>
            {greeting()}, Admin 👋
          </h1>
          <Text style={{ color: "#94a3b8", fontSize: 14 }}>
            See what&apos;s happening on your portfolio
          </Text>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Link href="/admin/blog/new">
            <Button icon={<Plus size={15} />} style={{
              borderRadius: 10, fontWeight: 600, height: 40,
              borderColor: "#e2e8f0", color: "#374151",
            }}>
              New post
            </Button>
          </Link>
          <Link href="/admin/portfolio/new">
            <Button type="primary" icon={<Plus size={15} />} style={{
              borderRadius: 10, fontWeight: 600, height: 40,
              background: "#0f172a", borderColor: "#0f172a",
            }}>
              New project
            </Button>
          </Link>
        </div>
      </div>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 16 }}>
        <StatCard
          label="Blog Posts" value={p.postsCount}
          icon={FileText} color="#6366f1" bg="#eef2ff"
          href="/admin/blog" action="New post" actionHref="/admin/blog/new"
          sub={<Text style={{ fontSize: 11, color: "#64748b" }}>{p.publishedPostsCount} published</Text>}
        />
        <StatCard
          label="Projects" value={p.projectsCount}
          icon={Briefcase} color="#10b981" bg="#ecfdf5"
          href="/admin/portfolio" action="New project" actionHref="/admin/portfolio/new"
          sub={
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, color: "#64748b" }}>
              <Star size={11} color="#f59e0b" /> {p.featuredProjectsCount} featured
            </span>
          }
        />
        <StatCard
          label="Total views" value={p.viewsCount}
          icon={Eye} color="#f59e0b" bg="#fffbeb"
          sub={<TrendBadge value={p.viewsTrend} />}
        />
        <StatCard
          label="Subscribers" value={p.subscribersCount}
          icon={Users} color="#3b82f6" bg="#eff6ff"
          sub={<Text style={{ fontSize: 11, color: "#64748b" }}>+{p.subsLast7} last 7 days</Text>}
        />
        <StatCard
          label="Messages" value={p.messagesCount}
          icon={Mail} color="#ec4899" bg="#fdf2f8"
          href="/admin/messages"
          sub={
            p.unreadMessagesCount > 0 ? (
              <Tag color="magenta" style={{ borderRadius: 6, fontSize: 11, fontWeight: 600 }}>
                {p.unreadMessagesCount} unread
              </Tag>
            ) : (
              <Text style={{ fontSize: 11, color: "#64748b" }}>All read</Text>
            )
          }
        />
      </div>

      {/* Period summary */}
      <div style={{
        background: "#fff", borderRadius: 16, padding: "22px 24px",
        border: "1px solid #f1f5f9", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <Calendar size={16} color="#0f172a" />
          <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Period stats</div>
        </div>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          <MiniStat label="Today (views)" value={p.viewsToday} color="#6366f1" />
          <MiniStat label="Today (unique)" value={p.uniqueVisitorsToday} color="#8b5cf6" />
          <MiniStat label="Yesterday" value={p.viewsYesterday} color="#0f172a" />
          <MiniStat label="7d (views)" value={p.viewsLast7} color="#10b981" />
          <MiniStat label="7d (unique)" value={p.uniqueVisitorsLast7} color="#06b6d4" />
          <MiniStat label="30 days" value={p.viewsLast30} color="#f59e0b" />
          <MiniStat label="Messages (7d)" value={p.messagesLast7} color="#ec4899" />
          <MiniStat label="Subscribers (7d)" value={p.subsLast7} color="#3b82f6" />
        </div>
      </div>

      {/* Charts */}
      <DashboardCharts data={p.chartData} />

      {/* Top pages + Latest messages */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 16 }}>

        {/* Top Pages */}
        <div style={{
          background: "#fff", borderRadius: 16, padding: "22px 24px",
          border: "1px solid #f1f5f9", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
        }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Most viewed pages</div>
            <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>All time</div>
          </div>
          {p.topPages.length === 0 ? (
            <Empty description="No views yet" image={Empty.PRESENTED_IMAGE_SIMPLE} />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {p.topPages.map((page) => (
                <div key={page.path}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <div style={{ display: "flex", flexDirection: "column", minWidth: 0, flex: 1 }}>
                      <Text style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }} ellipsis>
                        {page.label}
                      </Text>
                      <Text style={{ fontSize: 11, color: "#94a3b8", fontFamily: "monospace" }} ellipsis>
                        {page.path}
                      </Text>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ textAlign: "right" }}>
                        <Text style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>
                          {fmt(page.views)}
                        </Text>
                        <div style={{ fontSize: 10, color: "#94a3b8" }}>
                          {fmt(page.uniqueVisitors)} unique
                        </div>
                      </div>
                      <Text style={{ fontSize: 11, color: "#94a3b8", minWidth: 36, textAlign: "right" }}>
                        {page.percent}%
                      </Text>
                    </div>
                  </div>
                  <div style={{ height: 6, background: "#f1f5f9", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{
                      height: "100%", width: `${page.percent}%`,
                      background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
                      borderRadius: 4,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Latest Messages */}
        <div style={{
          background: "#fff", borderRadius: 16, padding: "22px 24px",
          border: "1px solid #f1f5f9", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Recent messages</div>
              <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>Via contact form</div>
            </div>
            <Link href="/admin/messages" style={{ fontSize: 12, fontWeight: 600, color: "#6366f1" }}>
              View all →
            </Link>
          </div>
          {p.latestMessages.length === 0 ? (
            <Empty description="No messages" image={Empty.PRESENTED_IMAGE_SIMPLE} />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {p.latestMessages.map((m) => (
                <div key={m.id} style={{
                  padding: "12px 14px",
                  background: m.read ? "#fafbfc" : "#fef9ff",
                  border: `1px solid ${m.read ? "#f1f5f9" : "#f5d0fe"}`,
                  borderRadius: 10,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
                      <Text style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }} ellipsis>
                        {m.name}
                      </Text>
                      {!m.read && (
                        <span style={{
                          width: 6, height: 6, borderRadius: "50%",
                          background: "#ec4899", flexShrink: 0,
                        }} />
                      )}
                    </div>
                    <Text style={{ fontSize: 11, color: "#94a3b8", flexShrink: 0 }}>
                      {timeAgo(m.createdAt)}
                    </Text>
                  </div>
                  <Text style={{ fontSize: 12, color: "#64748b", display: "block" }} ellipsis>
                    {m.message}
                  </Text>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Latest subscribers */}
      <div style={{
        background: "#fff", borderRadius: 16, padding: "22px 24px",
        border: "1px solid #f1f5f9", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
      }}>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Recent subscribers</div>
          <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>Email subscription</div>
        </div>
        {p.latestSubscribers.length === 0 ? (
          <Empty description="No subscribers" image={Empty.PRESENTED_IMAGE_SIMPLE} />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {p.latestSubscribers.map((s) => (
              <div key={s.id} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "10px 14px", background: "#f8fafc",
                borderRadius: 10, border: "1px solid #f1f5f9",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: "#eff6ff", display: "flex",
                    alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <Users size={15} color="#3b82f6" />
                  </div>
                  <Text style={{ fontSize: 13, color: "#0f172a", fontWeight: 500 }} ellipsis>
                    {s.email}
                  </Text>
                </div>
                <Text style={{ fontSize: 11, color: "#94a3b8", flexShrink: 0 }}>
                  {timeAgo(s.createdAt)}
                </Text>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
