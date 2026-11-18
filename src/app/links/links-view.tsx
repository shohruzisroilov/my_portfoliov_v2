"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Copy,
  Check,
  CheckCircle2,
  Moon,
  Sun,
} from "lucide-react";
import { BrandIcon, LOGO, BrandKey } from "@/components/ui/brand-icons";
import { useLanguage } from "@/components/layout/language-provider";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

interface LinkItem {
  id: string;
  key?: BrandKey;
  href: string;
  colorClass: string;
  hoverClass: string;
}

const LINK_ITEMS: LinkItem[] = [
  {
    id: "telegram",
    key: "telegram",
    href: "https://t.me/shohruzisroilov",
    colorClass: "text-sky-500 bg-sky-500/10 dark:bg-sky-500/15 border-sky-500/20",
    hoverClass: "group-hover:border-sky-500/40 group-hover:shadow-sky-500/10",
  },
  {
    id: "youtube",
    key: "youtube",
    href: "https://www.youtube.com/@Shohruz_Isroilov",
    colorClass: "text-red-500 bg-red-500/10 dark:bg-red-500/15 border-red-500/20",
    hoverClass: "group-hover:border-red-500/40 group-hover:shadow-red-500/10",
  },
  {
    id: "instagram",
    key: "instagram",
    href: "https://www.instagram.com/shohruz_usmonovich/",
    colorClass: "text-pink-500 bg-pink-500/10 dark:bg-pink-500/15 border-pink-500/20",
    hoverClass: "group-hover:border-pink-500/40 group-hover:shadow-pink-500/10",
  },
  {
    id: "linkedin",
    key: "linkedin",
    href: "https://www.linkedin.com/in/shohruzisroilov/",
    colorClass: "text-blue-600 bg-blue-600/10 dark:bg-blue-600/15 border-blue-600/20",
    hoverClass: "group-hover:border-blue-600/40 group-hover:shadow-blue-600/10",
  },
  {
    id: "website",
    key: "website",
    href: "https://www.shohruzisroilov.uz/",
    colorClass: "text-emerald-500 bg-emerald-500/10 dark:bg-emerald-500/15 border-emerald-500/20",
    hoverClass: "group-hover:border-emerald-500/40 group-hover:shadow-emerald-500/10",
  },
  {
    id: "github",
    key: "github",
    href: "https://github.com/shohruzisroilov",
    colorClass: "text-foreground bg-foreground/10 dark:bg-foreground/15 border-foreground/20",
    hoverClass: "group-hover:border-foreground/40 group-hover:shadow-black/10",
  },
];

export function LinksView() {
  const { t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const copyToClipboard = async (text: string, id: string, message?: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      showToast(message || t.links.copiedToast);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      showToast(t.links.copiedToast);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative selection:bg-foreground selection:text-background overflow-x-hidden">
      {/* Background dot grid pattern */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid" aria-hidden="true" />

      {/* Subtle radial glow orb */}
      <div
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[650px] h-[450px] rounded-full opacity-[0.045] dark:opacity-[0.08] blur-3xl"
        style={{ background: "radial-gradient(circle, var(--foreground) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      {/* Top action bar: Back to Home + Language Switcher + Theme Toggle */}
      <header className="w-full max-w-md mx-auto flex items-center justify-between px-4 pt-4 sm:pt-6 relative z-20">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors px-2.5 py-1.5 rounded-xl hover:bg-surface-soft active:scale-95"
        >
          <ArrowLeft size={14} />
          <span>{t.links.backHome}</span>
        </Link>
        <div className="flex items-center gap-1.5">
          <LanguageSwitcher variant="desktop" />
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="inline-flex h-9 w-9 items-center justify-center cursor-pointer rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface-soft transition-all duration-200 active:scale-95"
            aria-label={t.nav.toggleTheme}
          >
            {mounted ? (
              theme === "dark" ? <Sun size={15} /> : <Moon size={15} />
            ) : (
              <span className="h-4 w-4" />
            )}
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow flex flex-col items-center justify-start px-4 pt-6 sm:pt-8 pb-16 relative z-10 w-full max-w-md mx-auto">
        {/* Profile Card Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center w-full mb-8"
        >
          {/* Avatar with pulse ring */}
          <div className="relative mb-4 group cursor-pointer">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden ring-4 ring-background shadow-xl border border-border">
              <Image
                src="/images/shohruz.jpg"
                alt="Shohruz Isroilov"
                fill
                priority
                sizes="(max-width: 640px) 96px, 112px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            {/* Active status pulse */}
            <div
              className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-background flex items-center justify-center shadow-sm"
              title="Online"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-ping opacity-75" />
            </div>
          </div>

          {/* Name & Verified Badge */}
          <div className="flex items-center justify-center gap-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-geist">
              {t.links.title}
            </h1>
            <span
              className="inline-flex items-center justify-center text-sky-500 dark:text-sky-400"
              title="Verified"
            >
              <CheckCircle2 size={19} className="fill-sky-500 text-background dark:text-background" />
            </span>
          </div>

          {/* Position / Headline */}
          <p className="mt-2 text-sm sm:text-base font-medium text-muted-foreground">
            {t.hero.founderPrefix || "Founder at"}{" "}
            <a
              href="https://asossoft.uz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 font-semibold underline underline-offset-4 decoration-blue-500/40 hover:decoration-blue-500 transition-colors"
            >
              AsosSoft.uz
            </a>
          </p>
        </motion.div>

        {/* Links List */}
        <div className="w-full space-y-3">
          {LINK_ITEMS.map((item, idx) => {
            const platformInfo = (t.links.platforms as Record<string, { title: string; handle: string; desc: string }>)[item.id];
            const isCopied = copiedId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: 0.05 * idx,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div
                  className={cn(
                    "group relative flex items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-surface-soft/50 dark:bg-surface-soft/40 border border-border/80 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-soft hover:shadow-md",
                    item.hoverClass
                  )}
                >
                  {/* Clickable Area to URL */}
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 sm:gap-4 flex-grow min-w-0"
                  >
                    {/* Platform Icon Box */}
                    <div
                      className={cn(
                        "flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center border transition-transform duration-200 group-hover:scale-105",
                        item.colorClass
                      )}
                    >
                      {item.key && <BrandIcon path={LOGO[item.key]} size={20} />}
                    </div>

                    {/* Platform Meta Info */}
                    <div className="min-w-0 flex-1 text-left">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2">
                        <span className="text-sm sm:text-base font-semibold text-foreground tracking-tight group-hover:text-foreground">
                          {platformInfo?.title || item.id}
                        </span>
                        <span className="text-xs text-muted-foreground/80 font-mono truncate">
                          {platformInfo?.handle}
                        </span>
                      </div>
                    </div>
                  </a>

                  {/* Actions: Copy URL & External Icon */}
                  <div className="flex items-center gap-1 ml-2 flex-shrink-0">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        copyToClipboard(item.href, item.id);
                      }}
                      className={cn(
                        "inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-background/80 transition-all duration-200 active:scale-95 cursor-pointer",
                        isCopied && "text-emerald-500 bg-emerald-500/10"
                      )}
                      aria-label={t.links.copyLink}
                      title={t.links.copyLink}
                    >
                      {isCopied ? <Check size={14} /> : <Copy size={14} />}
                    </button>

                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg text-muted-foreground group-hover:text-foreground hover:bg-background/80 transition-all duration-200"
                      aria-label={t.links.openLink}
                      title={t.links.openLink}
                    >
                      <ArrowUpRight
                        size={17}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom copyright & attribution */}
        <footer className="mt-12 text-center text-xs text-muted-foreground/70">
          <Link
            href="/"
            className="hover:text-foreground transition-colors font-medium font-geist"
          >
            {t.links.title}
          </Link>{" "}
          · {new Date().getFullYear()} ·{" "}
          <span className="font-mono">shohruzisroilov.uz</span>
        </footer>
      </main>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-foreground text-background text-xs sm:text-sm font-medium shadow-2xl pointer-events-none"
          >
            <Check size={15} className="text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
