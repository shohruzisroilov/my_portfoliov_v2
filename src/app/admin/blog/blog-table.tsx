"use client";

import React from "react";
import { Table, Button, Space, Tag, Badge, Typography, message, Modal } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import Link from "next/link";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { parseJsonArray } from "@/lib/db-utils";

const { Title } = Typography;

interface Post {
  id: string;
  title: string;
  slug: string;
  date: Date | string;
  language: string;
  published: boolean;
  tags: string | string[];
}

const TAG_COLORS = [
  "blue", "geekblue", "purple", "magenta", "red",
  "volcano", "orange", "gold", "lime", "green", "cyan",
];

function tagColor(tag: string) {
  let hash = 0;
  for (let i = 0; i < tag.length; i++) hash = tag.charCodeAt(i) + ((hash << 5) - hash);
  return TAG_COLORS[Math.abs(hash) % TAG_COLORS.length];
}

export function BlogTable({
  posts,
  deleteAction,
}: {
  posts: Post[];
  deleteAction: (id: string) => Promise<void>;
}) {
  const router = useRouter();

  const handleDelete = (id: string, title: string) => {
    Modal.confirm({
      title: "Delete post",
      content: `Are you sure you want to delete "${title}"?`,
      okText: "Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        try {
          await deleteAction(id);
          message.success("Post deleted");
          router.refresh();
        } catch {
          message.error("Delete error");
        }
      },
    });
  };

  const columns = [
    {
      title: "Post",
      key: "post",
      render: (_: unknown, record: Post) => (
        <div>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>{record.title}</div>
          <div style={{ fontSize: 12, color: "#999" }}>{record.slug}</div>
        </div>
      ),
    },
    {
      title: "Tags",
      key: "tags",
      render: (_: unknown, record: Post) => {
        const tags = parseJsonArray(record.tags);
        return (
          <Space size={4} wrap>
            {tags.length > 0
              ? tags.map((tag) => (
                  <Tag key={tag} color={tagColor(tag)} style={{ borderRadius: 6 }}>
                    {tag}
                  </Tag>
                ))
              : <span style={{ color: "#ccc", fontSize: 12 }}>—</span>
            }
          </Space>
        );
      },
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (date: string | Date) => (
        <span style={{ fontSize: 13, color: "#666" }}>
          {format(new Date(date), "dd MMM, yyyy")}
        </span>
      ),
    },
    {
      title: "Language",
      dataIndex: "language",
      key: "language",
      render: (lang: string) => {
        const color = lang === "EN" ? "blue" : lang === "RU" ? "red" : "green";
        return (
          <Tag color={color} style={{ borderRadius: 6 }}>
            {lang}
          </Tag>
        );
      },
    },
    {
      title: "Status",
      dataIndex: "published",
      key: "published",
      render: (published: boolean) => (
        <Badge
          status={published ? "success" : "default"}
          text={published ? "Published" : "Draft"}
        />
      ),
    },
    {
      title: "",
      key: "actions",
      align: "right" as const,
      render: (_: unknown, record: Post) => (
        <Space>
          <Link href={`/admin/blog/${record.id}`}>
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
          <Title level={3} style={{ margin: 0 }}>Blog Posts</Title>
          <Typography.Text type="secondary">{posts.length} total posts</Typography.Text>
        </div>
        <Link href="/admin/blog/new">
          <Button type="primary" icon={<PlusOutlined />} size="large"
            style={{ background: "#000", borderColor: "#000", borderRadius: 10 }}>
            New Post
          </Button>
        </Link>
      </div>

      <Table
        columns={columns}
        dataSource={posts.map((p) => ({ ...p, key: p.id }))}
        pagination={{ pageSize: 10, showSizeChanger: false }}
        bordered={false}
        scroll={{ x: "max-content" }}
        style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
      />
    </div>
  );
}
