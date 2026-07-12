"use client";

import React, { useState } from "react";
import {
  Form, Input, Button, Switch, Card,
  Typography, message, Row, Col, DatePicker,
} from "antd";
import {
  ArrowLeftOutlined, SaveOutlined, EyeOutlined,
  FileTextOutlined, LinkOutlined, CalendarOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import dayjs, { Dayjs } from "dayjs";
import { updatePost } from "../actions";
import { isRedirectError } from "next/dist/client/components/redirect";
import { Post } from "@/types";
import { RichTextEditor } from "../components/rich-text-editor";

const { Title, Text } = Typography;

function isEmptyHtml(html: string) {
  return html.replace(/<(p|br)[^>]*>/gi, "").replace(/<\/p>/gi, "").replace(/&nbsp;/gi, "").trim() === "";
}

function slugify(text: string) {
  const slug = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  if (slug.length <= 80) return slug;
  const trimmed = slug.slice(0, 80);
  return trimmed.endsWith("-") ? trimmed.slice(0, -1) : trimmed.replace(/-[^-]*$/, "");
}

export default function EditPostPage({ params, post }: { params: { id: string }; post: Post }) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [published, setPublished] = useState(post.published);
  const [currentTitle, setCurrentTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);

  const onFinish = async (values: { title: string; slug: string; date: Dayjs; published?: boolean }) => {
    if (isEmptyHtml(content)) {
      message.error("Enter content");
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("slug", values.slug);
      formData.append("date", (values.date ?? dayjs()).toISOString());
      formData.append("content", content);
      if (values.published) formData.append("published", "on");
      const result = await updatePost(params.id, formData);
      if (result?.error) {
        setLoading(false);
        message.error(result.error);
      }
    } catch (error) {
      if (isRedirectError(error)) throw error;
      setLoading(false);
      message.error(error instanceof Error ? error.message : "An error occurred");
    }
  };

  const cardStyle = { borderRadius: 12, border: "1px solid #ededed", boxShadow: "none" };
  const labelStyle = { fontWeight: 600, color: "#0a0a0a" };

  return (
    <div style={{ padding: "8px 0", minHeight: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
        <Link href="/admin/blog">
          <Button icon={<ArrowLeftOutlined />} style={{ borderRadius: 10 }} />
        </Link>
        <div>
          <Title level={3} style={{ margin: 0, lineHeight: 1.2 }}>Edit Post</Title>
          <Text type="secondary" style={{ fontSize: 13 }}>{post.title}</Text>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 7 }}>
          <span style={{
            width: 6, height: 6, borderRadius: "50%",
            background: published ? "#0a0a0a" : "#d4d4d8",
          }} />
          <Text style={{ fontSize: 13, color: published ? "#0a0a0a" : "#9ca3af" }}>{published ? "Published" : "Draft"}</Text>
        </div>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          title: post.title,
          slug: post.slug,
          date: dayjs(post.date),
          published: post.published,
        }}
        requiredMark={false}
      >
        <Row gutter={24}>
          <Col xs={24} lg={16}>
            <Card style={cardStyle} styles={{ body: { padding: 32 } }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
                <FileTextOutlined style={{ fontSize: 16, color: "#666" }} />
                <Text strong style={{ fontSize: 15 }}>Main info</Text>
              </div>

              <Form.Item label={<span style={labelStyle}>Title</span>} name="title" rules={[{ required: true }]}>
                <Input
                  size="large"
                  style={{ borderRadius: 10, fontSize: 16 }}
                  onChange={(e) => setCurrentTitle(e.target.value)}
                />
              </Form.Item>

              <Row gutter={16}>
                <Col xs={24} sm={16}>
                  <Form.Item
                    label={
                      <span style={{ ...labelStyle, display: "flex", alignItems: "center", gap: 8 }}>
                        Slug
                        <button
                          type="button"
                          style={{
                            fontSize: 11, color: "#6366f1", background: "none",
                            border: "none", cursor: "pointer", padding: 0, fontWeight: 500,
                          }}
                          onClick={() => form.setFieldValue("slug", slugify(currentTitle))}
                        >
                          ↻ refresh from title
                        </button>
                      </span>
                    }
                    name="slug"
                    rules={[{ required: true }]}
                  >
                    <Input size="large" style={{ borderRadius: 10 }} prefix={<LinkOutlined style={{ color: "#ccc" }} />} addonBefore={<span style={{ fontSize: 12, color: "#999" }}>/blog/</span>} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8}>
                  <Form.Item label={<span style={labelStyle}>Date</span>} name="date" rules={[{ required: true }]}>
                    <DatePicker
                      size="large"
                      style={{ width: "100%", borderRadius: 10 }}
                      format="DD MMM, YYYY"
                      suffixIcon={<CalendarOutlined style={{ color: "#ccc" }} />}
                    />
                  </Form.Item>
                </Col>
              </Row>

              <div>
                <div style={{ ...labelStyle, fontSize: 14, marginBottom: 8 }}>Content</div>
                <RichTextEditor value={content} onChange={setContent} height={520} />
              </div>
            </Card>
          </Col>

          <Col xs={24} lg={8}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <Card style={cardStyle} styles={{ body: { padding: 24 } }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
                  <EyeOutlined style={{ fontSize: 15, color: "#666" }} />
                  <Text strong style={{ fontSize: 14 }}>Publish status</Text>
                </div>
                <div
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "14px 16px",
                    background: "#fafafa",
                    borderRadius: 10,
                    border: "1px solid #ededed",
                    cursor: "pointer",
                  }}
                  onClick={() => { const v = !published; setPublished(v); form.setFieldValue("published", v); }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: "#0a0a0a" }}>
                      {published ? "Published" : "Draft"}
                    </div>
                    <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>
                      {published ? "Visible on site" : "Only admin can see"}
                    </div>
                  </div>
                  <Form.Item name="published" valuePropName="checked" noStyle>
                    <Switch checked={published} onChange={(v) => setPublished(v)} style={{ background: published ? "#0a0a0a" : undefined }} />
                  </Form.Item>
                </div>
              </Card>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <Button
                  type="primary" htmlType="submit" size="large" icon={<SaveOutlined />}
                  loading={loading} block
                  style={{ borderRadius: 10, height: 48, background: "#000", borderColor: "#000", fontWeight: 600 }}
                >
                  Save
                </Button>
                <Link href="/admin/blog">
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
