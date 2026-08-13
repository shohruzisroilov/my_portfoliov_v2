"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CopyEmail({ email }: { email: string }) {
  const [isCopied, setIsCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  return (
    <button
      onClick={copy}
      className={cn(
        "group inline-flex items-center gap-2 px-2 py-1 rounded-md cursor-pointer transition-all duration-300",
        isCopied
          ? "bg-foreground/10 text-foreground"
          : "hover:bg-surface-soft hover:text-foreground"
      )}
      title="Click to copy email"
    >
      <span className="underline decoration-dotted underline-offset-4">{email}</span>
      {isCopied ? (
        <Check size={12} className="animate-in zoom-in duration-300" />
      ) : (
        <Copy size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
      )}
    </button>
  );
}
