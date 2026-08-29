"use client";

import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { useLanguage } from "@/components/layout/language-provider";

export function PostHeader({
  title,
  date,
}: {
  title: string;
  date: Date | string;
}) {
  const { t, formatDate } = useLanguage();

  return (
    <>
      {/* Breadcrumb / Back */}
      <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-10" aria-label="Breadcrumb">
        <Link
          href="/blog"
          className="group inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
        >
          <ArrowLeft
            size={13}
            strokeWidth={2.5}
            className="group-hover:-translate-x-0.5 transition-transform"
          />
          {t.blog.breadcrumb}
        </Link>
        <span className="text-border" aria-hidden="true">/</span>
        <span className="text-foreground/50 truncate max-w-[200px]">{title}</span>
      </nav>

      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-5">
          <Calendar size={12} strokeWidth={2} />
          <time dateTime={new Date(date).toISOString()}>
            {formatDate(date, "MMMM d, yyyy")}
          </time>
        </div>
        <h1 className="text-3xl md:text-[2.75rem] font-bold leading-[1.1] tracking-tight text-balance text-foreground">
          {title}
        </h1>
      </header>
    </>
  );
}
