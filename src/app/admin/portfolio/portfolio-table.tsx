"use client";

import React from "react";
import { Table, Button, Space, Tag, Typography, message, Modal, Avatar } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined, StarFilled } from "@ant-design/icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Project } from "@/types";

const { Title } = Typography;

export function PortfolioTable({ projects, deleteAction }: { projects: Project[], deleteAction: (id: string) => Promise<void> }) {
  const router = useRouter();

  const handleDelete = (id: string, title: string) => {
    Modal.confirm({
      title: "Delete Project",
      content: `Are you sure you want to delete "${title}"?`,
      okText: "Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        try {
          await deleteAction(id);
          message.success("Project deleted successfully");
          router.refresh();
        } catch {
          message.error("Failed to delete project");
        }
      },
    });
  };

  const columns = [
    {
      title: "Project",
      key: "project",
      render: (_: unknown, record: Project) => (
        <Space size="middle">
          <Avatar 
            shape="square" 
            size={48} 
            src={record.thumbnail} 
            icon={!record.thumbnail && <StarFilled />} 
          />
          <div>
            <div className="font-bold">{record.title}</div>
            <div className="text-xs text-gray-400">{record.category}</div>
          </div>
        </Space>
      ),
    },
    {
      title: "Year",
      dataIndex: "year",
      key: "year",
    },
    {
      title: "Status",
      dataIndex: "featured",
      key: "featured",
      render: (featured: boolean) => (
        featured ? <Tag color="gold" icon={<StarFilled />}>Featured</Tag> : <Tag>Standard</Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      align: "right" as const,
      render: (_: unknown, record: Project) => (
        <Space size="middle">
          <Link href={`/admin/portfolio/${record.id}`}>
            <Button icon={<EditOutlined />} type="text" />
          </Link>
          <Button 
            icon={<DeleteOutlined />} 
            type="text" 
            danger 
            onClick={() => handleDelete(record.id, record.title)} 
          />
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <Title level={3} style={{ margin: 0 }}>Portfolio Projects</Title>
          <Typography.Text type="secondary">Manage your showcase work.</Typography.Text>
        </div>
        <Link href="/admin/portfolio/new">
          <Button type="primary" icon={<PlusOutlined />} size="large">
            New Project
          </Button>
        </Link>
      </div>

      <Table 
        columns={columns} 
        dataSource={projects.map(p => ({ ...p, key: p.id }))} 
        pagination={{ pageSize: 10 }}
        bordered={false}
        className="shadow-sm rounded-xl overflow-hidden"
      />
    </div>
  );
}
