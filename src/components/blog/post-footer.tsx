"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Grid } from "lucide-react";
import { useLanguage } from "@/components/layout/language-provider";
import { Post } from "@/types";

export function PostFooter({
  slug,
  allPosts,
}: {
  slug: string;
  allPosts: Post[];
}) {
  const { t } = useLanguage();

  const sortedPosts = [...allPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const currentIndex = sortedPosts.findIndex((p) => p.slug === slug);
  const prevPost = sortedPosts[currentIndex + 1];
  const nextPost = sortedPosts[currentIndex - 1];

  return (
    <footer className="mt-16 pt-10 border-t border-border">
      <div className="flex items-center justify-between md:grid md:grid-cols-3 gap-4 md:gap-6">
        {/* Previous Post (Older) */}
        <div className="flex justify-start">
          {prevPost ? (
            <Link
              href={`/blog/${prevPost.slug}`}
              className="group flex items-center gap-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
              title={`${t.blog.previous}: ${prevPost.title}`}
            >
              <div className="w-9 h-9 rounded-xl border border-border flex items-center justify-center group-hover:border-foreground/20 group-hover:bg-surface-soft transition-all">
                <ArrowLeft size={15} strokeWidth={2.5} className="group-hover:-translate-x-0.5 transition-transform" />
              </div>
              <span className="hidden md:block">{t.blog.previous}</span>
            </Link>
          ) : (
            <div className="w-9 md:w-auto" />
          )}
        </div>

        {/* See All */}
        <div className="flex justify-center">
          <Link
            href="/blog"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-soft border border-border text-xs font-semibold hover:bg-surface-muted transition-all"
          >
            <Grid size={14} strokeWidth={2} />
            {t.blog.allPosts}
          </Link>
        </div>

        {/* Next Post (Newer) */}
        <div className="flex justify-end">
          {nextPost ? (
            <Link
              href={`/blog/${nextPost.slug}`}
              className="group flex items-center gap-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
              title={`${t.blog.next}: ${nextPost.title}`}
            >
              <span className="hidden md:block">{t.blog.next}</span>
              <div className="w-9 h-9 rounded-xl border border-border flex items-center justify-center group-hover:border-foreground/20 group-hover:bg-surface-soft transition-all">
                <ArrowRight size={15} strokeWidth={2.5} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ) : (
            <div className="w-9 md:w-auto" />
          )}
        </div>
      </div>

      {/* Contact note */}
      <div className="mt-12 p-5 rounded-2xl border border-border bg-surface-soft/40 text-center">
        <p className="text-sm text-muted-foreground">
          {t.blog.foundMistake}{" "}
          <a
            href="https://t.me/Shohruz_Isroilov"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-foreground hover:underline underline-offset-2"
          >
            @Shohruz_Isroilov
          </a>
        </p>
      </div>
    </footer>
  );
}
