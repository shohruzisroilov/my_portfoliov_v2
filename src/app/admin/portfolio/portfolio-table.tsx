"use client";

import React from "react";
import { Table, Button, Space, Tag, Typography, message, Modal, Avatar } from "antd";
import {
  PlusOutlined, EditOutlined, DeleteOutlined,
  StarFilled, GithubOutlined, LinkOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { parseJsonArray } from "@/lib/db-utils";

const { Title } = Typography;

interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  thumbnail: string;
  featured: boolean;
  stack: string | string[];
  github: string | null;
  live: string | null;
}

const STACK_COLORS: Record<string, string> = {
  react: "cyan",
  nextjs: "geekblue",
  "next.js": "geekblue",
  typescript: "blue",
  javascript: "gold",
  tailwind: "cyan",
  tailwindcss: "cyan",
  nodejs: "green",
  "node.js": "green",
  prisma: "purple",
  postgresql: "blue",
  sqlite: "orange",
  mongodb: "green",
  python: "gold",
  django: "green",
  vue: "green",
  nuxt: "green",
  svelte: "volcano",
  golang: "cyan",
  rust: "volcano",
  docker: "blue",
  vercel: "default",
  figma: "magenta",
};

function stackColor(tech: string) {
  return STACK_COLORS[tech.toLowerCase()] ?? "default";
}

export function PortfolioTable({
  projects,
  deleteAction,
}: {
  projects: Project[];
  deleteAction: (id: string) => Promise<void>;
}) {
  const router = useRouter();

  const handleDelete = (id: string, title: string) => {
    Modal.confirm({
      title: "Loyihani o'chirish",
      content: `"${title}" loyihasini o'chirishni tasdiqlaysizmi?`,
      okText: "O'chirish",
      okType: "danger",
      cancelText: "Bekor qilish",
      onOk: async () => {
        try {
          await deleteAction(id);
          message.success("Loyiha o'chirildi");
          router.refresh();
        } catch {
          message.error("O'chirishda xatolik");
        }
      },
    });
  };

  const columns = [
    {
      title: "Loyiha",
      key: "project",
      render: (_: unknown, record: Project) => (
        <Space size="middle">
          <Avatar
            shape="square"
            size={48}
            src={record.thumbnail || undefined}
            style={{ borderRadius: 10, background: "#f0f0f0", flexShrink: 0 }}
          >
            {!record.thumbnail && record.title[0]}
          </Avatar>
          <div>
            <div style={{ fontWeight: 600, marginBottom: 2 }}>{record.title}</div>
            <div style={{ fontSize: 12, color: "#999" }}>{record.category} · {record.year}</div>
          </div>
        </Space>
      ),
    },
    {
      title: "Texnologiyalar",
      key: "stack",
      render: (_: unknown, record: Project) => {
        const stack = parseJsonArray(record.stack);
        return (
          <Space size={4} wrap>
            {stack.length > 0
              ? stack.map((tech) => (
                  <Tag key={tech} color={stackColor(tech)} style={{ borderRadius: 6 }}>
                    {tech}
                  </Tag>
                ))
              : <span style={{ color: "#ccc", fontSize: 12 }}>—</span>
            }
          </Space>
        );
      },
    },
    {
      title: "Holat",
      key: "featured",
      render: (_: unknown, record: Project) => (
        record.featured
          ? <Tag color="gold" icon={<StarFilled />} style={{ borderRadius: 6 }}>Featured</Tag>
          : <Tag style={{ borderRadius: 6 }}>Oddiy</Tag>
      ),
    },
    {
      title: "Havolalar",
      key: "links",
      render: (_: unknown, record: Project) => (
        <Space>
          {record.github && (
            <a href={record.github} target="_blank" rel="noopener noreferrer">
              <Button icon={<GithubOutlined />} type="text" size="small" title="GitHub" />
            </a>
          )}
          {record.live && (
            <a href={record.live} target="_blank" rel="noopener noreferrer">
              <Button icon={<LinkOutlined />} type="text" size="small" title="Live Demo" />
            </a>
          )}
          {!record.github && !record.live && <span style={{ color: "#ccc", fontSize: 12 }}>—</span>}
        </Space>
      ),
    },
    {
      title: "",
      key: "actions",
      align: "right" as const,
      render: (_: unknown, record: Project) => (
        <Space>
          <Link href={`/admin/portfolio/${record.id}`}>
            <Button icon={<EditOutlined />} type="text" size="small" />
          </Link>
          <Button
            icon={<DeleteOutlined />}
            type="text"
            danger
            size="small"
            onClick={() => handleDelete(record.id, record.title)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <Title level={3} style={{ margin: 0 }}>Portfolio Loyihalar</Title>
          <Typography.Text type="secondary">Jami {projects.length} ta loyiha</Typography.Text>
        </div>
        <Link href="/admin/portfolio/new">
          <Button type="primary" icon={<PlusOutlined />} size="large"
            style={{ background: "#000", borderColor: "#000", borderRadius: 10 }}>
            Yangi Loyiha
          </Button>
        </Link>
      </div>

      <Table
        columns={columns}
        dataSource={projects.map((p) => ({ ...p, key: p.id }))}
        pagination={{ pageSize: 10, showSizeChanger: false }}
        bordered={false}
        style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
      />
    </div>
  );
}
