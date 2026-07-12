"use client";

import React, { useState, useRef } from "react";
import {
  Form, Input, Button, Switch, Card,
  Typography, message, Divider, Row, Col, DatePicker,
} from "antd";
import {
  ArrowLeftOutlined, SaveOutlined, EyeOutlined,
  FileTextOutlined, LinkOutlined, CalendarOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import dayjs, { Dayjs } from "dayjs";
import { createPost } from "../actions";
import { isRedirectError } from "next/dist/client/components/redirect";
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

export default function NewPostPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [published, setPublished] = useState(false);
  const [content, setContent] = useState("");
  const slugEdited = useRef(false);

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
      const result = await createPost(formData);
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

  const labelStyle = { fontWeight: 600, color: "#0a0a0a" };
  const cardStyle = { borderRadius: 12, border: "1px solid #ededed", boxShadow: "none" };

  return (
    <div style={{ padding: "8px 0", minHeight: "100%" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
        <Link href="/admin/blog">
          <Button icon={<ArrowLeftOutlined />} style={{ borderRadius: 10 }} />
        </Link>
        <div>
          <Title level={3} style={{ margin: 0, lineHeight: 1.2 }}>New Post</Title>
          <Text type="secondary" style={{ fontSize: 13 }}>Create a new article for the blog</Text>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 7 }}>
          <span style={{
            width: 6, height: 6, borderRadius: "50%",
            background: published ? "#0a0a0a" : "#d4d4d8",
          }} />
          <Text style={{ fontSize: 13, color: published ? "#0a0a0a" : "#9ca3af" }}>
            {published ? "Will be published" : "Draft"}
          </Text>
        </div>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ date: dayjs(), published: false }}
        requiredMark={false}
      >
        <Row gutter={24}>
          {/* Main content — left */}
          <Col xs={24} lg={16}>
            <Card style={cardStyle} styles={{ body: { padding: 32 } }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
                <FileTextOutlined style={{ fontSize: 16, color: "#666" }} />
                <Text strong style={{ fontSize: 15 }}>Main info</Text>
              </div>

              <Form.Item
                label={<span style={labelStyle}>Post title</span>}
                name="title"
                rules={[{ required: true, message: "Enter title" }]}
              >
                <Input
                  placeholder="Enter article title..."
                  size="large"
                  style={{ borderRadius: 10, fontSize: 16 }}
                  onChange={(e) => {
                    if (!slugEdited.current) {
                      form.setFieldValue("slug", slugify(e.target.value));
                    }
                  }}
                />
              </Form.Item>

              <Row gutter={16}>
                <Col xs={24} sm={16}>
                  <Form.Item
                    label={
                      <span style={labelStyle}>
                        Slug (URL)
                        <span style={{ fontWeight: 400, color: "#aaa", fontSize: 12, marginLeft: 6 }}>
                          — auto
                        </span>
                      </span>
                    }
                    name="slug"
                    rules={[{ required: true, message: "Enter slug" }]}
                  >
                    <Input
                      placeholder="auto-generated"
                      size="large"
                      style={{ borderRadius: 10 }}
                      prefix={<LinkOutlined style={{ color: "#ccc" }} />}
                      addonBefore={<span style={{ fontSize: 12, color: "#999" }}>/blog/</span>}
                      onChange={() => { slugEdited.current = true; }}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8}>
                  <Form.Item
                    label={<span style={labelStyle}>Date</span>}
                    name="date"
                    rules={[{ required: true, message: "Pick a date" }]}
                  >
                    <DatePicker
                      size="large"
                      style={{ width: "100%", borderRadius: 10 }}
                      format="DD MMM, YYYY"
                      suffixIcon={<CalendarOutlined style={{ color: "#ccc" }} />}
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Divider style={{ margin: "8px 0 24px" }} />

              <div>
                <div style={{ ...labelStyle, fontSize: 14, marginBottom: 8 }}>Content</div>
                <RichTextEditor value={content} onChange={setContent} height={520} />
                {isEmptyHtml(content) && (
                  <div style={{ color: "#ff4d4f", fontSize: 12, marginTop: 4 }}>Enter content</div>
                )}
              </div>
            </Card>
          </Col>

          {/* Sidebar — right */}
          <Col xs={24} lg={8}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

              {/* Publish */}
              <Card style={cardStyle} styles={{ body: { padding: 24 } }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
                  <EyeOutlined style={{ fontSize: 15, color: "#666" }} />
                  <Text strong style={{ fontSize: 14 }}>Publish status</Text>
                </div>
                <Form.Item name="published" valuePropName="checked" noStyle>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "14px 16px",
                      background: "#fafafa",
                      borderRadius: 10,
                      border: "1px solid #ededed",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      const newVal = !published;
                      setPublished(newVal);
                      form.setFieldValue("published", newVal);
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13, color: "#0a0a0a" }}>
                        {published ? "Will be published" : "Draft"}
                      </div>
                      <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>
                        {published ? "Visible on site" : "Only admin can see"}
                      </div>
                    </div>
                    <Switch
                      checked={published}
                      onChange={(val) => setPublished(val)}
                      style={{ background: published ? "#0a0a0a" : undefined }}
                    />
                  </div>
                </Form.Item>
              </Card>

              {/* Action buttons */}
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
                  {published ? "Publish" : "Save Draft"}
                </Button>
                <Link href="/admin/blog">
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
