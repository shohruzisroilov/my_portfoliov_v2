"use client";

import React from "react";
import { Button, Typography, Tag, Empty } from "antd";
import {
  FileText, Briefcase, Plus, ArrowUpRight, Mail, Star,
} from "lucide-react";
import Link from "next/link";
import { DashboardCharts } from "./components/dashboard-charts";
import { ChartData, LatestMessage } from "@/types";

const { Text } = Typography;

interface DashboardProps {
  postsCount: number;
  publishedPostsCount: number;
  projectsCount: number;
  featuredProjectsCount: number;
  messagesCount: number;
  unreadMessagesCount: number;
  latestMessages: LatestMessage[];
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

      {/* Charts */}
      <DashboardCharts data={p.chartData} />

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
  );
}
