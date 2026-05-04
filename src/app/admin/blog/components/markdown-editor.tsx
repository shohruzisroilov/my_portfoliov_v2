"use client";

import React, { useRef, useState, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import { message } from "antd";
import { commands } from "@uiw/react-md-editor";
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

interface Props {
  value: string;
  onChange: (val: string) => void;
  height?: number;
}

async function uploadImage(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: fd });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || "Upload failed");
  return data.url as string;
}

export function MarkdownEditor({ value, onChange, height = 520 }: Props) {
  const [uploading, setUploading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const valueRef = useRef(value);
  valueRef.current = value;

  const insertImage = useCallback((url: string, alt = "image") => {
    const textarea = containerRef.current?.querySelector<HTMLTextAreaElement>(".w-md-editor-text-input");
    const md = `![${alt}](${url})`;
    const current = valueRef.current;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const next = current.slice(0, start) + md + current.slice(end);
      onChange(next);
      requestAnimationFrame(() => {
        textarea.focus();
        const pos = start + md.length;
        textarea.setSelectionRange(pos, pos);
      });
    } else {
      onChange(current ? `${current}\n\n${md}` : md);
    }
  }, [onChange]);

  const handleFiles = useCallback(async (files: FileList | File[]) => {
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (list.length === 0) return;
    setUploading(true);
    try {
      for (const f of list) {
        try {
          const url = await uploadImage(f);
          insertImage(url, f.name.replace(/\.[^.]+$/, ""));
          message.success(`${f.name} uploaded`);
        } catch (err) {
          message.error(err instanceof Error ? err.message : "Upload error");
        }
      }
    } finally {
      setUploading(false);
    }
  }, [insertImage]);

  const onPaste = useCallback((e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    const files: File[] = [];
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (it.kind === "file") {
        const f = it.getAsFile();
        if (f && f.type.startsWith("image/")) files.push(f);
      }
    }
    if (files.length > 0) {
      e.preventDefault();
      handleFiles(files);
    }
  }, [handleFiles]);

  const onDrop = useCallback((e: React.DragEvent) => {
    if (!e.dataTransfer?.files?.length) return;
    const hasImage = Array.from(e.dataTransfer.files).some((f) => f.type.startsWith("image/"));
    if (!hasImage) return;
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  const onDragOver = useCallback((e: React.DragEvent) => {
    if (e.dataTransfer?.types?.includes("Files")) e.preventDefault();
  }, []);

  const customCommands = useMemo(() => {
    const imageCmd = {
      ...commands.image,
      execute: () => fileInputRef.current?.click(),
      buttonProps: {
        ...(commands.image.buttonProps ?? {}),
        "aria-label": "Upload image",
        title: uploading ? "Uploading..." : "Upload image (from computer)",
      },
    };
    return [
      commands.bold, commands.italic, commands.strikethrough, commands.hr,
      commands.title, commands.divider,
      commands.link, commands.quote, commands.code, commands.codeBlock,
      imageCmd,
      commands.divider,
      commands.unorderedListCommand, commands.orderedListCommand, commands.checkedListCommand,
    ];
  }, [uploading]);

  return (
    <div
      ref={containerRef}
      data-color-mode="light"
      onPaste={onPaste}
      onDrop={onDrop}
      onDragOver={onDragOver}
      style={{
        borderRadius: 10, overflow: "hidden", border: "1px solid #d9d9d9",
        position: "relative",
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: "none" }}
        onChange={(e) => {
          const files = e.target.files;
          if (files && files.length > 0) handleFiles(files);
          e.target.value = "";
        }}
      />
      <MDEditor
        value={value}
        onChange={(val) => onChange(val ?? "")}
        height={height}
        preview="live"
        commands={customCommands}
      />
      {uploading && (
        <div style={{
          position: "absolute", top: 8, right: 12,
          fontSize: 12, color: "#6366f1", fontWeight: 600,
          background: "#eef2ff", padding: "3px 10px", borderRadius: 6,
          pointerEvents: "none",
        }}>
          Uploading...
        </div>
      )}
    </div>
  );
}
