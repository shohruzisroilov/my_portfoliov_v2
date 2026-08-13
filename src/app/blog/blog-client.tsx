"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { format } from "date-fns";
import { ArrowRight } from "lucide-react";
import { useState, useCallback, useEffect, useRef } from "react";
import { Post } from "@/types";
import { loadMorePosts } from "./actions";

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

  // Auto-load the first few batches on scroll, then hand control over to the
  // button. Loading forever kept pushing the footer — which holds the site's
  // secondary navigation — out of reach.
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

  // Group posts by year (copy before sorting to avoid mutating state)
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
      <div className="bg-surface-soft/40">
        <div className="container-portfolio py-7">
          {/* Treated as a label, not a headline: this thin band names the
              archive, while the month headings below carry the page's type
              hierarchy. Sized above it, it competed with the post titles. */}
          <h1 className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-center text-muted-foreground">
            Blog
          </h1>
        </div>
      </div>

      <div className="container-portfolio py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10 lg:gap-16 items-start">
          {/* Main Content Column */}
          <div className="space-y-10">
            {/* Posts List with Sticky Sidebar Timeline */}
            <div className="space-y-14">
              <AnimatePresence mode="popLayout">
                {years.length > 0 ? (
                  years.map((year) => (
                    <section key={year} className="space-y-8">
                      {/* Sticky year pill — stays visible while scrolling this year,
                          and swaps to the next year's pill as it scrolls in */}
                      <div className="sticky top-20 z-20 inline-flex items-center px-4 py-1.5 rounded-full border border-border bg-surface-soft text-base font-bold tracking-wide text-foreground shadow-sm">
                        {year}
                      </div>

                      {/* Months within the year */}
                      {groupByMonth(byYear[year]).map(({ month, posts: monthPosts }) => (
                        <div key={month} className="space-y-3">
                          <h2 className="text-xl md:text-2xl font-bold tracking-tight">
                            {format(new Date(monthPosts[0].date), "MMMM")}
                          </h2>

                          <div className="divide-y divide-border border-t border-border">
                            {monthPosts.map((post: Post, index: number) => (
                              <motion.article
                                key={post.slug}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                className="group w-full"
                              >
                                <Link
                                  href={`/blog/${post.slug}`}
                                  className="flex items-center justify-between gap-4 rounded-xl px-4 py-4 -mx-4 transition-colors duration-200 group-hover:bg-surface-soft/60"
                                >
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-3 mb-1.5">
                                      <time className="text-xs font-medium text-muted-foreground">
                                        {format(new Date(post.date), "d MMMM yyyy")}
                                      </time>
                                    </div>
                                    <h3 className="text-lg md:text-xl font-semibold group-hover:text-accent transition-colors leading-snug tracking-tight">
                                      {post.title}
                                    </h3>
                                  </div>
                                  <ArrowRight
                                    size={20}
                                    className="shrink-0 text-accent opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                                  />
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
                    No posts found.
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Sentinel for the first auto-loads, then an explicit control */}
            {hasMore && (
              <div ref={sentinelRef} className="flex justify-center py-8">
                {loading ? (
                  <div
                    className="flex items-center gap-2 text-muted-foreground"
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
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border font-medium cursor-pointer hover:bg-surface-soft transition-colors"
                    >
                      Load more posts
                      <span className="text-muted-foreground">
                        {posts.length} / {total}
                      </span>
                    </button>
                  )
                )}
              </div>
            )}
          </div>

          {/* Sidebar — above the list on mobile. Below it, the card sat after
              the whole archive and was effectively unreachable. */}
          <aside className="order-first lg:order-none lg:sticky lg:top-20 space-y-6">
            <div className="p-5 rounded-2xl bg-surface-soft/50 border border-border space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-foreground">
                Telegram
              </h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                Find my latest articles and tutorials on my{" "}
                <a
                  href="https://t.me/ShohruzIsroilov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline font-bold"
                >
                  @ShohruzIsroilov
                </a>{" "}
                telegram channel.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
