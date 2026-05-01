"use client";

import React from "react";
import { Card, Col, Row, Statistic, Typography, Divider, theme } from "antd";
import { 
  FileTextOutlined, 
  ProjectOutlined, 
  EyeOutlined, 
  UserOutlined,
} from "@ant-design/icons";
import { DashboardCharts } from "./components/dashboard-charts";

import { ChartData } from "@/types";

const { Title, Text } = Typography;

interface DashboardProps {
  postsCount: number;
  projectsCount: number;
  subscribersCount: number;
  viewsCount: number;
  chartData: ChartData[];
}

export default function DashboardClient({ postsCount, projectsCount, subscribersCount, viewsCount, chartData }: DashboardProps) {
  const { token } = theme.useToken();

  return (
    <div className="p-2 space-y-8">
      <div>
        <Title level={2}>Dashboard</Title>
        <Text type="secondary">Welcome back, Admin. Here is what&apos;s happening with your portfolio today.</Text>
      </div>

      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
            <Statistic
              title="Total Posts"
              value={postsCount}
              prefix={<FileTextOutlined style={{ color: token.colorPrimary }} className="mr-2" />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
            <Statistic
              title="Total Projects"
              value={projectsCount}
              prefix={<ProjectOutlined style={{ color: '#52c41a' }} className="mr-2" />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
            <Statistic
              title="Page Views"
              value={viewsCount}
              prefix={<EyeOutlined style={{ color: '#722ed1' }} className="mr-2" />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
            <Statistic
              title="Subscribers"
              value={subscribersCount}
              prefix={<UserOutlined style={{ color: '#fa8c16' }} className="mr-2" />}
            />
          </Card>
        </Col>
      </Row>

      <Divider />

      <DashboardCharts data={chartData} />
    </div>
  );
}
