"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Form, Input, Button, Typography, Alert } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { AntdRegistry } from "@ant-design/nextjs-registry";

const { Title, Text } = Typography;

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
        setError("Invalid username or password");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AntdRegistry>
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff",
        padding: "24px",
        colorScheme: "light",
      }}>
        <div style={{ width: "100%", maxWidth: 360 }}>
          {/* Brand */}
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <Title level={3} style={{ margin: "0 0 6px", color: "#000", fontWeight: 700, letterSpacing: -0.5 }}>
              Shohruz&apos;s Blog
            </Title>
            <Text style={{ color: "#888", fontSize: 14 }}>
              Sign in to the admin panel
            </Text>
          </div>

          {error && (
            <Alert
              message={error}
              type="error"
              showIcon
              style={{ marginBottom: 20, borderRadius: 10 }}
            />
          )}

          <Form layout="vertical" onFinish={onFinish} autoComplete="off" size="large">
            <Form.Item
              name="username"
              rules={[{ required: true, message: "Enter username" }]}
              style={{ marginBottom: 16 }}
            >
              <Input
                prefix={<UserOutlined style={{ color: "#999" }} />}
                placeholder="Username"
                style={{ borderRadius: 10, height: 48 }}
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: "Enter password" }]}
              style={{ marginBottom: 24 }}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: "#999" }} />}
                placeholder="Password"
                style={{ borderRadius: 10, height: 48 }}
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              block
              loading={loading}
              style={{
                height: 48,
                borderRadius: 10,
                background: "#000",
                borderColor: "#000",
                fontWeight: 600,
                fontSize: 15,
              }}
            >
              Sign in
            </Button>
          </Form>
        </div>
      </div>
    </AntdRegistry>
  );
}
