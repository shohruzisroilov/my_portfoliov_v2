"use client";

import React from "react";
import { Table, Button, Space, Typography, message, Modal, Pagination } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import Link from "next/link";
import { format } from "date-fns";
import { useRouter } from "next/navigation";

const { Title } = Typography;

const C = {
  border: "#ededed",
  text: "#0a0a0a",
  muted: "#6b7280",
  faint: "#9ca3af",
};

interface Post {
  id: string;
  title: string;
  slug: string;
  date: Date | string;
  published: boolean;
}

function StatusPill({ published }: { published: boolean }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      fontSize: 12, fontWeight: 500,
      color: published ? C.text : C.faint,
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: "50%",
        background: published ? C.text : "#d4d4d8",
      }} />
      {published ? "Published" : "Draft"}
    </span>
  );
}

export function BlogTable({
  posts,
  deleteAction,
  total,
  page,
  pageSize,
}: {
  posts: Post[];
  deleteAction: (id: string) => Promise<void>;
  total: number;
  page: number;
  pageSize: number;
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
          <div style={{ fontWeight: 600, marginBottom: 3, color: C.text }}>{record.title}</div>
          <div style={{ fontSize: 12, color: C.faint }}>/{record.slug}</div>
        </div>
      ),
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (date: string | Date) => (
        <span style={{ fontSize: 13, color: C.muted }}>
          {format(new Date(date), "dd MMM, yyyy")}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "published",
      key: "published",
      render: (published: boolean) => <StatusPill published={published} />,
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
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <Title level={4} style={{ margin: 0, fontWeight: 600, letterSpacing: -0.3 }}>Blog Posts</Title>
          <Typography.Text style={{ color: C.muted, fontSize: 14 }}>{total} total</Typography.Text>
        </div>
        <Link href="/admin/blog/new">
          <Button type="primary" icon={<PlusOutlined />}
            style={{ background: C.text, borderColor: C.text, borderRadius: 8, fontWeight: 500 }}>
            New Post
          </Button>
        </Link>
      </div>

      <div style={{ border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
        <Table
          columns={columns}
          dataSource={posts.map((p) => ({ ...p, key: p.id }))}
          pagination={false}
          bordered={false}
          scroll={{ x: "max-content" }}
        />
      </div>

      {total > pageSize && (
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <Pagination
            current={page}
            pageSize={pageSize}
            total={total}
            showSizeChanger={false}
            onChange={(p) => router.push(`/admin/blog?page=${p}`)}
          />
        </div>
      )}
    </div>
  );
}
