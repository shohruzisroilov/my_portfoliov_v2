"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({ text }: { text: string }) {
  const [isCopied, setIsCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <button
      onClick={copy}
      className="absolute right-4 top-4 p-2 rounded-lg bg-background/50 border border-border text-muted-foreground hover:text-foreground transition-all backdrop-blur-sm"
      aria-label="Copy code"
    >
      {isCopied ? <Check size={14} /> : <Copy size={14} />}
    </button>
  );
}
