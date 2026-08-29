"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/layout/language-provider";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-24">
      <div className="text-center max-w-sm">
        {/* Large 404 */}
        <p className="text-[120px] md:text-[160px] font-black leading-none tracking-tighter text-foreground/[0.06] select-none mb-2">
          404
        </p>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">
          {t.notFound.title}
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-xs mx-auto">
          {t.notFound.subtitle}
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-background rounded-xl text-sm font-semibold hover:opacity-85 transition-opacity active:scale-[0.98]"
        >
          <ArrowLeft size={15} strokeWidth={2.5} />
          {t.notFound.backHome}
        </Link>
      </div>
    </div>
  );
}
