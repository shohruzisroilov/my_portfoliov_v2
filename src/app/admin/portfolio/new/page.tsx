"use client";

import React, { useState } from "react";
import {
  Form, Input, Button, Switch, Card,
  Typography, message, Tag, Row, Col, Avatar, Divider,
} from "antd";
import {
  ArrowLeftOutlined, SaveOutlined, StarOutlined, StarFilled,
  ProjectOutlined, GithubOutlined, LinkOutlined, AppstoreOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { createProject } from "../actions";
import { isRedirectError } from "next/dist/client/components/redirect";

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

export default function NewProjectPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [featured, setFeatured] = useState(false);
  const [previewStack, setPreviewStack] = useState<string[]>([]);
  const [thumbUrl, setThumbUrl] = useState("");
  const [title, setTitle] = useState("");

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
      await createProject(formData);
      message.success("Loyiha muvaffaqiyatli yaratildi!");
    } catch (error) {
      if (isRedirectError(error)) throw error;
      setLoading(false);
      message.error("Xatolik yuz berdi.");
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
          <Title level={3} style={{ margin: 0, lineHeight: 1.2 }}>Yangi Loyiha</Title>
          <Text type="secondary" style={{ fontSize: 13 }}>Portfolio uchun yangi loyiha qo&apos;shing</Text>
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
                  <Text strong style={{ fontSize: 15 }}>Asosiy ma&apos;lumotlar</Text>
                </div>

                <Row gutter={16}>
                  <Col xs={24} sm={14}>
                    <Form.Item
                      label={<span style={labelStyle}>Loyiha nomi</span>}
                      name="title"
                      rules={[{ required: true, message: "Nom kiriting" }]}
                    >
                      <Input
                        placeholder="Masalan: My Portfolio"
                        size="large"
                        style={{ borderRadius: 10 }}
                        onChange={(e) => setTitle(e.target.value)}
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={12} sm={6}>
                    <Form.Item
                      label={<span style={labelStyle}>Kategoriya</span>}
                      name="category"
                      rules={[{ required: true, message: "Kategoriya kiriting" }]}
                    >
                      <Input placeholder="Web App" size="large" style={{ borderRadius: 10 }} />
                    </Form.Item>
                  </Col>
                  <Col xs={12} sm={4}>
                    <Form.Item
                      label={<span style={labelStyle}>Yil</span>}
                      name="year"
                      rules={[{ required: true }]}
                    >
                      <Input placeholder="2024" size="large" style={{ borderRadius: 10 }} />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  label={<span style={labelStyle}>Tavsif</span>}
                  name="description"
                  rules={[{ required: true, message: "Tavsif kiriting" }]}
                >
                  <TextArea
                    rows={4}
                    placeholder="Loyiha haqida batafsil ma'lumot..."
                    style={{ borderRadius: 10, resize: "none" }}
                    size="large"
                  />
                </Form.Item>
              </Card>

              {/* Tech stack */}
              <Card style={cardStyle} styles={{ body: { padding: 32 } }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
                  <AppstoreOutlined style={{ fontSize: 16, color: "#666" }} />
                  <Text strong style={{ fontSize: 15 }}>Texnologiyalar</Text>
                </div>

                <Form.Item
                  label={<span style={labelStyle}>Tech Stack (vergul bilan)</span>}
                  name="stack"
                  rules={[{ required: true, message: "Stack kiriting" }]}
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
                  <Text strong style={{ fontSize: 15 }}>Havolalar</Text>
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
                <Text strong style={{ fontSize: 14, display: "block", marginBottom: 16 }}>Ko&apos;rinish</Text>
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
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{title || "Loyiha nomi"}</div>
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
                <Form.Item name="thumbnail" noStyle>
                  <Input
                    placeholder="Rasm URL manzili"
                    style={{ borderRadius: 10 }}
                    onChange={(e) => setThumbUrl(e.target.value)}
                  />
                </Form.Item>
                <Text type="secondary" style={{ fontSize: 11, display: "block", marginTop: 8 }}>
                  Maslahat: imgbb.com yoki Cloudinary ishlatib URL oling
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
                      <div style={{ fontSize: 11, color: "#999" }}>Bosh sahifada ko&apos;rinadi</div>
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
                  Loyihani saqlash
                </Button>
                <Link href="/admin/portfolio">
                  <Button size="large" block style={{ borderRadius: 10, height: 44 }}>
                    Bekor qilish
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
