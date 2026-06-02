"use client";

import React, { useState } from "react";
import { Button, Input, Form, message } from "antd";
import { Lock, Eye, EyeOff, Shield, Key, CheckCircle } from "lucide-react";
import { changePassword } from "./actions";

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
      message.error("Yangi parollar mos kelmaydi");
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
        message.error(result.error ?? "Xatolik yuz berdi");
      }
    } catch {
      message.error("Xatolik yuz berdi");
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
        padding: 0, color: "#94a3b8", display: "flex", alignItems: "center",
      }}
    >
      {show ? <EyeOff size={16} /> : <Eye size={16} />}
    </button>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: "#0f172a", letterSpacing: -0.5 }}>
            Settings
          </h1>
          <p style={{ margin: "4px 0 0", color: "#94a3b8", fontSize: 14 }}>
            Admin hisobini boshqarish
          </p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16, alignItems: "start" }}>

        {/* Security info card */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{
            background: "#fff", borderRadius: 16, padding: "22px 24px",
            border: "1px solid #f1f5f9", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 42, height: 42, background: "#f0fdf4", borderRadius: 12,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Shield size={20} color="#10b981" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: "#0f172a" }}>Xavfsizlik</div>
                <div style={{ fontSize: 12, color: "#94a3b8" }}>Hisob himoyasi</div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { icon: CheckCircle, color: "#10b981", bg: "#f0fdf4", text: "JWT autentifikatsiya" },
                { icon: CheckCircle, color: "#10b981", bg: "#f0fdf4", text: "Bcrypt parol shifrlash" },
                { icon: CheckCircle, color: "#10b981", bg: "#f0fdf4", text: "Sessiya: 8 soat" },
              ].map(({ icon: Icon, color, bg, text }) => (
                <div key={text} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "10px 14px", background: bg,
                  borderRadius: 10, border: `1px solid ${color}22`,
                }}>
                  <Icon size={15} color={color} />
                  <span style={{ fontSize: 13, color: "#374151", fontWeight: 500 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            background: "#fffbeb", borderRadius: 16, padding: "18px 20px",
            border: "1px solid #fde68a",
          }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#92400e", marginBottom: 6 }}>
              💡 Maslahat
            </div>
            <div style={{ fontSize: 12, color: "#92400e", lineHeight: 1.6 }}>
              Parol kamida 8 ta belgi, katta-kichik harflar va raqamlardan iborat bo&apos;lishi tavsiya etiladi.
            </div>
          </div>
        </div>

        {/* Password change card */}
        <div style={{
          background: "#fff", borderRadius: 16, padding: "24px",
          border: "1px solid #f1f5f9", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <div style={{
              width: 42, height: 42, background: "#eef2ff", borderRadius: 12,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Key size={20} color="#6366f1" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: "#0f172a" }}>Parolni o&apos;zgartirish</div>
              <div style={{ fontSize: 12, color: "#94a3b8" }}>Kamida 8 ta belgi</div>
            </div>
          </div>

          {success && (
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "12px 16px", background: "#f0fdf4",
              borderRadius: 10, border: "1px solid #bbf7d0",
              marginBottom: 20,
            }}>
              <CheckCircle size={16} color="#10b981" />
              <span style={{ fontSize: 13, fontWeight: 600, color: "#065f46" }}>
                Parol muvaffaqiyatli o&apos;zgartirildi!
              </span>
            </div>
          )}

          <Form form={form} layout="vertical" onFinish={handleSubmit} requiredMark={false}>
            <Form.Item
              label={<span style={{ fontWeight: 600, fontSize: 13, color: "#374151" }}>Joriy parol</span>}
              name="currentPassword"
              rules={[{ required: true, message: "Joriy parolni kiriting" }]}
              style={{ marginBottom: 16 }}
            >
              <Input
                type={showCurrent ? "text" : "password"}
                placeholder="••••••••"
                size="large"
                style={{ borderRadius: 10, fontSize: 14 }}
                suffix={eyeBtn(showCurrent, () => setShowCurrent(!showCurrent))}
              />
            </Form.Item>

            <div style={{ height: 1, background: "#f1f5f9", margin: "4px 0 16px" }} />

            <Form.Item
              label={<span style={{ fontWeight: 600, fontSize: 13, color: "#374151" }}>Yangi parol</span>}
              name="newPassword"
              rules={[
                { required: true, message: "Yangi parolni kiriting" },
                { min: 8, message: "Kamida 8 ta belgi bo'lishi kerak" },
              ]}
              style={{ marginBottom: 16 }}
            >
              <Input
                type={showNew ? "text" : "password"}
                placeholder="••••••••"
                size="large"
                style={{ borderRadius: 10, fontSize: 14 }}
                suffix={eyeBtn(showNew, () => setShowNew(!showNew))}
              />
            </Form.Item>

            <Form.Item
              label={<span style={{ fontWeight: 600, fontSize: 13, color: "#374151" }}>Yangi parolni tasdiqlang</span>}
              name="confirmPassword"
              rules={[{ required: true, message: "Parolni tasdiqlang" }]}
              style={{ marginBottom: 24 }}
            >
              <Input
                type={showConfirm ? "text" : "password"}
                placeholder="••••••••"
                size="large"
                style={{ borderRadius: 10, fontSize: 14 }}
                suffix={eyeBtn(showConfirm, () => setShowConfirm(!showConfirm))}
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              size="large"
              icon={<Lock size={15} />}
              style={{
                width: "100%",
                borderRadius: 10,
                fontWeight: 600,
                background: "#0f172a",
                borderColor: "#0f172a",
                height: 44,
              }}
            >
              Parolni o&apos;zgartirish
            </Button>
          </Form>
        </div>
      </div>
    </div>
  );
}
