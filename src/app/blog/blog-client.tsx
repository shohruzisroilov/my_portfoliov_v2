"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState, useCallback, useEffect, useRef } from "react";
import { Post } from "@/types";
import { loadMorePosts } from "./actions";
import { useLanguage } from "@/components/layout/language-provider";

// How many batches load automatically on scroll before the reader has to ask
// for more. Keeps the footer reachable on long archives.
const AUTO_LOAD_LIMIT = 2;

// Group a year's posts by month, newest month first
function groupByMonth(list: Post[]) {
  const byMonth: Record<number, Post[]> = {};
  list.forEach((post) => {
    const month = new Date(post.date).getMonth();
    if (!byMonth[month]) byMonth[month] = [];
    byMonth[month].push(post);
  });
  return Object.keys(byMonth)
    .map(Number)
    .sort((a, b) => b - a)
    .map((month) => ({ month, posts: byMonth[month] }));
}

export default function BlogClient({
  initialPosts,
  total,
}: {
  initialPosts: Post[];
  total: number;
}) {
  const { t, formatDate } = useLanguage();
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const hasMore = posts.length < total;

  const loadMore = useCallback(async () => {
    setLoading(true);
    try {
      const more = await loadMorePosts(posts.length);
      setPosts((prev) => {
        const seen = new Set(prev.map((p) => p.slug));
        return [...prev, ...more.filter((p) => !seen.has(p.slug))];
      });
    } finally {
      setLoading(false);
    }
  }, [posts.length]);

  const autoLoadsUsed = useRef(0);
  const autoLoadExhausted = autoLoadsUsed.current >= AUTO_LOAD_LIMIT;

  useEffect(() => {
    if (!hasMore || autoLoadsUsed.current >= AUTO_LOAD_LIMIT) return;
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          autoLoadsUsed.current += 1;
          loadMore();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loading, loadMore]);

  const byYear = [...posts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .reduce(
      (acc, post) => {
        const year = new Date(post.date).getFullYear();
        if (!acc[year]) acc[year] = [];
        acc[year].push(post);
        return acc;
      },
      {} as Record<number, Post[]>,
    );

  const years = Object.keys(byYear)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <div>
      {/* Page header */}
      <div className="border-b border-border bg-surface-soft/30">
        <div className="container-portfolio py-8 md:py-10">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {t.blog.title}
          </h1>
          {t.blog.subtitle ? (
            <p className="text-muted-foreground mt-2 text-sm md:text-base max-w-md">
              {t.blog.subtitle}
            </p>
          ) : null}
        </div>
      </div>

      <div className="container-portfolio py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-10 lg:gap-14 items-start">
          {/* Main Content Column */}
          <div className="space-y-10">
            <div className="space-y-14">
              <AnimatePresence mode="popLayout">
                {years.length > 0 ? (
                  years.map((year) => (
                    <section key={year} className="space-y-8">
                      {/* Year label */}
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-border bg-surface-soft text-sm font-bold tracking-wide text-foreground">
                          {year}
                        </span>
                        <div className="flex-1 h-px bg-border" />
                      </div>

                      {/* Months within the year */}
                      {groupByMonth(byYear[year]).map(({ month, posts: monthPosts }) => (
                        <div key={month} className="space-y-1">
                          <h2 className="text-base font-semibold text-muted-foreground mb-3 tracking-tight">
                            {formatDate(monthPosts[0].date, "MMMM")}
                          </h2>

                          <div className="space-y-0.5">
                            {monthPosts.map((post: Post, index: number) => (
                              <motion.article
                                key={post.slug}
                                layout
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                transition={{ duration: 0.25, delay: index * 0.04 }}
                                className="group w-full"
                              >
                                <Link
                                  href={`/blog/${post.slug}`}
                                  className="flex items-center justify-between gap-4 rounded-xl px-4 py-4 -mx-4 transition-all duration-200 hover:bg-surface-soft"
                                >
                                  <div className="min-w-0 flex-1">
                                    <time className="text-[11px] font-medium text-muted-foreground/60 tabular-nums uppercase tracking-wide">
                                      {formatDate(post.date, "MMM d")}
                                    </time>
                                    <h3 className="text-[15px] md:text-base font-semibold group-hover:text-foreground transition-colors leading-snug tracking-tight mt-0.5">
                                      {post.title}
                                    </h3>
                                  </div>
                                  <div className="shrink-0 w-7 h-7 rounded-full border border-border flex items-center justify-center text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:border-foreground/20 group-hover:text-foreground transition-all duration-200">
                                    <ArrowRight size={13} strokeWidth={2.5} />
                                  </div>
                                </Link>
                              </motion.article>
                            ))}
                          </div>
                        </div>
                      ))}
                    </section>
                  ))
                ) : (
                  <div className="py-20 text-center text-muted-foreground border border-dashed border-border rounded-2xl">
                    <p className="text-sm">{t.blog.noPosts}</p>
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Load more */}
            {hasMore && (
              <div ref={sentinelRef} className="flex justify-center py-8">
                {loading ? (
                  <div
                    className="flex items-center gap-1.5 text-muted-foreground/60"
                    role="status"
                    aria-label="Loading more posts"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" />
                  </div>
                ) : (
                  autoLoadExhausted && (
                    <button
                      onClick={loadMore}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-sm font-medium cursor-pointer hover:bg-surface-soft transition-all active:scale-[0.98]"
                    >
                      {t.blog.loadMore}
                      <span className="text-muted-foreground text-xs">
                        {posts.length} / {total}
                      </span>
                    </button>
                  )
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="order-first lg:order-none lg:sticky lg:top-[80px] space-y-4">
            <div className="rounded-2xl border border-border bg-surface-soft/40 p-5 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="text-[#2AABEE]">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                </span>
                <h3 className="text-sm font-semibold">
                  {t.blog.telegramTitle}
                </h3>
              </div>
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                {t.blog.telegramDesc}{" "}
                <a
                  href="https://t.me/shohruzisroilov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-foreground hover:underline underline-offset-2"
                >
                  {t.blog.telegramChannelName}
                </a>
                {t.blog.telegramDescEnd}
              </p>
              <a
                href="https://t.me/shohruzisroilov"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                {t.blog.joinChannel}
                <ArrowRight size={12} strokeWidth={2.5} />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
