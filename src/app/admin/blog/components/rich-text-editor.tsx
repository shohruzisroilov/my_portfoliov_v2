"use client";

import React, { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { message } from "antd";
import type ReactQuill from "react-quill-new";
import "./rich-text-editor.css";

const Quill = dynamic(() => import("./quill-wrapper"), {
  ssr: false,
  loading: () => (
    <div style={{ height: 520, background: "#fafafa", borderRadius: 10 }} />
  ),
});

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

export function RichTextEditor({ value, onChange, height = 520 }: Props) {
  const quillRef = useRef<ReactQuill>(null);
  const [uploading, setUploading] = useState(false);

  const insertImageFromFile = async (file: File) => {
    const editor = quillRef.current?.getEditor();
    if (!editor) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      const range = editor.getSelection(true);
      const index = range ? range.index : editor.getLength();
      editor.insertEmbed(index, "image", url, "user");
      editor.setSelection(index + 1, 0);
      message.success(`${file.name} uploaded`);
    } catch (err) {
      message.error(err instanceof Error ? err.message : "Upload error");
    } finally {
      setUploading(false);
    }
  };

  const imageHandler = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = () => {
      const file = input.files?.[0];
      if (file) insertImageFromFile(file);
    };
    input.click();
  };

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [2, 3, false] }],
          ["bold", "italic", "underline", "strike"],
          ["blockquote", "code-block"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link", "image"],
          ["clean"],
        ],
        handlers: { image: imageHandler },
      },
      clipboard: { matchVisual: false },
    }),
    // imageHandler is stable for the component lifetime (refs/state setters)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "blockquote",
    "code-block",
    "list",
    "link",
    "image",
  ];

  return (
    <div style={{ position: "relative" }} className="rte-wrapper">
      <Quill
        ref={quillRef}
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        style={{ ["--rte-height" as string]: `${height}px` }}
        placeholder="Write your post..."
      />
      {uploading && (
        <div
          style={{
            position: "absolute",
            top: 8,
            right: 12,
            fontSize: 12,
            color: "#6366f1",
            fontWeight: 600,
            background: "#eef2ff",
            padding: "3px 10px",
            borderRadius: 6,
            pointerEvents: "none",
            zIndex: 5,
          }}
        >
          Uploading...
        </div>
      )}
    </div>
  );
}
