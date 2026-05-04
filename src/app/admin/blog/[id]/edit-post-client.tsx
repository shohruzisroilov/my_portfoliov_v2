"use client";

import React, { useState } from "react";
import {
  Form, Input, Button, Select, Switch, Card,
  Typography, message, Tag, Row, Col, Badge,
} from "antd";
import {
  ArrowLeftOutlined, SaveOutlined, EyeOutlined,
  FileTextOutlined, TagsOutlined, LinkOutlined,
} from "@ant-design/icons";
import { MarkdownEditor } from "../components/markdown-editor";

const { Title, Text } = Typography;
const { TextArea } = Input;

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
import Link from "next/link";
import { updatePost } from "../actions";
import { isRedirectError } from "next/dist/client/components/redirect";
import { Post } from "@/types";
import { parseJsonArray } from "@/lib/db-utils";

const TAG_COLORS = ["blue","geekblue","purple","magenta","red","volcano","orange","gold","lime","green","cyan"];
function tagColor(tag: string) {
  let h = 0;
  for (let i = 0; i < tag.length; i++) h = tag.charCodeAt(i) + ((h << 5) - h);
  return TAG_COLORS[Math.abs(h) % TAG_COLORS.length];
}

export default function EditPostPage({ params, post }: { params: { id: string }; post: Post }) {
  const tagsDisplay = parseJsonArray(post.tags).join(", ");
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [published, setPublished] = useState(post.published);
  const [previewTags, setPreviewTags] = useState<string[]>(parseJsonArray(post.tags));
  const [currentTitle, setCurrentTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);

  const onFinish = async (values: Record<string, string | boolean>) => {
    if (!content.trim()) {
      message.error("Enter content");
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      Object.keys(values).forEach((key) => {
        const val = values[key];
        if (key === "published") {
          if (val) formData.append(key, "on");
        } else {
          formData.append(key, String(val ?? ""));
        }
      });
      formData.append("content", content);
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

  const cardStyle = { borderRadius: 16, border: "1px solid #f0f0f0", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" };
  const labelStyle = { fontWeight: 600, color: "#111" };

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
        <div style={{ marginLeft: "auto" }}>
          <Badge
            status={published ? "success" : "default"}
            text={<Text style={{ fontSize: 13, color: published ? "#52c41a" : "#999" }}>{published ? "Published" : "Draft"}</Text>}
          />
        </div>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ ...post, tags: tagsDisplay }}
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
                <Col xs={24} sm={18}>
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
                <Col xs={12} sm={4}>
                  <Form.Item label={<span style={labelStyle}>Language</span>} name="language" rules={[{ required: true }]}>
                    <Select size="large">
                      <Select.Option value="EN">🇺🇸 EN</Select.Option>
                      <Select.Option value="UZ">🇺🇿 UZ</Select.Option>
                      <Select.Option value="RU">🇷🇺 RU</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item label={<span style={labelStyle}>Excerpt</span>} name="excerpt" rules={[{ required: true }]}>
                <TextArea rows={3} style={{ borderRadius: 10, resize: "none" }} size="large" />
              </Form.Item>

              <div>
                <div style={{ ...labelStyle, fontSize: 14, marginBottom: 8 }}>Content (Markdown)</div>
                <MarkdownEditor value={content} onChange={setContent} height={520} />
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
                    background: published ? "#f6ffed" : "#fafafa",
                    borderRadius: 10,
                    border: `1px solid ${published ? "#b7eb8f" : "#f0f0f0"}`,
                    cursor: "pointer",
                  }}
                  onClick={() => { const v = !published; setPublished(v); form.setFieldValue("published", v); }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: published ? "#52c41a" : "#666" }}>
                      {published ? "Published" : "Draft"}
                    </div>
                    <div style={{ fontSize: 12, color: "#999", marginTop: 2 }}>
                      {published ? "Visible on site" : "Only admin can see"}
                    </div>
                  </div>
                  <Form.Item name="published" valuePropName="checked" noStyle>
                    <Switch checked={published} onChange={(v) => setPublished(v)} style={{ background: published ? "#52c41a" : undefined }} />
                  </Form.Item>
                </div>
              </Card>

              <Card style={cardStyle} styles={{ body: { padding: 24 } }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                  <TagsOutlined style={{ fontSize: 15, color: "#666" }} />
                  <Text strong style={{ fontSize: 14 }}>Tags</Text>
                </div>
                <Form.Item name="tags" noStyle>
                  <Input
                    style={{ borderRadius: 10 }}
                    onChange={(e) => setPreviewTags(e.target.value.split(",").map((t) => t.trim()).filter(Boolean))}
                  />
                </Form.Item>
                <Text type="secondary" style={{ fontSize: 11, display: "block", marginTop: 8 }}>Separate with commas</Text>
                {previewTags.length > 0 && (
                  <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {previewTags.map((tag) => <Tag key={tag} color={tagColor(tag)} style={{ borderRadius: 6 }}>{tag}</Tag>)}
                  </div>
                )}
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
