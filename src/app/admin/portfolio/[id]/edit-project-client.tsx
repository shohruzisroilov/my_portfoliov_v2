"use client";

import React from "react";
import { Form, Input, Button, Space, Typography, message, Switch, Spin } from "antd";
import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons";
import Link from "next/link";
import { updateProject } from "../actions";
import { Project } from "@/types";

const { Title } = Typography;
const { TextArea } = Input;

export default function EditProjectClient({ params, project }: { params: { id: string }, project: Project }) {
  const [form] = Form.useForm();

  const onFinish = async (values: Record<string, unknown>) => {
    try {
      const formData = new FormData();
      Object.keys(values).forEach(key => {
        if (key === 'featured') {
            if (values[key]) formData.append(key, 'on');
        } else {
            formData.append(key, (values[key] as string) || "");
        }
      });
      
      await updateProject(params.id, formData);
      message.success("Project updated successfully!");
    } catch {
      message.error("Failed to update project.");
    }
  };

  if (!project) return <div className="p-20 text-center"><Spin size="large" /></div>;

  const stackArray = JSON.parse(project.stack as unknown as string) as string[];
  const stackDisplay = stackArray.join(", ");

  return (
    <div className="max-w-4xl">
      <div className="mb-8 flex items-center gap-4">
        <Link href="/admin/portfolio">
          <Button icon={<ArrowLeftOutlined />} type="text" />
        </Link>
        <Title level={3} style={{ margin: 0 }}>Edit Project</Title>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm"
        initialValues={{ 
            ...project,
            stack: stackDisplay
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <Form.Item
            label="Project Title"
            name="title"
            rules={[{ required: true, message: 'Please enter project title' }]}
          >
            <Input placeholder="Enter project name" size="large" />
          </Form.Item>

          <Form.Item
            label="Category"
            name="category"
            rules={[{ required: true, message: 'Please enter category' }]}
          >
            <Input placeholder="e.g. Web App, Mobile" size="large" />
          </Form.Item>

          <Form.Item
            label="Year"
            name="year"
            rules={[{ required: true }]}
          >
            <Input placeholder="e.g. 2024" size="large" />
          </Form.Item>

          <Form.Item
            label="Thumbnail URL"
            name="thumbnail"
            rules={[{ required: true }]}
          >
            <Input placeholder="Image URL" size="large" />
          </Form.Item>
        </div>

        <Form.Item
          label="Tech Stack (comma separated)"
          name="stack"
          rules={[{ required: true }]}
        >
          <Input placeholder="React, Node.js, Tailwind" size="large" />
        </Form.Item>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <Form.Item
            label="GitHub URL (Optional)"
            name="github"
          >
            <Input placeholder="https://github.com/..." size="large" />
          </Form.Item>

          <Form.Item
            label="Live Demo URL (Optional)"
            name="live"
          >
            <Input placeholder="https://..." size="large" />
          </Form.Item>
        </div>

        <Form.Item
          label="Featured Project"
          name="featured"
          valuePropName="checked"
        >
          <Switch />
        </Form.Item>

        <Form.Item
          label="Description"
          name="description"
          rules={[{ required: true }]}
        >
          <TextArea rows={4} placeholder="Detailed description of the project" size="large" />
        </Form.Item>

        <Form.Item className="mt-8">
          <Space size="middle">
            <Button type="primary" htmlType="submit" size="large" icon={<SaveOutlined />}>
              Update Project
            </Button>
            <Link href="/admin/portfolio">
              <Button size="large">Cancel</Button>
            </Link>
          </Space>
        </Form.Item>
      </Form>
    </div>
  );
}
