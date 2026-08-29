"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Post } from "@/types";
import { useLanguage } from "@/components/layout/language-provider";

export function LatestPosts({ posts }: { posts: Post[] }) {
  const { t, formatDate } = useLanguage();

  if (!posts.length) return null;

  return (
    <section className="border-t border-border">
      <div className="container-portfolio py-16 md:py-20">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              {t.latestPosts.title}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {t.latestPosts.subtitle}
            </p>
          </div>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap shrink-0"
          >
            {t.latestPosts.viewAll}
            <ArrowRight
              size={14}
              strokeWidth={2.5}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>

        {/* Posts */}
        <div className="space-y-1">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex items-center justify-between gap-6 rounded-2xl px-5 py-5 -mx-5 transition-all duration-200 hover:bg-surface-soft"
            >
              <div className="min-w-0 flex-1">
                <time className="text-xs font-medium text-muted-foreground/70 tabular-nums">
                  {formatDate(post.date, "MMM d, yyyy")}
                </time>
                <h3 className="mt-1 text-[17px] font-semibold leading-snug tracking-tight text-foreground group-hover:text-foreground transition-colors">
                  {post.title}
                </h3>
              </div>
              <div className="shrink-0 w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground group-hover:border-foreground/20 group-hover:text-foreground transition-all duration-200">
                <ArrowRight
                  size={14}
                  strokeWidth={2.5}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
