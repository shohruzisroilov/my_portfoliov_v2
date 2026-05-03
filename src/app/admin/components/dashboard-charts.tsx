"use client";

import React from "react";
import {
  CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Legend,
} from "recharts";
import { ChartData } from "@/types";

function ChartCard({ title, subtitle, children }: {
  title: string; subtitle?: string; children: React.ReactNode;
}) {
  return (
    <div style={{
      background: "#fff",
      borderRadius: 16,
      border: "1px solid #f1f5f9",
      boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
      padding: "24px",
      flex: 1,
      minWidth: 0,
    }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>{title}</div>
        {subtitle && <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{subtitle}</div>}
      </div>
      {children}
    </div>
  );
}

const tooltipStyle = {
  borderRadius: 10,
  border: "none",
  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  background: "#0f172a",
  color: "#fff",
  fontSize: 13,
  padding: "8px 12px",
};

export function DashboardCharts({ data }: { data: ChartData[] }) {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <ChartCard title="Tashrif buyuruvchilar" subtitle="Oxirgi 7 kun">
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gViews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis
              dataKey="name"
              axisLine={false} tickLine={false}
              tick={{ fontSize: 12, fill: "#94a3b8" }}
            />
            <YAxis
              axisLine={false} tickLine={false}
              tick={{ fontSize: 12, fill: "#94a3b8" }}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              itemStyle={{ color: "#c7d2fe" }}
              labelStyle={{ color: "#fff", fontWeight: 600, marginBottom: 4 }}
              cursor={{ stroke: "#e2e8f0", strokeWidth: 1 }}
            />
            <Area
              type="monotone"
              dataKey="views"
              name="Ko'rishlar"
              stroke="#6366f1"
              strokeWidth={2.5}
              fill="url(#gViews)"
              dot={false}
              activeDot={{ r: 5, fill: "#6366f1", strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Yangi kontent" subtitle="Oxirgi 7 kun">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis
              dataKey="name"
              axisLine={false} tickLine={false}
              tick={{ fontSize: 12, fill: "#94a3b8" }}
            />
            <YAxis
              axisLine={false} tickLine={false}
              tick={{ fontSize: 12, fill: "#94a3b8" }}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              itemStyle={{ color: "#e2e8f0" }}
              labelStyle={{ color: "#fff", fontWeight: 600, marginBottom: 4 }}
              cursor={{ fill: "#f8fafc" }}
            />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 12, color: "#64748b", paddingTop: 12 }}
            />
            <Bar name="Postlar" dataKey="posts" fill="#6366f1" radius={[5, 5, 0, 0]} maxBarSize={28} />
            <Bar name="Loyihalar" dataKey="projects" fill="#10b981" radius={[5, 5, 0, 0]} maxBarSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
