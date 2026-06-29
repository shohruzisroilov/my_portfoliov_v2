"use client";

import React, { useState } from "react";
import {
  Form, Input, Button, AutoComplete, Switch, Card,
  Typography, message, Tag, Row, Col, Avatar, Divider,
} from "antd";
import {
  ArrowLeftOutlined, SaveOutlined, StarOutlined, StarFilled,
  ProjectOutlined, GithubOutlined, LinkOutlined, AppstoreOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { createProject } from "../actions";
import { isRedirectError } from "next/dist/client/components/redirect";
import { ThumbnailInput } from "../components/thumbnail-input";
import { PROJECT_CATEGORIES } from "@/lib/constants";

const { Title, Text } = Typography;
const { TextArea } = Input;

const STACK_COLORS: Record<string, string> = {
  react: "cyan", nextjs: "geekblue", "next.js": "geekblue",
  typescript: "blue", javascript: "gold", tailwind: "cyan",
  tailwindcss: "cyan", nodejs: "green", "node.js": "green",
  prisma: "purple", postgresql: "blue", sqlite: "orange",
  mongodb: "green", python: "gold", figma: "magenta",
  docker: "blue", vue: "green", svelte: "volcano",
};
function stackColor(tech: string) {
  return STACK_COLORS[tech.toLowerCase()] ?? "default";
}

function slugify(text: string) {
  const slug = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return slug.slice(0, 80).replace(/-$/, "");
}

export default function NewProjectPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [featured, setFeatured] = useState(false);
  const [previewStack, setPreviewStack] = useState<string[]>([]);
  const [thumbUrl, setThumbUrl] = useState("");
  const [title, setTitle] = useState("");
  const slugEdited = React.useRef(false);

  const onFinish = async (values: Record<string, unknown>) => {
    setLoading(true);
    try {
      const formData = new FormData();
      Object.keys(values).forEach((key) => {
        if (key === "featured") {
          if (values[key]) formData.append(key, "on");
        } else {
          formData.append(key, String(values[key] ?? ""));
        }
      });
      const result = await createProject(formData);
      if (result?.error) {
        setLoading(false);
        message.error(result.error);
        return;
      }
      message.success("Project created successfully!");
    } catch (error) {
      if (isRedirectError(error)) throw error;
      setLoading(false);
      message.error("An error occurred");
    }
  };

  const cardStyle = { borderRadius: 16, border: "1px solid #f0f0f0", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" };
  const labelStyle = { fontWeight: 600, color: "#111" };

  return (
    <div style={{ padding: "8px 0", minHeight: "100%" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
        <Link href="/admin/portfolio">
          <Button icon={<ArrowLeftOutlined />} style={{ borderRadius: 10 }} />
        </Link>
        <div>
          <Title level={3} style={{ margin: 0, lineHeight: 1.2 }}>New Project</Title>
          <Text type="secondary" style={{ fontSize: 13 }}>Add a new project to the portfolio</Text>
        </div>
        {featured && (
          <Tag color="gold" icon={<StarFilled />} style={{ marginLeft: "auto", borderRadius: 8, padding: "4px 12px" }}>
            Featured
          </Tag>
        )}
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ featured: false }}
        requiredMark={false}
      >
        <Row gutter={24}>
          {/* Main form — left */}
          <Col xs={24} lg={16}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

              {/* Basic info */}
              <Card style={cardStyle} styles={{ body: { padding: 32 } }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
                  <ProjectOutlined style={{ fontSize: 16, color: "#666" }} />
                  <Text strong style={{ fontSize: 15 }}>Main info</Text>
                </div>

                <Row gutter={16}>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      label={<span style={labelStyle}>Project name</span>}
                      name="title"
                      rules={[{ required: true, message: "Enter name" }]}
                    >
                      <Input
                        placeholder="e.g.: My Portfolio"
                        size="large"
                        style={{ borderRadius: 10 }}
                        onChange={(e) => {
                          setTitle(e.target.value);
                          if (!slugEdited.current) {
                            form.setFieldValue("slug", slugify(e.target.value));
                          }
                        }}
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      label={<span style={labelStyle}>Category</span>}
                      name="category"
                      rules={[{ required: true, message: "Select category" }]}
                    >
                      <AutoComplete
                        placeholder="Type or pick a category"
                        size="large"
                        style={{ width: "100%" }}
                        options={PROJECT_CATEGORIES.map((c) => ({ value: c }))}
                        filterOption={(input, option) =>
                          (option?.value as string).toLowerCase().includes(input.toLowerCase())
                        }
                      />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  label={
                    <span style={labelStyle}>
                      Slug (URL)
                      <span style={{ fontWeight: 400, color: "#aaa", fontSize: 12, marginLeft: 6 }}>— auto</span>
                    </span>
                  }
                  name="slug"
                  rules={[
                    { required: true, message: "Enter slug" },
                    { pattern: /^[a-z0-9-]+$/, message: "Lowercase letters, digits and hyphens only" },
                  ]}
                >
                  <Input
                    placeholder="my-portfolio"
                    size="large"
                    style={{ borderRadius: 10 }}
                    addonBefore={<span style={{ fontSize: 12, color: "#999" }}>/portfolio/</span>}
                    onChange={() => { slugEdited.current = true; }}
                  />
                </Form.Item>

                <Row gutter={16}>
                  <Col xs={12}>
                    <Form.Item
                      label={<span style={labelStyle}>Start year</span>}
                      name="startYear"
                      rules={[
                        { required: true, message: "Enter start year" },
                        { pattern: /^\d{4}$/, message: "4-digit year" },
                      ]}
                    >
                      <Input placeholder="2023" size="large" maxLength={4} style={{ borderRadius: 10 }} />
                    </Form.Item>
                  </Col>
                  <Col xs={12}>
                    <Form.Item
                      label={<span style={labelStyle}>End year</span>}
                      name="endYear"
                      rules={[
                        { required: true, message: "Enter end year" },
                        { pattern: /^\d{4}$/, message: "4-digit year" },
                      ]}
                    >
                      <Input placeholder="2024" size="large" maxLength={4} style={{ borderRadius: 10 }} />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  label={<span style={labelStyle}>Description</span>}
                  name="description"
                  rules={[{ required: true, message: "Enter description" }]}
                >
                  <TextArea
                    rows={4}
                    placeholder="Detailed info about the project..."
                    style={{ borderRadius: 10, resize: "none" }}
                    size="large"
                  />
                </Form.Item>
              </Card>

              {/* Tech stack */}
              <Card style={cardStyle} styles={{ body: { padding: 32 } }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
                  <AppstoreOutlined style={{ fontSize: 16, color: "#666" }} />
                  <Text strong style={{ fontSize: 15 }}>Technologies</Text>
                </div>

                <Form.Item
                  label={<span style={labelStyle}>Tech Stack (comma-separated)</span>}
                  name="stack"
                  rules={[{ required: true, message: "Enter stack" }]}
                >
                  <Input
                    placeholder="React, Next.js, Tailwind, Prisma"
                    size="large"
                    style={{ borderRadius: 10 }}
                    onChange={(e) =>
                      setPreviewStack(e.target.value.split(",").map((s) => s.trim()).filter(Boolean))
                    }
                  />
                </Form.Item>

                {previewStack.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: -8 }}>
                    {previewStack.map((tech) => (
                      <Tag key={tech} color={stackColor(tech)} style={{ borderRadius: 8, padding: "4px 10px", fontSize: 13 }}>
                        {tech}
                      </Tag>
                    ))}
                  </div>
                )}
              </Card>

              {/* Links */}
              <Card style={cardStyle} styles={{ body: { padding: 32 } }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
                  <LinkOutlined style={{ fontSize: 16, color: "#666" }} />
                  <Text strong style={{ fontSize: 15 }}>Links</Text>
                </div>
                <Row gutter={16}>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      label={<span style={labelStyle}>GitHub URL</span>}
                      name="github"
                    >
                      <Input
                        prefix={<GithubOutlined style={{ color: "#999" }} />}
                        placeholder="https://github.com/..."
                        size="large"
                        style={{ borderRadius: 10 }}
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      label={<span style={labelStyle}>Live Demo URL</span>}
                      name="live"
                    >
                      <Input
                        prefix={<LinkOutlined style={{ color: "#999" }} />}
                        placeholder="https://..."
                        size="large"
                        style={{ borderRadius: 10 }}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Card>
            </div>
          </Col>

          {/* Sidebar — right */}
          <Col xs={24} lg={8}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

              {/* Preview card */}
              <Card style={cardStyle} styles={{ body: { padding: 24 } }}>
                <Text strong style={{ fontSize: 14, display: "block", marginBottom: 16 }}>Preview</Text>
                <div style={{
                  borderRadius: 12,
                  overflow: "hidden",
                  border: "1px solid #f0f0f0",
                  background: "#fafafa",
                }}>
                  <div style={{
                    height: 120,
                    background: thumbUrl ? `url(${thumbUrl}) center/cover` : "linear-gradient(135deg,#f5f5f5,#e8e8e8)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                    {!thumbUrl && (
                      <Avatar shape="square" size={48} style={{ background: "#ddd", borderRadius: 10 }}>
                        {title ? title[0].toUpperCase() : "?"}
                      </Avatar>
                    )}
                  </div>
                  <div style={{ padding: "12px 14px" }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{title || "Project name"}</div>
                    {previewStack.length > 0 && (
                      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 8 }}>
                        {previewStack.slice(0, 3).map((t) => (
                          <Tag key={t} color={stackColor(t)} style={{ borderRadius: 4, fontSize: 11, margin: 0 }}>{t}</Tag>
                        ))}
                        {previewStack.length > 3 && <Tag style={{ borderRadius: 4, fontSize: 11, margin: 0 }}>+{previewStack.length - 3}</Tag>}
                      </div>
                    )}
                  </div>
                </div>
              </Card>

              {/* Thumbnail */}
              <Card style={cardStyle} styles={{ body: { padding: 24 } }}>
                <Text strong style={{ fontSize: 14, display: "block", marginBottom: 12 }}>Thumbnail</Text>
                <Form.Item
                  name="thumbnail"
                  rules={[{ required: true, message: "Image URL or upload" }]}
                  noStyle
                >
                  <ThumbnailInput
                    value={thumbUrl}
                    onChange={(v) => {
                      setThumbUrl(v);
                      form.setFieldValue("thumbnail", v);
                    }}
                  />
                </Form.Item>
                <Text type="secondary" style={{ fontSize: 11, display: "block", marginTop: 8 }}>
                  Upload from computer or enter external URL
                </Text>
              </Card>

              {/* Featured */}
              <Card style={cardStyle} styles={{ body: { padding: 24 } }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "14px 16px",
                    background: featured ? "#fffbe6" : "#fafafa",
                    borderRadius: 10,
                    border: `1px solid ${featured ? "#ffe58f" : "#f0f0f0"}`,
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    const newVal = !featured;
                    setFeatured(newVal);
                    form.setFieldValue("featured", newVal);
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {featured ? (
                      <StarFilled style={{ color: "#faad14", fontSize: 18 }} />
                    ) : (
                      <StarOutlined style={{ color: "#ccc", fontSize: 18 }} />
                    )}
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13, color: featured ? "#d48806" : "#666" }}>
                        Featured
                      </div>
                      <div style={{ fontSize: 11, color: "#999" }}>Visible on homepage</div>
                    </div>
                  </div>
                  <Form.Item name="featured" valuePropName="checked" noStyle>
                    <Switch
                      checked={featured}
                      onChange={(val) => setFeatured(val)}
                      style={{ background: featured ? "#faad14" : undefined }}
                    />
                  </Form.Item>
                </div>
              </Card>

              <Divider style={{ margin: "4px 0" }} />

              {/* Actions */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  icon={<SaveOutlined />}
                  loading={loading}
                  block
                  style={{ borderRadius: 10, height: 48, background: "#000", borderColor: "#000", fontWeight: 600 }}
                >
                  Save Project
                </Button>
                <Link href="/admin/portfolio">
                  <Button size="large" block style={{ borderRadius: 10, height: 44 }}>
                    Cancel
                  </Button>
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Form>
    </div>
  );
}
