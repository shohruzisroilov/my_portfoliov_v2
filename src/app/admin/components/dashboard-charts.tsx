"use client";

import React from "react";
import { 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis
} from "recharts";
import { theme, Card } from "antd";
import { ChartData } from "@/types";

export function DashboardCharts({ data }: { data: ChartData[] }) {
  const { token } = theme.useToken();
  const isDark = token.colorBgContainer !== "#ffffff";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
      <Card bordered={false} title="Views Overview" style={{ borderRadius: 16 }}>
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={token.colorPrimary} stopOpacity={0.1}/>
                  <stop offset="95%" stopColor={token.colorPrimary} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#303030" : "#f0f0f0"} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: token.colorTextDescription }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: token.colorTextDescription }} />
              <Tooltip 
                contentStyle={{ 
                    borderRadius: '8px', 
                    border: 'none', 
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    background: token.colorBgElevated,
                    color: token.colorText
                }}
              />
              <Area type="monotone" dataKey="views" stroke={token.colorPrimary} fillOpacity={1} fill="url(#colorViews)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card bordered={false} title="Activity (New Content)" style={{ borderRadius: 16 }}>
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#303030" : "#f0f0f0"} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: token.colorTextDescription }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: token.colorTextDescription }} />
              <Tooltip 
                cursor={{ fill: isDark ? 'rgba(255,255,255,0.05)' : '#f5f5f5' }}
                contentStyle={{ 
                    borderRadius: '8px', 
                    border: 'none', 
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    background: token.colorBgElevated,
                    color: token.colorText
                }}
              />
              <Bar name="Posts" dataKey="posts" fill={token.colorPrimary} radius={[4, 4, 0, 0]} barSize={20} />
              <Bar name="Projects" dataKey="projects" fill="#52c41a" radius={[4, 4, 0, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
