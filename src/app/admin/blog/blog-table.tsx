"use client";

import React from "react";
import { Table, Button, Space, Tag, Typography, message, Modal } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import Link from "next/link";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { Post } from "@/types";

const { Title } = Typography;

export function BlogTable({ posts, deleteAction }: { posts: Post[], deleteAction: (id: string) => Promise<void> }) {
  const router = useRouter();

  const handleDelete = (id: string, title: string) => {
    Modal.confirm({
      title: "Delete Post",
      content: `Are you sure you want to delete "${title}"?`,
      okText: "Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        try {
          await deleteAction(id);
          message.success("Post deleted successfully");
          router.refresh();
        } catch {
          message.error("Failed to delete post");
        }
      },
    });
  };

  const columns = [
    {
      title: "Title",
      dataKey: "title",
      key: "title",
      render: (_: unknown, record: Post) => (
        <div>
          <div className="font-bold">{record.title}</div>
          <div className="text-xs text-gray-400">{record.slug}</div>
        </div>
      ),
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (date: string | Date) => format(new Date(date), "MMM dd, yyyy"),
    },
    {
      title: "Language",
      dataIndex: "language",
      key: "language",
      render: (lang: string) => (
        <Tag color={lang === "EN" ? "blue" : "green"}>{lang}</Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      align: "right" as const,
      render: (_: unknown, record: Post) => (
        <Space size="middle">
          <Link href={`/admin/blog/${record.id}`}>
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
          <Title level={3} style={{ margin: 0 }}>Blog Posts</Title>
          <Typography.Text type="secondary">Manage your blog content.</Typography.Text>
        </div>
        <Link href="/admin/blog/new">
          <Button type="primary" icon={<PlusOutlined />} size="large">
            New Post
          </Button>
        </Link>
      </div>

      <Table 
        columns={columns} 
        dataSource={posts.map(p => ({ ...p, key: p.id }))} 
        pagination={{ pageSize: 10 }}
        bordered={false}
        className="shadow-sm rounded-xl overflow-hidden"
      />
    </div>
  );
}
