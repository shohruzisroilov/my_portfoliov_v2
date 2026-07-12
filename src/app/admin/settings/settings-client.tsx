"use client";

import React, { useState } from "react";
import { Button, Input, Form, message } from "antd";
import { Eye, EyeOff, Check } from "lucide-react";
import { changePassword } from "./actions";

const C = {
  border: "#ededed",
  text: "#0a0a0a",
  muted: "#6b7280",
  faint: "#9ca3af",
};

export default function SettingsClient() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(values: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }) {
    if (values.newPassword !== values.confirmPassword) {
      message.error("New passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const result = await changePassword(values.currentPassword, values.newPassword);
      if (result.success) {
        setSuccess(true);
        form.resetFields();
        setTimeout(() => setSuccess(false), 4000);
      } else {
        message.error(result.error ?? "Something went wrong");
      }
    } catch {
      message.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const eyeBtn = (show: boolean, toggle: () => void) => (
    <button
      type="button"
      onClick={toggle}
      style={{
        background: "none", border: "none", cursor: "pointer",
        padding: 0, color: C.faint, display: "flex", alignItems: "center",
      }}
    >
      {show ? <EyeOff size={16} /> : <Eye size={16} />}
    </button>
  );

  const labelStyle = { fontWeight: 500, fontSize: 13, color: C.muted };

  return (
    <div style={{ maxWidth: 440 }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 20, fontWeight: 600, color: C.text, letterSpacing: -0.3 }}>
          Settings
        </h1>
        <p style={{ margin: "4px 0 0", color: C.muted, fontSize: 14 }}>
          Manage your admin account
        </p>
      </div>

      {/* Password change card */}
      <div style={{
        background: "#fff", borderRadius: 12, padding: 24,
        border: `1px solid ${C.border}`,
      }}>
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontWeight: 600, fontSize: 15, color: C.text }}>Change password</div>
          <div style={{ fontSize: 13, color: C.faint, marginTop: 2 }}>At least 8 characters</div>
        </div>

        {success && (
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "10px 14px", background: "#fafafa",
            borderRadius: 8, border: `1px solid ${C.border}`,
            marginBottom: 20,
          }}>
            <Check size={16} color={C.text} />
            <span style={{ fontSize: 13, fontWeight: 500, color: C.text }}>
              Password changed successfully
            </span>
          </div>
        )}

        <Form form={form} layout="vertical" onFinish={handleSubmit} requiredMark={false}>
          <Form.Item
            label={<span style={labelStyle}>Current password</span>}
            name="currentPassword"
            rules={[{ required: true, message: "Enter your current password" }]}
            style={{ marginBottom: 16 }}
          >
            <Input
              type={showCurrent ? "text" : "password"}
              placeholder="••••••••"
              size="large"
              style={{ borderRadius: 8, fontSize: 14 }}
              suffix={eyeBtn(showCurrent, () => setShowCurrent(!showCurrent))}
            />
          </Form.Item>

          <div style={{ height: 1, background: C.border, margin: "4px 0 16px" }} />

          <Form.Item
            label={<span style={labelStyle}>New password</span>}
            name="newPassword"
            rules={[
              { required: true, message: "Enter a new password" },
              { min: 8, message: "Must be at least 8 characters" },
            ]}
            style={{ marginBottom: 16 }}
          >
            <Input
              type={showNew ? "text" : "password"}
              placeholder="••••••••"
              size="large"
              style={{ borderRadius: 8, fontSize: 14 }}
              suffix={eyeBtn(showNew, () => setShowNew(!showNew))}
            />
          </Form.Item>

          <Form.Item
            label={<span style={labelStyle}>Confirm new password</span>}
            name="confirmPassword"
            rules={[{ required: true, message: "Confirm your password" }]}
            style={{ marginBottom: 24 }}
          >
            <Input
              type={showConfirm ? "text" : "password"}
              placeholder="••••••••"
              size="large"
              style={{ borderRadius: 8, fontSize: 14 }}
              suffix={eyeBtn(showConfirm, () => setShowConfirm(!showConfirm))}
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            size="large"
            style={{
              width: "100%",
              borderRadius: 8,
              fontWeight: 600,
              background: C.text,
              borderColor: C.text,
              height: 44,
            }}
          >
            Change password
          </Button>
        </Form>
      </div>
    </div>
  );
}
