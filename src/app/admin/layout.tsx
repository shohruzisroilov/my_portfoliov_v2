"use client";

import React, { useState, useEffect } from "react";
import { ConfigProvider, Dropdown, Avatar, Badge, theme } from "antd";
import {
  LayoutDashboard, FileText, Briefcase, Mail,
  LogOut, ChevronLeft, ChevronRight,
  Bell, ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { AntdRegistry } from "@ant-design/nextjs-registry";

const NAV = [
  { href: "/admin",             icon: LayoutDashboard, label: "Dashboard",   badge: 0 },
  { href: "/admin/blog",        icon: FileText,         label: "Blog Postlar", badge: 0 },
  { href: "/admin/portfolio",   icon: Briefcase,        label: "Portfolio",   badge: 0 },
  { href: "/admin/messages",    icon: Mail,             label: "Xabarlar",    badge: 0 },
];

function Sidebar({ collapsed, setCollapsed }: { collapsed: boolean; setCollapsed: (v: boolean) => void }) {
  const pathname = usePathname();

  return (
    <aside style={{
      width: collapsed ? 72 : 240,
      minHeight: "100vh",
      background: "#0f172a",
      display: "flex",
      flexDirection: "column",
      transition: "width 0.22s cubic-bezier(.4,0,.2,1)",
      flexShrink: 0,
      position: "sticky",
      top: 0,
      overflow: "hidden",
    }}>
      {/* Logo */}
      <div style={{
        height: 64,
        display: "flex",
        alignItems: "center",
        padding: collapsed ? "0 20px" : "0 20px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        gap: 12,
        overflow: "hidden",
      }}>
        <div style={{
          width: 32, height: 32, flexShrink: 0,
          background: "#fff",
          borderRadius: 9,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 900, fontSize: 13, color: "#0f172a", letterSpacing: -0.5,
        }}>SD</div>
        {!collapsed && (
          <span style={{
            color: "#fff", fontWeight: 700, fontSize: 15,
            letterSpacing: -0.3, whiteSpace: "nowrap",
          }}>Shohruz Dev</span>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: 2 }}>
        {NAV.map(({ href, icon: Icon, label, badge }) => {
          const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
          return (
            <Link key={href} href={href} style={{ textDecoration: "none" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: collapsed ? "10px 12px" : "10px 14px",
                borderRadius: 10,
                cursor: "pointer",
                transition: "all 0.15s",
                background: active ? "rgba(255,255,255,0.1)" : "transparent",
                color: active ? "#fff" : "rgba(255,255,255,0.45)",
                justifyContent: collapsed ? "center" : "flex-start",
                position: "relative",
              }}>
                {active && (
                  <div style={{
                    position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)",
                    width: 3, height: 20, background: "#fff", borderRadius: "0 3px 3px 0",
                  }} />
                )}
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <Icon size={18} />
                  {badge > 0 && collapsed && (
                    <div style={{
                      position: "absolute", top: -4, right: -4,
                      width: 8, height: 8,
                      background: "#f59e0b", borderRadius: "50%",
                      border: "1.5px solid #0f172a",
                    }} />
                  )}
                </div>
                {!collapsed && (
                  <>
                    <span style={{ flex: 1, fontSize: 14, fontWeight: active ? 600 : 400, whiteSpace: "nowrap" }}>
                      {label}
                    </span>
                    {badge > 0 && (
                      <div style={{
                        minWidth: 20, height: 20, padding: "0 6px",
                        background: "#f59e0b", borderRadius: 10,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 700, color: "#fff",
                      }}>{badge}</div>
                    )}
                  </>
                )}
              </div>
            </Link>
          );
        })}

        {/* View site */}
        <div style={{ marginTop: 8, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 8 }}>
          <a href="/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: collapsed ? "10px 12px" : "10px 14px",
              borderRadius: 10, cursor: "pointer",
              color: "rgba(255,255,255,0.3)",
              justifyContent: collapsed ? "center" : "flex-start",
            }}>
              <ExternalLink size={16} style={{ flexShrink: 0 }} />
              {!collapsed && <span style={{ fontSize: 13, whiteSpace: "nowrap" }}>Saytni ko&apos;rish</span>}
            </div>
          </a>
        </div>
      </nav>

      {/* Bottom — user + collapse */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "12px 8px" }}>
        <div
          style={{
            display: "flex", alignItems: "center",
            gap: 10, padding: collapsed ? "10px 12px" : "10px 14px",
            borderRadius: 10,
            justifyContent: collapsed ? "center" : "flex-start",
          }}
        >
          <div style={{
            width: 32, height: 32, flexShrink: 0,
            background: "rgba(255,255,255,0.1)",
            borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontSize: 13, fontWeight: 700,
          }}>A</div>
          {!collapsed && (
            <div style={{ flex: 1, overflow: "hidden" }}>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>Admin</div>
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 11 }}>Administrator</div>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: "rgba(255,255,255,0.3)", padding: 4, borderRadius: 6,
                display: "flex", alignItems: "center",
              }}
              title="Chiqish"
            >
              <LogOut size={15} />
            </button>
          )}
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            width: "100%", background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 10, cursor: "pointer",
            color: "rgba(255,255,255,0.4)", padding: "8px",
            display: "flex", alignItems: "center", justifyContent: "center",
            marginTop: 8, transition: "background 0.15s",
          }}
        >
          {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </button>
      </div>
    </aside>
  );
}

function TopHeader() {
  const pathname = usePathname();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    fetch("/api/admin/unread-count")
      .then((r) => r.json())
      .then((d) => setUnread(d.count ?? 0))
      .catch(() => {});
  }, [pathname]); // pathname o'zgarganda qayta yuklaydi

  const pageTitle: Record<string, string> = {
    "/admin": "Dashboard",
    "/admin/blog": "Blog Postlar",
    "/admin/blog/new": "Yangi Post",
    "/admin/portfolio": "Portfolio",
    "/admin/portfolio/new": "Yangi Loyiha",
    "/admin/messages": "Xabarlar",
  };

  const title = pageTitle[pathname]
    ?? (pathname.startsWith("/admin/blog/") ? "Postni tahrirlash"
    : pathname.startsWith("/admin/portfolio/") ? "Loyihani tahrirlash"
    : "Admin Panel");

  const userMenu = {
    items: [
      {
        key: "site",
        label: <a href="/" target="_blank">Saytni ko&apos;rish</a>,
        icon: <ExternalLink size={14} />,
      },
      { type: "divider" as const },
      {
        key: "logout",
        label: "Chiqish",
        icon: <LogOut size={14} />,
        danger: true,
        onClick: () => signOut({ callbackUrl: "/login" }),
      },
    ],
  };

  return (
    <header style={{
      height: 64,
      background: "#fff",
      borderBottom: "1px solid #f1f5f9",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 28px",
      position: "sticky",
      top: 0,
      zIndex: 10,
    }}>
      <div>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", letterSpacing: -0.3 }}>
          {title}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <Link href="/admin/messages">
          <div style={{
            width: 38, height: 38,
            background: unread > 0 ? "#fef3c7" : "#f8fafc",
            border: `1px solid ${unread > 0 ? "#fde68a" : "#e2e8f0"}`,
            borderRadius: 10, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: unread > 0 ? "#d97706" : "#64748b",
            transition: "all 0.2s",
            position: "relative",
          }}>
            <Badge
              count={unread}
              size="small"
              offset={[2, -2]}
              style={{ fontSize: 10, height: 16, minWidth: 16, lineHeight: "16px" }}
            >
              <Bell size={16} color={unread > 0 ? "#d97706" : "#64748b"} />
            </Badge>
          </div>
        </Link>

        <Dropdown menu={userMenu} placement="bottomRight" trigger={["click"]}>
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "6px 12px 6px 6px",
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: 12, cursor: "pointer",
          }}>
            <Avatar
              size={28}
              style={{ background: "#0f172a", fontSize: 12, fontWeight: 700 }}
            >A</Avatar>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#374151" }}>Admin</span>
          </div>
        </Dropdown>
      </div>
    </header>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <AntdRegistry>
      <ConfigProvider
        theme={{
          algorithm: theme.defaultAlgorithm,
          token: {
            colorPrimary: "#0f172a",
            borderRadius: 10,
            fontFamily: "inherit",
          },
          components: {
            Button: { primaryColor: "#fff" },
            Table: { headerBg: "#f8fafc", borderColor: "#f1f5f9" },
            Card: { boxShadow: "0 1px 3px rgba(0,0,0,0.06)" },
          },
        }}
      >
        <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc" }}>
          <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <TopHeader />
            <main style={{ flex: 1, padding: "28px", overflowY: "auto" }}>
              {children}
            </main>
          </div>
        </div>
      </ConfigProvider>
    </AntdRegistry>
  );
}
