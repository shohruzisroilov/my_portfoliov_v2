"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Form, Input, Button, Card, Typography, Alert, message } from "antd";
import { UserOutlined, LockOutlined, LoginOutlined } from "@ant-design/icons";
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
        message.error("Login failed");
      } else {
        message.success("Welcome back!");
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AntdRegistry>
      <div 
        style={{ 
          minHeight: "100vh", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center", 
          background: "#f9fafb",
          padding: "20px"
        }}
      >
        <Card 
          style={{ width: "100%", maxWidth: 400, borderRadius: 16, boxShadow: "0 10px 25px rgba(0,0,0,0.05)" }}
          bordered={false}
        >
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ 
                width: 48, 
                height: 48, 
                background: "#000", 
                borderRadius: 12, 
                display: "inline-flex", 
                alignItems: "center", 
                justifyContent: "center",
                marginBottom: 16
            }}>
                <LoginOutlined style={{ color: "#fff", fontSize: 24 }} />
            </div>
            <Title level={3} style={{ marginBottom: 8 }}>Admin Login</Title>
            <Text type="secondary">Sign in to manage your portfolio</Text>
          </div>

          {error && (
            <Alert
              message={error}
              type="error"
              showIcon
              style={{ marginBottom: 24, borderRadius: 8 }}
            />
          )}

          <Form
            name="login_form"
            layout="vertical"
            onFinish={onFinish}
            autoComplete="off"
          >
            <Form.Item
              name="username"
              rules={[{ required: true, message: 'Please input your username!' }]}
            >
              <Input 
                prefix={<UserOutlined style={{ color: "rgba(0,0,0,.25)" }} />} 
                placeholder="Username" 
                size="large"
                style={{ borderRadius: 8 }}
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: 'Please input your password!' }]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: "rgba(0,0,0,.25)" }} />}
                placeholder="Password"
                size="large"
                style={{ borderRadius: 8 }}
              />
            </Form.Item>

            <Form.Item style={{ marginTop: 32 }}>
              <Button 
                type="primary" 
                htmlType="submit" 
                size="large" 
                block 
                loading={loading}
                style={{ background: "#000", borderColor: "#000", height: 48, borderRadius: 8, fontWeight: "bold" }}
              >
                Sign In
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </div>
    </AntdRegistry>
  );
}
