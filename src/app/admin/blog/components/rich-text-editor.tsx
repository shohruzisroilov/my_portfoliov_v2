"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { message } from "antd";
import { marked } from "marked";
import type ReactQuill from "react-quill-new";
import "./rich-text-editor.css";

marked.setOptions({ gfm: true, breaks: false });

// Heuristic: does this plain text look like Markdown (pasted from elsewhere)?
function looksLikeMarkdown(t: string): boolean {
  return (
    /(^|\n)\s{0,3}#{1,6}\s/.test(t) || // headings
    /(^|\n)\s{0,3}[-*+]\s+/.test(t) || // bullet list
    /(^|\n)\s{0,3}\d+\.\s+/.test(t) || // ordered list
    /(^|\n)\s{0,3}>\s+/.test(t) || // blockquote
    /\*\*[^*\n]+\*\*/.test(t) || // bold
    /`[^`\n]+`/.test(t) || // inline code
    /```/.test(t) || // code fence
    /\[[^\]\n]+\]\([^)\n]+\)/.test(t) // link
  );
}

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

  // When pasting plain-text Markdown (copied from another source), Quill would
  // keep the raw `#`, `**`, etc. as literal text. Intercept such pastes and
  // convert Markdown -> HTML so it gets proper formatting. Rich HTML pastes
  // (from web pages / editors) are left to Quill's own clipboard handling.
  useEffect(() => {
    let raf = 0;
    let detach: (() => void) | undefined;

    const onPaste = (e: ClipboardEvent) => {
      const editor = quillRef.current?.getEditor();
      const cd = e.clipboardData;
      if (!editor || !cd) return;

      const html = cd.getData("text/html");
      const text = cd.getData("text/plain");

      // Real rich HTML present -> let Quill handle it normally.
      if (
        html &&
        /<(h[1-6]|strong|b|em|i|ul|ol|li|a|blockquote|pre|code|img|table)\b/i.test(html)
      ) {
        return;
      }
      if (!text || !looksLikeMarkdown(text)) return;

      e.preventDefault();
      e.stopPropagation();
      const converted = marked.parse(text) as string;
      const range = editor.getSelection(true);
      const index = range ? range.index : editor.getLength();
      editor.clipboard.dangerouslyPasteHTML(index, converted, "user");
    };

    const tryAttach = () => {
      const editor = quillRef.current?.getEditor();
      if (!editor) {
        raf = requestAnimationFrame(tryAttach);
        return;
      }
      const root = editor.root;
      // Capture phase so we run before Quill's own bubble-phase paste handler.
      root.addEventListener("paste", onPaste, true);
      detach = () => root.removeEventListener("paste", onPaste, true);
    };
    tryAttach();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      detach?.();
    };
  }, []);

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
