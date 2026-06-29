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
import { updateProject } from "../actions";
import { isRedirectError } from "next/dist/client/components/redirect";
import { Project } from "@/types";
import { parseJsonArray } from "@/lib/db-utils";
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
function stackColor(tech: string) { return STACK_COLORS[tech.toLowerCase()] ?? "default"; }

function parseYearRange(year: string): { start: string; end: string } {
  const m = year.match(/(\d{4})\D+(\d{4})/);
  if (m) return { start: m[1], end: m[2] };
  const single = year.match(/(\d{4})/);
  if (single) return { start: single[1], end: single[1] };
  return { start: "", end: "" };
}

export default function EditProjectClient({ params, project }: { params: { id: string }; project: Project }) {
  const stackDisplay = parseJsonArray(project.stack).join(", ");
  const parsed = parseYearRange(project.year || "");
  const startYear = project.startYear || parsed.start;
  const endYear = project.endYear || parsed.end;
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [featured, setFeatured] = useState(project.featured);
  const [previewStack, setPreviewStack] = useState<string[]>(parseJsonArray(project.stack));
  const [thumbUrl, setThumbUrl] = useState(project.thumbnail || "");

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
      const result = await updateProject(params.id, formData);
      if (result?.error) {
        setLoading(false);
        message.error(result.error);
        return;
      }
      message.success("Project updated!");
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
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
        <Link href="/admin/portfolio">
          <Button icon={<ArrowLeftOutlined />} style={{ borderRadius: 10 }} />
        </Link>
        <div>
          <Title level={3} style={{ margin: 0, lineHeight: 1.2 }}>Edit Project</Title>
          <Text type="secondary" style={{ fontSize: 13 }}>{project.title}</Text>
        </div>
        {featured && (
          <Tag color="gold" icon={<StarFilled />} style={{ marginLeft: "auto", borderRadius: 8, padding: "4px 12px" }}>Featured</Tag>
        )}
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ ...project, stack: stackDisplay, startYear, endYear, slug: project.slug || project.id }}
        requiredMark={false}
      >
        <Row gutter={24}>
          <Col xs={24} lg={16}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <Card style={cardStyle} styles={{ body: { padding: 32 } }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
                  <ProjectOutlined style={{ fontSize: 16, color: "#666" }} />
                  <Text strong style={{ fontSize: 15 }}>Main info</Text>
                </div>
                <Row gutter={16}>
                  <Col xs={24} sm={12}>
                    <Form.Item label={<span style={labelStyle}>Project name</span>} name="title" rules={[{ required: true }]}>
                      <Input size="large" style={{ borderRadius: 10 }} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12}>
                    <Form.Item label={<span style={labelStyle}>Category</span>} name="category" rules={[{ required: true }]}>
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
                  label={<span style={labelStyle}>Slug (URL)</span>}
                  name="slug"
                  rules={[
                    { required: true, message: "Enter slug" },
                    { pattern: /^[a-z0-9-]+$/, message: "Lowercase letters, digits and hyphens only" },
                  ]}
                >
                  <Input
                    size="large"
                    style={{ borderRadius: 10 }}
                    addonBefore={<span style={{ fontSize: 12, color: "#999" }}>/portfolio/</span>}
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
                      <Input size="large" maxLength={4} placeholder="2023" style={{ borderRadius: 10 }} />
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
                      <Input size="large" maxLength={4} placeholder="2024" style={{ borderRadius: 10 }} />
                    </Form.Item>
                  </Col>
                </Row>
                <Form.Item label={<span style={labelStyle}>Description</span>} name="description" rules={[{ required: true }]}>
                  <TextArea rows={4} style={{ borderRadius: 10, resize: "none" }} size="large" />
                </Form.Item>
              </Card>

              <Card style={cardStyle} styles={{ body: { padding: 32 } }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
                  <AppstoreOutlined style={{ fontSize: 16, color: "#666" }} />
                  <Text strong style={{ fontSize: 15 }}>Technologies</Text>
                </div>
                <Form.Item label={<span style={labelStyle}>Tech Stack (comma-separated)</span>} name="stack" rules={[{ required: true }]}>
                  <Input
                    size="large"
                    style={{ borderRadius: 10 }}
                    onChange={(e) => setPreviewStack(e.target.value.split(",").map((s) => s.trim()).filter(Boolean))}
                  />
                </Form.Item>
                {previewStack.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: -8 }}>
                    {previewStack.map((tech) => (
                      <Tag key={tech} color={stackColor(tech)} style={{ borderRadius: 8, padding: "4px 10px", fontSize: 13 }}>{tech}</Tag>
                    ))}
                  </div>
                )}
              </Card>

              <Card style={cardStyle} styles={{ body: { padding: 32 } }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
                  <LinkOutlined style={{ fontSize: 16, color: "#666" }} />
                  <Text strong style={{ fontSize: 15 }}>Links</Text>
                </div>
                <Row gutter={16}>
                  <Col xs={24} sm={12}>
                    <Form.Item label={<span style={labelStyle}>GitHub URL</span>} name="github">
                      <Input prefix={<GithubOutlined style={{ color: "#999" }} />} size="large" style={{ borderRadius: 10 }} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12}>
                    <Form.Item label={<span style={labelStyle}>Live Demo URL</span>} name="live">
                      <Input prefix={<LinkOutlined style={{ color: "#999" }} />} size="large" style={{ borderRadius: 10 }} />
                    </Form.Item>
                  </Col>
                </Row>
              </Card>
            </div>
          </Col>

          <Col xs={24} lg={8}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <Card style={cardStyle} styles={{ body: { padding: 24 } }}>
                <Text strong style={{ fontSize: 14, display: "block", marginBottom: 16 }}>Preview</Text>
                <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid #f0f0f0", background: "#fafafa" }}>
                  <div style={{
                    height: 120,
                    background: thumbUrl ? `url(${thumbUrl}) center/cover` : "linear-gradient(135deg,#f5f5f5,#e8e8e8)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {!thumbUrl && <Avatar shape="square" size={48} style={{ background: "#ddd", borderRadius: 10 }}>{project.title[0]}</Avatar>}
                  </div>
                  <div style={{ padding: "12px 14px" }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{project.title}</div>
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

              <Card style={cardStyle} styles={{ body: { padding: 24 } }}>
                <Text strong style={{ fontSize: 14, display: "block", marginBottom: 12 }}>Thumbnail</Text>
                <Form.Item name="thumbnail" rules={[{ required: true, message: "Image URL or upload" }]} noStyle>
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

              <Card style={cardStyle} styles={{ body: { padding: 24 } }}>
                <div
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "14px 16px",
                    background: featured ? "#fffbe6" : "#fafafa",
                    borderRadius: 10,
                    border: `1px solid ${featured ? "#ffe58f" : "#f0f0f0"}`,
                    cursor: "pointer",
                  }}
                  onClick={() => { const v = !featured; setFeatured(v); form.setFieldValue("featured", v); }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {featured ? <StarFilled style={{ color: "#faad14", fontSize: 18 }} /> : <StarOutlined style={{ color: "#ccc", fontSize: 18 }} />}
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13, color: featured ? "#d48806" : "#666" }}>Featured</div>
                      <div style={{ fontSize: 11, color: "#999" }}>Visible on homepage</div>
                    </div>
                  </div>
                  <Form.Item name="featured" valuePropName="checked" noStyle>
                    <Switch checked={featured} onChange={(v) => setFeatured(v)} style={{ background: featured ? "#faad14" : undefined }} />
                  </Form.Item>
                </div>
              </Card>

              <Divider style={{ margin: "4px 0" }} />

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <Button
                  type="primary" htmlType="submit" size="large" icon={<SaveOutlined />}
                  loading={loading} block
                  style={{ borderRadius: 10, height: 48, background: "#000", borderColor: "#000", fontWeight: 600 }}
                >
                  Save
                </Button>
                <Link href="/admin/portfolio">
                  <Button size="large" block style={{ borderRadius: 10, height: 44 }}>Cancel</Button>
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Form>
    </div>
  );
}
