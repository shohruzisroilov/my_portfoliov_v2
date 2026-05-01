"use client";

import React from "react";
import { Form, Input, Button, Select, Space, Typography, message, Spin } from "antd";
import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons";
import Link from "next/link";
import { updatePost } from "../actions";
import { Post } from "@/types";

const { Title } = Typography;
const { TextArea } = Input;

export default function EditPostPage({ params, post }: { params: { id: string }, post: Post }) {
  const [form] = Form.useForm();

  // If post is passed from server component, we use it. 
  // Otherwise, we might need to fetch it (but here we assume it's passed or we use params)
  
  const onFinish = async (values: Record<string, string>) => {
    try {
      const formData = new FormData();
      Object.keys(values).forEach(key => {
        formData.append(key, values[key]);
      });
      
      await updatePost(params.id, formData);
      message.success("Post updated successfully!");
    } catch {
      message.error("Failed to update post.");
    }
  };

  if (!post) return <div className="p-20 text-center"><Spin size="large" /></div>;

  const tagsArray = JSON.parse(post.tags as unknown as string) as string[];
  const tagsDisplay = tagsArray.join(", ");

  return (
    <div className="max-w-4xl">
      <div className="mb-8 flex items-center gap-4">
        <Link href="/admin/blog">
          <Button icon={<ArrowLeftOutlined />} type="text" />
        </Link>
        <Title level={3} style={{ margin: 0 }}>Edit Blog Post</Title>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm"
        initialValues={{ 
            ...post,
            tags: tagsDisplay
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <Form.Item
            label="Post Title"
            name="title"
            rules={[{ required: true, message: 'Please enter post title' }]}
          >
            <Input placeholder="Enter post title" size="large" />
          </Form.Item>

          <Form.Item
            label="Slug"
            name="slug"
            rules={[{ required: true, message: 'Please enter slug' }]}
          >
            <Input placeholder="post-url-slug" size="large" />
          </Form.Item>

          <Form.Item
            label="Language"
            name="language"
            rules={[{ required: true }]}
          >
            <Select size="large">
              <Select.Option value="EN">English</Select.Option>
              <Select.Option value="UZ">Uzbek</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Read Time"
            name="readTime"
            rules={[{ required: true }]}
          >
            <Input placeholder="e.g. 5 min" size="large" />
          </Form.Item>
        </div>

        <Form.Item
          label="Tags (comma separated)"
          name="tags"
        >
          <Input placeholder="Nextjs, React, Design" size="large" />
        </Form.Item>

        <Form.Item
          label="Excerpt"
          name="excerpt"
          rules={[{ required: true }]}
        >
          <TextArea rows={2} placeholder="Brief summary of the post" size="large" />
        </Form.Item>

        <Form.Item
          label="Content (Markdown)"
          name="content"
          rules={[{ required: true }]}
        >
          <TextArea rows={12} placeholder="Write your post content here..." size="large" className="font-mono" />
        </Form.Item>

        <Form.Item className="mt-8">
          <Space size="middle">
            <Button type="primary" htmlType="submit" size="large" icon={<SaveOutlined />}>
              Update Post
            </Button>
            <Link href="/admin/blog">
              <Button size="large">Cancel</Button>
            </Link>
          </Space>
        </Form.Item>
      </Form>
    </div>
  );
}
