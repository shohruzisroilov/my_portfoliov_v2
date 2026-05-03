"use client";

import React, { useState } from "react";
import { Button, Tag, Typography, Modal, message, Empty, Tooltip } from "antd";
import {
  Mail, MailOpen, Trash2, CheckCheck,
  User, AtSign, Clock, ChevronDown, ChevronUp, Phone, Send,
} from "lucide-react";
import { format } from "date-fns";
import { markAsRead, markAllAsRead, deleteMessage } from "./actions";
import { useRouter } from "next/navigation";

const { Text } = Typography;

interface Msg {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  telegram?: string | null;
  message: string;
  read: boolean;
  createdAt: Date | string;
}

function MessageCard({ msg, onRefresh }: { msg: Msg; onRefresh: () => void }) {
  const [expanded, setExpanded] = useState(!msg.read);
  const [loading, setLoading] = useState(false);

  const handleRead = async () => {
    if (msg.read) return;
    setLoading(true);
    await markAsRead(msg.id);
    onRefresh();
    setLoading(false);
  };

  const handleDelete = () => {
    Modal.confirm({
      title: "Xabarni o'chirish",
      content: `"${msg.name}" dan kelgan xabarni o'chirasizmi?`,
      okText: "O'chirish",
      okType: "danger",
      cancelText: "Bekor qilish",
      onOk: async () => {
        await deleteMessage(msg.id);
        onRefresh();
      },
    });
  };

  return (
    <div
      style={{
        background: msg.read ? "#fff" : "#fafbff",
        borderRadius: 14,
        border: `1px solid ${msg.read ? "#f1f5f9" : "#e0e7ff"}`,
        overflow: "hidden",
        transition: "box-shadow 0.15s",
        boxShadow: msg.read ? "0 1px 3px rgba(0,0,0,0.04)" : "0 2px 8px rgba(99,102,241,0.08)",
      }}
    >
      {/* Header row */}
      <div
        style={{
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          cursor: "pointer",
        }}
        onClick={() => {
          setExpanded((v) => !v);
          if (!msg.read) handleRead();
        }}
      >
        {/* Avatar */}
        <div style={{
          width: 40, height: 40, flexShrink: 0,
          borderRadius: 12,
          background: msg.read ? "#f1f5f9" : "#e0e7ff",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, fontSize: 15,
          color: msg.read ? "#64748b" : "#6366f1",
        }}>
          {msg.name[0].toUpperCase()}
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{
              fontWeight: msg.read ? 500 : 700,
              fontSize: 14, color: "#0f172a",
            }}>{msg.name}</span>
            {!msg.read && (
              <Tag color="blue" style={{ borderRadius: 6, fontSize: 11, lineHeight: "18px" }}>Yangi</Tag>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
            <AtSign size={11} color="#94a3b8" />
            <Text style={{ fontSize: 12, color: "#94a3b8" }}>{msg.email}</Text>
          </div>
        </div>

        {/* Time + actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Clock size={11} color="#cbd5e1" />
            <Text style={{ fontSize: 12, color: "#cbd5e1" }}>
              {format(new Date(msg.createdAt), "dd MMM, HH:mm")}
            </Text>
          </div>

          <Tooltip title="O'chirish">
            <button
              style={{
                background: "none", border: "none", cursor: "pointer",
                padding: 5, borderRadius: 7, color: "#fca5a5",
                display: "flex", alignItems: "center",
              }}
              onClick={(e) => { e.stopPropagation(); handleDelete(); }}
            >
              <Trash2 size={14} />
            </button>
          </Tooltip>

          <div style={{ color: "#cbd5e1" }}>
            {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </div>
        </div>
      </div>

      {/* Expanded body */}
      {expanded && (
        <div style={{
          padding: "0 20px 18px",
          borderTop: "1px solid #f1f5f9",
          marginTop: 0,
        }}>
          {(msg.phone || msg.telegram) && (
            <div style={{
              marginTop: 14,
              display: "flex", flexWrap: "wrap", gap: 16,
            }}>
              {msg.phone && (
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <Phone size={12} color="#94a3b8" />
                  <Text style={{ fontSize: 13, color: "#374151" }}>{msg.phone}</Text>
                </div>
              )}
              {msg.telegram && (
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <Send size={12} color="#94a3b8" />
                  <Text style={{ fontSize: 13, color: "#374151" }}>
                    {msg.telegram.startsWith("@") ? msg.telegram : `@${msg.telegram}`}
                  </Text>
                </div>
              )}
            </div>
          )}
          <div style={{
            marginTop: 14,
            padding: "14px 16px",
            background: "#f8fafc",
            borderRadius: 10,
            fontSize: 14,
            color: "#374151",
            lineHeight: 1.7,
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}>
            {msg.message}
          </div>

          {!msg.read && (
            <div style={{ marginTop: 12 }}>
              <Button
                size="small"
                loading={loading}
                icon={<MailOpen size={12} />}
                style={{ borderRadius: 8, fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}
                onClick={(e) => { e.stopPropagation(); handleRead(); }}
              >
                O&apos;qilgan deb belgilash
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function MessagesClient({ messages, unreadCount }: { messages: Msg[]; unreadCount: number }) {
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");

  const filtered = messages.filter((m) => {
    if (filter === "unread") return !m.read;
    if (filter === "read") return m.read;
    return true;
  });

  const handleMarkAll = async () => {
    await markAllAsRead();
    message.success("Barcha xabarlar o'qilgan deb belgilandi");
    router.refresh();
  };

  const FILTERS = [
    { key: "all", label: `Barchasi (${messages.length})` },
    { key: "unread", label: `Yangi (${unreadCount})` },
    { key: "read", label: `O'qilgan (${messages.length - unreadCount})` },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 780 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 38, height: 38,
              background: "#e0e7ff", borderRadius: 11,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Mail size={18} color="#6366f1" />
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", lineHeight: 1.2 }}>Xabarlar</div>
              <Text style={{ fontSize: 13, color: "#94a3b8" }}>
                Contact formasidan kelgan xabarlar
              </Text>
            </div>
          </div>
        </div>

        {unreadCount > 0 && (
          <Button
            icon={<CheckCheck size={14} />}
            onClick={handleMarkAll}
            style={{ borderRadius: 10, height: 38, display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}
          >
            Barchasini o&apos;qilgan deb belgilash
          </Button>
        )}
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 6 }}>
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key as typeof filter)}
            style={{
              padding: "7px 16px",
              borderRadius: 10,
              border: "1.5px solid",
              borderColor: filter === f.key ? "#6366f1" : "#e2e8f0",
              background: filter === f.key ? "#eef2ff" : "#fff",
              color: filter === f.key ? "#6366f1" : "#64748b",
              fontWeight: filter === f.key ? 600 : 400,
              fontSize: 13,
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Messages list */}
      {filtered.length === 0 ? (
        <div style={{
          background: "#fff", borderRadius: 16,
          border: "1px solid #f1f5f9", padding: "60px 24px",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={<Text style={{ color: "#94a3b8" }}>
              {filter === "unread" ? "Yangi xabarlar yo'q" : "Xabarlar yo'q"}
            </Text>}
          />
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map((msg) => (
            <MessageCard key={msg.id} msg={msg} onRefresh={() => router.refresh()} />
          ))}
        </div>
      )}

      {/* Stats footer */}
      {messages.length > 0 && (
        <div style={{
          display: "flex", gap: 16, flexWrap: "wrap",
          padding: "14px 20px",
          background: "#fff", borderRadius: 12,
          border: "1px solid #f1f5f9",
        }}>
          {[
            { icon: User, label: "Jami xabarlar", value: messages.length, color: "#6366f1" },
            { icon: Mail, label: "Yangi", value: unreadCount, color: "#f59e0b" },
            { icon: MailOpen, label: "O'qilgan", value: messages.length - unreadCount, color: "#10b981" },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Icon size={14} color={s.color} />
                <Text style={{ fontSize: 13, color: "#64748b" }}>
                  <strong style={{ color: "#0f172a" }}>{s.value}</strong> {s.label}
                </Text>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
