"use client";

import React, { useState, useEffect } from "react";
import { ConfigProvider, Dropdown, Avatar, Badge, theme, Drawer } from "antd";
import {
  LayoutDashboard, FileText, Briefcase, Mail,
  LogOut, ChevronLeft, ChevronRight,
  Bell, ExternalLink, Menu as MenuIcon, X, Settings,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { useIsMobile } from "@/lib/hooks/use-media-query";

const NAV = [
  { href: "/admin",             icon: LayoutDashboard, label: "Dashboard",   badge: 0 },
  { href: "/admin/blog",        icon: FileText,         label: "Blog Posts",  badge: 0 },
  { href: "/admin/portfolio",   icon: Briefcase,        label: "Portfolio",   badge: 0 },
  { href: "/admin/messages",    icon: Mail,             label: "Messages",    badge: 0 },
  { href: "/admin/settings",    icon: Settings,         label: "Settings",    badge: 0 },
];

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  mobile?: boolean;
  onNavigate?: () => void;
}

function Sidebar({ collapsed, setCollapsed, mobile = false, onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const isCollapsed = mobile ? false : collapsed;

  return (
    <aside style={{
      width: mobile ? "100%" : (isCollapsed ? 72 : 240),
      minHeight: mobile ? "100%" : "100vh",
      background: "#0f172a",
      display: "flex",
      flexDirection: "column",
      transition: "width 0.22s cubic-bezier(.4,0,.2,1)",
      flexShrink: 0,
      position: mobile ? "static" : "sticky",
      top: 0,
      overflow: "hidden",
    }}>
      <div style={{
        height: 64,
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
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
        {!isCollapsed && (
          <span style={{
            color: "#fff", fontWeight: 700, fontSize: 15,
            letterSpacing: -0.3, whiteSpace: "nowrap",
          }}>Shohruz Isroilov</span>
        )}
      </div>

      <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: 2 }}>
        {NAV.map(({ href, icon: Icon, label, badge }) => {
          const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
          return (
            <Link key={href} href={href} style={{ textDecoration: "none" }} onClick={onNavigate}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: isCollapsed ? "10px 12px" : "10px 14px",
                borderRadius: 10,
                cursor: "pointer",
                transition: "all 0.15s",
                background: active ? "rgba(255,255,255,0.1)" : "transparent",
                color: active ? "#fff" : "rgba(255,255,255,0.45)",
                justifyContent: isCollapsed ? "center" : "flex-start",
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
                  {badge > 0 && isCollapsed && (
                    <div style={{
                      position: "absolute", top: -4, right: -4,
                      width: 8, height: 8,
                      background: "#f59e0b", borderRadius: "50%",
                      border: "1.5px solid #0f172a",
                    }} />
                  )}
                </div>
                {!isCollapsed && (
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

        <div style={{ marginTop: 8, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 8 }}>
          <a href="/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: isCollapsed ? "10px 12px" : "10px 14px",
              borderRadius: 10, cursor: "pointer",
              color: "rgba(255,255,255,0.3)",
              justifyContent: isCollapsed ? "center" : "flex-start",
            }}>
              <ExternalLink size={16} style={{ flexShrink: 0 }} />
              {!isCollapsed && <span style={{ fontSize: 13, whiteSpace: "nowrap" }}>View site</span>}
            </div>
          </a>
        </div>
      </nav>

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "12px 8px" }}>
        <div
          style={{
            display: "flex", alignItems: "center",
            gap: 10, padding: isCollapsed ? "10px 12px" : "10px 14px",
            borderRadius: 10,
            justifyContent: isCollapsed ? "center" : "flex-start",
          }}
        >
          <div style={{
            width: 32, height: 32, flexShrink: 0,
            background: "rgba(255,255,255,0.1)",
            borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontSize: 13, fontWeight: 700,
          }}>A</div>
          {!isCollapsed && (
            <div style={{ flex: 1, overflow: "hidden" }}>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>Admin</div>
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 11 }}>Administrator</div>
            </div>
          )}
          {!isCollapsed && (
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: "rgba(255,255,255,0.3)", padding: 4, borderRadius: 6,
                display: "flex", alignItems: "center",
              }}
              title="Sign out"
            >
              <LogOut size={15} />
            </button>
          )}
        </div>

        {!mobile && (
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
        )}
      </div>
    </aside>
  );
}

function TopHeader({ isMobile, onMenuClick }: { isMobile: boolean; onMenuClick: () => void }) {
  const pathname = usePathname();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    fetch("/api/admin/unread-count")
      .then((r) => r.json())
      .then((d) => setUnread(d.count ?? 0))
      .catch(() => {});
  }, [pathname]);

  const pageTitle: Record<string, string> = {
    "/admin": "Dashboard",
    "/admin/blog": "Blog Posts",
    "/admin/blog/new": "New Post",
    "/admin/portfolio": "Portfolio",
    "/admin/portfolio/new": "New Project",
    "/admin/messages": "Messages",
    "/admin/settings": "Settings",
  };

  const title = pageTitle[pathname]
    ?? (pathname.startsWith("/admin/blog/") ? "Edit Post"
    : pathname.startsWith("/admin/portfolio/") ? "Edit Project"
    : "Admin Panel");

  const userMenu = {
    items: [
      {
        key: "site",
        label: <a href="/" target="_blank">View site</a>,
        icon: <ExternalLink size={14} />,
      },
      { type: "divider" as const },
      {
        key: "logout",
        label: "Sign out",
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
      padding: isMobile ? "0 14px" : "0 28px",
      position: "sticky",
      top: 0,
      zIndex: 10,
      gap: 12,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0, flex: 1 }}>
        {isMobile && (
          <button
            onClick={onMenuClick}
            style={{
              width: 38, height: 38,
              background: "#f8fafc", border: "1px solid #e2e8f0",
              borderRadius: 10, cursor: "pointer", flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#0f172a",
            }}
            aria-label="Menu"
          >
            <MenuIcon size={18} />
          </button>
        )}
        <div style={{
          fontSize: isMobile ? 15 : 18,
          fontWeight: 700,
          color: "#0f172a",
          letterSpacing: -0.3,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}>
          {title}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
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
            padding: isMobile ? "6px" : "6px 12px 6px 6px",
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: 12, cursor: "pointer",
          }}>
            <Avatar
              size={28}
              style={{ background: "#0f172a", fontSize: 12, fontWeight: 700 }}
            >A</Avatar>
            {!isMobile && (
              <span style={{ fontSize: 14, fontWeight: 600, color: "#374151" }}>Admin</span>
            )}
          </div>
        </Dropdown>
      </div>
    </header>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isMobile = useIsMobile();
  const pathname = usePathname();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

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
          {!isMobile && <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />}

          {isMobile && (
            <Drawer
              placement="left"
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              width={260}
              styles={{
                body: { padding: 0, background: "#0f172a" },
                header: { display: "none" },
                content: { background: "#0f172a" },
              }}
              closeIcon={<X size={18} color="#fff" />}
            >
              <Sidebar
                collapsed={false}
                setCollapsed={() => {}}
                mobile
                onNavigate={() => setDrawerOpen(false)}
              />
            </Drawer>
          )}

          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
            <TopHeader isMobile={isMobile} onMenuClick={() => setDrawerOpen(true)} />
            <main style={{
              flex: 1,
              padding: isMobile ? "16px 12px" : "28px",
              overflowY: "auto",
              overflowX: "hidden",
            }}>
              {children}
            </main>
          </div>
        </div>
      </ConfigProvider>
    </AntdRegistry>
  );
}
