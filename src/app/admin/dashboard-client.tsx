"use client";

import React from "react";
import { Button, Typography } from "antd";
import { FileText, Briefcase, Eye, Users, Plus, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { DashboardCharts } from "./components/dashboard-charts";
import { ChartData } from "@/types";

const { Text } = Typography;

interface DashboardProps {
  postsCount: number;
  projectsCount: number;
  subscribersCount: number;
  viewsCount: number;
  chartData: ChartData[];
}

const stats = (p: DashboardProps) => [
  {
    label: "Blog Postlar",
    value: p.postsCount,
    icon: FileText,
    color: "#6366f1",
    bg: "#eef2ff",
    href: "/admin/blog",
    action: "Yangi post",
    actionHref: "/admin/blog/new",
  },
  {
    label: "Loyihalar",
    value: p.projectsCount,
    icon: Briefcase,
    color: "#10b981",
    bg: "#ecfdf5",
    href: "/admin/portfolio",
    action: "Yangi loyiha",
    actionHref: "/admin/portfolio/new",
  },
  {
    label: "Ko'rishlar",
    value: p.viewsCount,
    icon: Eye,
    color: "#f59e0b",
    bg: "#fffbeb",
    href: null,
    action: null,
    actionHref: null,
  },
  {
    label: "Obunachlar",
    value: p.subscribersCount,
    icon: Users,
    color: "#3b82f6",
    bg: "#eff6ff",
    href: null,
    action: null,
    actionHref: null,
  },
];

function greeting() {
  const h = new Date().getHours();
  if (h < 6)  return "Tungi mashg'ulot";
  if (h < 12) return "Xayrli tong";
  if (h < 17) return "Xayrli kun";
  if (h < 21) return "Xayrli kechqurun";
  return "Xayrli oqshom";
}

function fmt(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return n.toString();
}

export default function DashboardClient(props: DashboardProps) {
  const cards = stats(props);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>

      {/* ── Greeting ── */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: "#0f172a", letterSpacing: -0.5 }}>
            {greeting()}, Admin 👋
          </h1>
          <Text style={{ color: "#94a3b8", fontSize: 14 }}>
            Portfoliongizda nima bo&apos;layotganini ko&apos;ring
          </Text>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Link href="/admin/blog/new">
            <Button icon={<Plus size={15} />} style={{
              borderRadius: 10, fontWeight: 600, height: 40,
              borderColor: "#e2e8f0", color: "#374151",
            }}>
              Yangi post
            </Button>
          </Link>
          <Link href="/admin/portfolio/new">
            <Button type="primary" icon={<Plus size={15} />} style={{
              borderRadius: 10, fontWeight: 600, height: 40,
              background: "#0f172a", borderColor: "#0f172a",
            }}>
              Yangi loyiha
            </Button>
          </Link>
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 16 }}>
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} style={{
              background: "#fff",
              borderRadius: 16,
              padding: "22px 24px",
              border: "1px solid #f1f5f9",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{
                  width: 42, height: 42,
                  background: c.bg,
                  borderRadius: 12,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Icon size={20} color={c.color} />
                </div>
                {c.href && (
                  <Link href={c.href}>
                    <div style={{
                      width: 28, height: 28,
                      background: "#f8fafc",
                      borderRadius: 8,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      cursor: "pointer",
                      border: "1px solid #e2e8f0",
                    }}>
                      <ArrowUpRight size={13} color="#94a3b8" />
                    </div>
                  </Link>
                )}
              </div>

              <div>
                <div style={{ fontSize: 30, fontWeight: 800, color: "#0f172a", lineHeight: 1, letterSpacing: -1 }}>
                  {fmt(c.value)}
                </div>
                <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 4, fontWeight: 500 }}>
                  {c.label}
                </div>
              </div>

              {c.actionHref && (
                <Link href={c.actionHref} style={{ textDecoration: "none" }}>
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: 6,
                    fontSize: 12, fontWeight: 600, color: c.color,
                    padding: "5px 10px",
                    background: c.bg,
                    borderRadius: 7,
                    cursor: "pointer",
                  }}>
                    <Plus size={12} />
                    {c.action}
                  </div>
                </Link>
              )}
            </div>
          );
        })}
      </div>

      {/* ── Charts ── */}
      <DashboardCharts data={props.chartData} />
    </div>
  );
}
