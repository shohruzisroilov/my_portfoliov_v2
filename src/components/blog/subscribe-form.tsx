"use client";

import { useState, FormEvent } from "react";
import { Mail, Check, Loader2 } from "lucide-react";
import { addSubscriber } from "@/lib/actions/stats";

interface Props {
  language?: "EN" | "UZ" | "RU";
}

const COPY = {
  EN: {
    placeholder: "your@email.com",
    button: "Subscribe",
    submitting: "Subscribing...",
    success: "Subscribed!",
    invalid: "Enter a valid email",
  },
  UZ: {
    placeholder: "email@misol.uz",
    button: "Obuna",
    submitting: "Yuborilmoqda...",
    success: "Obuna bo'ldingiz!",
    invalid: "To'g'ri email kiriting",
  },
  RU: {
    placeholder: "email@example.ru",
    button: "Подписаться",
    submitting: "Отправка...",
    success: "Вы подписаны!",
    invalid: "Введите корректный email",
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SubscribeForm({ language = "EN" }: Props) {
  const t = COPY[language];
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      setError(t.invalid);
      return;
    }
    setStatus("loading");
    setError("");
    const res = await addSubscriber(email);
    if ("error" in res && res.error) {
      setStatus("error");
      setError(res.error);
      return;
    }
    setStatus("success");
    setEmail("");
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-2">
      <div className="relative">
        <div className="absolute left-3 inset-y-0 flex items-center pointer-events-none text-foreground/30">
          <Mail size={15} />
        </div>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.placeholder}
          disabled={status === "loading" || status === "success"}
          className="w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border border-border bg-background focus:outline-none focus:border-accent transition-colors disabled:opacity-60"
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading" || status === "success"}
        className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-xl bg-foreground text-background hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "loading" && <Loader2 size={14} className="animate-spin" />}
        {status === "success" && <Check size={14} />}
        {status === "loading" ? t.submitting : status === "success" ? t.success : t.button}
      </button>
      {status === "error" && error && (
        <p className="text-xs text-red-500 mt-1">{error}</p>
      )}
    </form>
  );
}
