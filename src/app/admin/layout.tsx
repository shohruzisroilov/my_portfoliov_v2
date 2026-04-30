"use client";

import React, { useState, useEffect } from "react";
import {
  Layout,
  Menu,
  Button,
  theme,
  ConfigProvider,
  Avatar,
  Dropdown,
  Space,
  MenuProps,
  Switch,
} from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  BookOutlined,
  ProjectOutlined,
  UserOutlined,
  LogoutOutlined,
  HomeOutlined,
  SunOutlined,
  MoonOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { AntdRegistry } from "@ant-design/nextjs-registry";

const { Header, Sider, Content } = Layout;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  
  useEffect(() => {
    const savedTheme = localStorage.getItem("admin-theme");
    if (savedTheme === "dark") {
      setIsDarkMode(true);
    }
    setMounted(true);
  }, []);

  const toggleTheme = (checked: boolean) => {
    setIsDarkMode(checked);
    localStorage.setItem("admin-theme", checked ? "dark" : "light");
  };

  const menuItems: MenuProps["items"] = [
    {
      key: "/admin",
      icon: <DashboardOutlined />,
      label: <Link href="/admin">Dashboard</Link>,
    },
    {
      key: "/admin/blog",
      icon: <BookOutlined />,
      label: <Link href="/admin/blog">Blog Posts</Link>,
    },
    {
      key: "/admin/portfolio",
      icon: <ProjectOutlined />,
      label: <Link href="/admin/portfolio">Portfolio</Link>,
    },
  ];

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/login" });
  };

  const userMenu = {
    items: [
      {
        key: "logout",
        icon: <LogoutOutlined />,
        label: "Logout",
        onClick: handleLogout,
      },
    ],
  };

  if (!mounted) return null;

  return (
    <AntdRegistry>
      <ConfigProvider
        theme={{
          algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
          token: {
            colorPrimary: isDarkMode ? "#3b82f6" : "#000000",
            borderRadius: 12,
          },
          components: {
            Menu: {
              itemSelectedBg: isDarkMode ? "rgba(59, 130, 246, 0.15)" : "rgba(0, 0, 0, 0.05)",
              itemSelectedColor: isDarkMode ? "#3b82f6" : "#000000",
            }
          }
        }}
      >
        <Layout style={{ minHeight: "100vh" }}>
          <Sider 
            trigger={null} 
            collapsible 
            collapsed={collapsed} 
            theme={isDarkMode ? "dark" : "light"} 
            style={{ 
                borderRight: isDarkMode ? "1px solid #303030" : "1px solid #f0f0f0",
                position: 'sticky',
                top: 0,
                height: '100vh'
            }}
          >
            <div style={{ height: 64, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 16px" }}>
              <div style={{ 
                width: "100%", 
                height: 32, 
                background: isDarkMode ? "#177ddc" : "#000", 
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontWeight: "bold",
                fontSize: collapsed ? 12 : 14,
                transition: "all 0.2s"
              }}>
                {collapsed ? "SD" : "SHOHRUZ DEV"}
              </div>
            </div>
            <Menu
              mode="inline"
              theme={isDarkMode ? "dark" : "light"}
              selectedKeys={[pathname]}
              items={menuItems}
              style={{ borderRight: 0 }}
            />
          </Sider>
          <Layout>
            <Header style={{ 
                padding: "0 24px", 
                background: isDarkMode ? "#141414" : "#fff", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "space-between",
                borderBottom: isDarkMode ? "1px solid #303030" : "1px solid #f0f0f0"
            }}>
              <Space size="large">
                <Button
                    type="text"
                    icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                    onClick={() => setCollapsed(!collapsed)}
                    style={{ fontSize: "16px", width: 40, height: 40 }}
                />
              </Space>
              
              <Space size="large">
                <Switch
                  checkedChildren={<MoonOutlined />}
                  unCheckedChildren={<SunOutlined />}
                  checked={isDarkMode}
                  onChange={toggleTheme}
                />
                <Dropdown menu={userMenu} placement="bottomRight">
                    <Space style={{ cursor: "pointer" }}>
                    <Avatar icon={<UserOutlined />} />
                    <span style={{ fontWeight: 500, color: isDarkMode ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.85)" }}>Admin</span>
                    </Space>
                </Dropdown>
              </Space>
            </Header>
            <Content
              style={{
                margin: "24px",
                padding: 0,
                minHeight: 280,
                borderRadius: 12,
                overflow: "initial"
              }}
            >
              {children}
            </Content>
          </Layout>
        </Layout>
      </ConfigProvider>
    </AntdRegistry>
  );
}
