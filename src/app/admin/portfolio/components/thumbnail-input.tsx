"use client";

import React, { useRef, useState } from "react";
import { Input, Button, message } from "antd";
import { UploadOutlined, LoadingOutlined, LinkOutlined } from "@ant-design/icons";

interface Props {
  value?: string;
  onChange?: (val: string) => void;
}

export function ThumbnailInput({ value, onChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const upload = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      message.error("Image files only");
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload?folder=portfolio", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Upload failed");
      onChange?.(data.url);
      message.success("Image uploaded");
    } catch (err) {
      message.error(err instanceof Error ? err.message : "Upload error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) upload(f);
          e.target.value = "";
        }}
      />
      <div style={{ display: "flex", gap: 8 }}>
        <Input
          placeholder="Image URL (or upload file)"
          value={value || ""}
          onChange={(e) => onChange?.(e.target.value)}
          prefix={<LinkOutlined style={{ color: "#ccc" }} />}
          style={{ borderRadius: 10, flex: 1 }}
        />
        <Button
          icon={uploading ? <LoadingOutlined /> : <UploadOutlined />}
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          style={{ borderRadius: 10, fontWeight: 500 }}
        >
          {uploading ? "Uploading..." : "Upload"}
        </Button>
      </div>
    </div>
  );
}
