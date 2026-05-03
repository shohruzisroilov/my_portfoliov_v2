"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Form, Input, Button, Typography, Alert } from "antd";
import { UserOutlined, LockOutlined, ArrowRightOutlined } from "@ant-design/icons";
import { AntdRegistry } from "@ant-design/nextjs-registry";

const { Title, Text } = Typography;

const features = [
  { icon: "✦", label: "Blog boshqaruvi", desc: "Post yozish, tahrirlash, nashr qilish" },
  { icon: "◈", label: "Portfolio", desc: "Loyihalarni ko'rsatish va tartibga solish" },
  { icon: "◎", label: "Statistika", desc: "Tashrif buyuruvchilar va ko'rishlar tahlili" },
];

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const onFinish = async (values: Record<string, string>) => {
    setLoading(true);
    setError("");
    try {
      const result = await signIn("credentials", {
        username: values.username,
        password: values.password,
        redirect: false,
      });
      if (result?.error) {
        setError("Username yoki parol noto'g'ri");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Xatolik yuz berdi. Qayta urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AntdRegistry>
      <div style={{ minHeight: "100vh", display: "flex", colorScheme: "light" }}>

        {/* ── Left dark panel ── */}
        <div
          className="hidden lg:flex"
          style={{
            flex: "0 0 480px",
            background: "#0f172a",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "48px 52px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Grid background pattern */}
          <div style={{
            position: "absolute", inset: 0, opacity: 0.04,
            backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "40px 40px",
          }} />

          {/* Top — branding */}
          <div style={{ position: "relative" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              padding: "8px 16px",
              background: "rgba(255,255,255,0.07)",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.1)",
              marginBottom: 48,
            }}>
              <div style={{
                width: 28, height: 28, background: "#fff", borderRadius: 7,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 900, fontSize: 13, color: "#0f172a", letterSpacing: -0.5,
              }}>SD</div>
              <span style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>Shohruz Dev</span>
            </div>

            <Title level={2} style={{
              color: "#fff", margin: "0 0 14px", fontSize: 32,
              fontWeight: 700, lineHeight: 1.25, letterSpacing: -0.5,
            }}>
              Portfolio<br />boshqaruv paneli
            </Title>
            <Text style={{ color: "rgba(255,255,255,0.45)", fontSize: 15, lineHeight: 1.7 }}>
              Kontent, loyihalar va tashrif buyuruvchilarni bir joyda boshqaring.
            </Text>
          </div>

          {/* Middle — features */}
          <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12 }}>
            {features.map((f) => (
              <div key={f.label} style={{
                display: "flex", alignItems: "flex-start", gap: 14,
                padding: "16px 18px",
                background: "rgba(255,255,255,0.04)",
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.07)",
                transition: "background 0.2s",
              }}>
                <div style={{
                  width: 36, height: 36, flexShrink: 0,
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: 10,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16, color: "rgba(255,255,255,0.7)",
                }}>{f.icon}</div>
                <div>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{f.label}</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom — version */}
          <div style={{ position: "relative" }}>
            <Text style={{ color: "rgba(255,255,255,0.2)", fontSize: 12 }}>
              © 2024 Shohruz Dev · v2.0
            </Text>
          </div>
        </div>

        {/* ── Right form panel ── */}
        <div style={{
          flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
          background: "#f8fafc", padding: "32px 24px",
        }}>
          <div style={{ width: "100%", maxWidth: 400 }}>

            {/* Mobile logo */}
            <div className="flex lg:hidden" style={{
              alignItems: "center", gap: 10, marginBottom: 40,
            }}>
              <div style={{
                width: 36, height: 36, background: "#0f172a", borderRadius: 10,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 900, fontSize: 13, color: "#fff",
              }}>SD</div>
              <span style={{ fontWeight: 700, fontSize: 16, color: "#0f172a" }}>Shohruz Dev</span>
            </div>

            {/* Heading */}
            <div style={{ marginBottom: 36 }}>
              <Title level={3} style={{
                margin: "0 0 8px", color: "#0f172a",
                fontWeight: 700, fontSize: 26, letterSpacing: -0.5,
              }}>
                Xush kelibsiz 👋
              </Title>
              <Text style={{ color: "#64748b", fontSize: 15 }}>
                Admin paneliga kirish uchun ma&apos;lumotlaringizni kiriting
              </Text>
            </div>

            {error && (
              <Alert
                message={error}
                type="error"
                showIcon
                style={{ marginBottom: 24, borderRadius: 12 }}
              />
            )}

            <Form layout="vertical" onFinish={onFinish} autoComplete="off" size="large">
              <Form.Item
                label={<span style={{ fontWeight: 600, color: "#374151" }}>Username</span>}
                name="username"
                rules={[{ required: true, message: "Username kiriting" }]}
                style={{ marginBottom: 16 }}
              >
                <Input
                  prefix={<UserOutlined style={{ color: "#94a3b8" }} />}
                  placeholder="admin"
                  style={{
                    borderRadius: 12, height: 50,
                    background: "#fff",
                    border: "1.5px solid #e2e8f0",
                    fontSize: 15,
                  }}
                />
              </Form.Item>

              <Form.Item
                label={<span style={{ fontWeight: 600, color: "#374151" }}>Parol</span>}
                name="password"
                rules={[{ required: true, message: "Parol kiriting" }]}
                style={{ marginBottom: 28 }}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: "#94a3b8" }} />}
                  placeholder="••••••••"
                  style={{
                    borderRadius: 12, height: 50,
                    background: "#fff",
                    border: "1.5px solid #e2e8f0",
                    fontSize: 15,
                  }}
                />
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                block
                loading={loading}
                icon={!loading && <ArrowRightOutlined />}
                iconPosition="end"
                style={{
                  height: 52, borderRadius: 12,
                  background: "#0f172a", borderColor: "#0f172a",
                  fontWeight: 700, fontSize: 15,
                  boxShadow: "0 4px 14px rgba(15,23,42,0.25)",
                }}
              >
                Kirish
              </Button>
            </Form>

          </div>
        </div>
      </div>
    </AntdRegistry>
  );
}
