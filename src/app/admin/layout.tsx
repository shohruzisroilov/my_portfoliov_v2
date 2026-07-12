"use client";

import React, { useState, useEffect } from "react";
import { ConfigProvider, Dropdown, theme, Drawer } from "antd";
import {
  FileText, Settings,
  LogOut, ChevronLeft, ChevronRight,
  ExternalLink, Menu as MenuIcon, X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { useIsMobile } from "@/lib/hooks/use-media-query";

// Monochrome design tokens
const C = {
  bg: "#ffffff",
  subtle: "#fafafa",
  hover: "#f4f4f5",
  border: "#ededed",
  text: "#0a0a0a",
  muted: "#6b7280",
  faint: "#9ca3af",
};

const NAV = [
  { href: "/admin/blog",     icon: FileText, label: "Blog Posts" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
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
      width: mobile ? "100%" : (isCollapsed ? 64 : 232),
      minHeight: mobile ? "100%" : "100vh",
      background: C.bg,
      borderRight: mobile ? "none" : `1px solid ${C.border}`,
      display: "flex",
      flexDirection: "column",
      transition: "width 0.2s ease",
      flexShrink: 0,
      position: mobile ? "static" : "sticky",
      top: 0,
      overflow: "hidden",
    }}>
      {/* Brand */}
      <div style={{
        height: 60,
        display: "flex",
        alignItems: "center",
        padding: isCollapsed ? "0 16px" : "0 20px",
        gap: 10,
        overflow: "hidden",
      }}>
        <div style={{
          width: 28, height: 28, flexShrink: 0,
          background: C.text,
          borderRadius: 7,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, fontSize: 13, color: "#fff", letterSpacing: -0.5,
        }}>S</div>
        {!isCollapsed && (
          <span style={{
            color: C.text, fontWeight: 600, fontSize: 14,
            letterSpacing: -0.2, whiteSpace: "nowrap",
          }}>Shohruz Isroilov</span>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "8px", display: "flex", flexDirection: "column", gap: 2 }}>
        {NAV.map(({ href, icon: Icon, label }) => {
          const active = pathname.startsWith(href);
          return (
            <Link key={href} href={href} style={{ textDecoration: "none" }} onClick={onNavigate}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: isCollapsed ? "9px 10px" : "9px 12px",
                borderRadius: 8,
                cursor: "pointer",
                transition: "background 0.12s, color 0.12s",
                background: active ? C.hover : "transparent",
                color: active ? C.text : C.muted,
                justifyContent: isCollapsed ? "center" : "flex-start",
                fontSize: 14,
                fontWeight: active ? 600 : 500,
              }}>
                <Icon size={17} style={{ flexShrink: 0 }} />
                {!isCollapsed && <span style={{ whiteSpace: "nowrap" }}>{label}</span>}
              </div>
            </Link>
          );
        })}

        <div style={{ marginTop: 6, paddingTop: 6, borderTop: `1px solid ${C.border}` }}>
          <a href="/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: isCollapsed ? "9px 10px" : "9px 12px",
              borderRadius: 8, cursor: "pointer",
              color: C.faint,
              justifyContent: isCollapsed ? "center" : "flex-start",
              fontSize: 13,
            }}>
              <ExternalLink size={15} style={{ flexShrink: 0 }} />
              {!isCollapsed && <span style={{ whiteSpace: "nowrap" }}>View site</span>}
            </div>
          </a>
        </div>
      </nav>

      {/* Footer */}
      <div style={{ borderTop: `1px solid ${C.border}`, padding: "8px" }}>
        <div style={{
          display: "flex", alignItems: "center",
          gap: 10, padding: isCollapsed ? "8px 10px" : "8px 12px",
          justifyContent: isCollapsed ? "center" : "flex-start",
        }}>
          <div style={{
            width: 28, height: 28, flexShrink: 0,
            background: C.hover,
            borderRadius: 7,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: C.text, fontSize: 12, fontWeight: 600,
          }}>A</div>
          {!isCollapsed && (
            <>
              <div style={{ flex: 1, overflow: "hidden" }}>
                <div style={{ color: C.text, fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>Admin</div>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: "/login" })}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  color: C.faint, padding: 4, borderRadius: 6,
                  display: "flex", alignItems: "center",
                }}
                title="Sign out"
              >
                <LogOut size={15} />
              </button>
            </>
          )}
        </div>

        {!mobile && (
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{
              width: "100%", background: "transparent",
              border: `1px solid ${C.border}`,
              borderRadius: 8, cursor: "pointer",
              color: C.faint, padding: "7px",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginTop: 6, transition: "background 0.12s",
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

  const pageTitle: Record<string, string> = {
    "/admin/blog": "Blog Posts",
    "/admin/blog/new": "New Post",
    "/admin/settings": "Settings",
  };

  const title = pageTitle[pathname]
    ?? (pathname.startsWith("/admin/blog/") ? "Edit Post" : "Admin");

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
      height: 60,
      background: C.bg,
      borderBottom: `1px solid ${C.border}`,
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
              width: 36, height: 36,
              background: "transparent", border: `1px solid ${C.border}`,
              borderRadius: 8, cursor: "pointer", flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: C.text,
            }}
            aria-label="Menu"
          >
            <MenuIcon size={18} />
          </button>
        )}
        <div style={{
          fontSize: isMobile ? 15 : 16,
          fontWeight: 600,
          color: C.text,
          letterSpacing: -0.2,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}>
          {title}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <Dropdown menu={userMenu} placement="bottomRight" trigger={["click"]}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: isMobile ? "5px" : "5px 10px 5px 5px",
            border: `1px solid ${C.border}`,
            borderRadius: 8, cursor: "pointer",
          }}>
            <div style={{
              width: 26, height: 26,
              background: C.text, borderRadius: 6,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#fff", fontSize: 12, fontWeight: 600,
            }}>A</div>
            {!isMobile && (
              <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>Admin</span>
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
            colorPrimary: "#0a0a0a",
            colorLink: "#0a0a0a",
            colorLinkHover: "#404040",
            borderRadius: 8,
            fontFamily: "inherit",
            controlHeight: 40,
          },
          components: {
            Button: { primaryColor: "#fff", primaryShadow: "none", defaultShadow: "none" },
            Table: { headerBg: "#fafafa", borderColor: "#ededed", headerColor: "#6b7280", rowHoverBg: "#fafafa" },
            Card: { boxShadow: "none" },
            Input: { activeShadow: "none" },
            DatePicker: { activeShadow: "none" },
          },
        }}
      >
        <div style={{ display: "flex", minHeight: "100vh", background: C.bg }}>
          {!isMobile && <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />}

          {isMobile && (
            <Drawer
              placement="left"
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              width={260}
              styles={{
                body: { padding: 0, background: C.bg },
                header: { display: "none" },
                content: { background: C.bg },
              }}
              closeIcon={<X size={18} color={C.text} />}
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
