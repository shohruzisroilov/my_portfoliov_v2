"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { format } from "date-fns";
import { Search, Languages } from "lucide-react";
import { cn } from "@/lib/utils";
import { ParsedPost } from "@/types";
import { SubscribeForm } from "@/components/blog/subscribe-form";

export default function BlogClient({ initialPosts }: { initialPosts: ParsedPost[] }) {
  const posts = initialPosts;
  const [searchQuery, setSearchQuery] = useState("");
  const [activeLanguage, setActiveLanguage] = useState<"EN" | "UZ" | "RU">("UZ");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [showMoreTags, setShowMoreTags] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Persistence
  useEffect(() => {
    const savedLang = localStorage.getItem("blog-language") as "EN" | "UZ" | "RU";
    if (savedLang && (savedLang === "EN" || savedLang === "UZ" || savedLang === "RU")) {
      setActiveLanguage(savedLang);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("blog-language", activeLanguage);
    }
  }, [activeLanguage, mounted]);

  const availableTags = Array.from(
    new Set(
      posts.filter((p) => p.language === activeLanguage).flatMap((p) => p.tags),
    ),
  );

  const displayedTags = showMoreTags
    ? availableTags
    : availableTags.slice(0, 10);

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLanguage = post.language === activeLanguage;
    const matchesTag = !selectedTag || post.tags.includes(selectedTag);
    return matchesSearch && matchesLanguage && matchesTag;
  });

  // Group posts by year
  const groupedPosts = filteredPosts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .reduce(
      (acc, post) => {
        const year = new Date(post.date).getFullYear();
        if (!acc[year]) acc[year] = [];
        acc[year].push(post);
        return acc;
      },
      {} as Record<number, typeof posts>,
    );

  const years = Object.keys(groupedPosts)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <div className="py-24">
      <div className="container-portfolio">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-16 lg:gap-24 items-start">
          {/* Main Content Column */}
          <div className="space-y-16">
            <div className="mb-16">
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-4xl font-bold tracking-tight">Blog</h1>
                <div className="flex items-center gap-3">
                  <Languages size={18} className="text-foreground/40" />
                  <div className="flex items-center bg-surface-soft border border-border p-1 rounded-xl">
                    <button
                      onClick={() => {
                        setActiveLanguage("UZ");
                        setSelectedTag(null);
                      }}
                      className={cn(
                        "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                        activeLanguage === "UZ"
                          ? "bg-accent text-accent-foreground shadow-sm"
                          : "text-foreground/40 hover:text-foreground",
                      )}
                    >
                      UZ
                    </button>
                    <button
                      onClick={() => {
                        setActiveLanguage("RU");
                        setSelectedTag(null);
                      }}
                      className={cn(
                        "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                        activeLanguage === "RU"
                          ? "bg-accent text-accent-foreground shadow-sm"
                          : "text-foreground/40 hover:text-foreground",
                      )}
                    >
                      RU
                    </button>
                    <button
                      onClick={() => {
                        setActiveLanguage("EN");
                        setSelectedTag(null);
                      }}
                      className={cn(
                        "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                        activeLanguage === "EN"
                          ? "bg-accent text-accent-foreground shadow-sm"
                          : "text-foreground/40 hover:text-foreground",
                      )}
                    >
                      EN
                    </button>
                  </div>
                </div>
              </div>
              <p className="text-lg text-foreground/60 leading-relaxed max-w-2xl">
                Thoughts on software engineering, design, and my journey in tech.
              </p>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col gap-8 mb-20">
              <div className="relative max-w-md group">
                <div className="absolute left-4 inset-y-0 flex items-center pointer-events-none text-foreground/20 group-focus-within:text-accent transition-colors">
                  <Search size={18} strokeWidth={2.5} />
                </div>
                <input
                  type="text"
                  placeholder="Search posts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-surface-soft focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div className="flex flex-wrap gap-2 items-center">
                <button
                  onClick={() => setSelectedTag(null)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-medium border transition-colors",
                    !selectedTag
                      ? "bg-accent text-accent-foreground border-accent"
                      : "bg-surface-soft border-border hover:border-foreground/20",
                  )}
                >
                  All
                </button>
                {displayedTags.map((tag) => (
                  <motion.button
                    key={tag}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={() => setSelectedTag(tag)}
                    className={cn(
                      "px-4 py-2 rounded-xl text-sm font-medium border transition-colors",
                      selectedTag === tag
                        ? "bg-accent text-accent-foreground border-accent"
                        : "bg-surface-soft border-border hover:border-foreground/20",
                    )}
                  >
                    {tag}
                  </motion.button>
                ))}
                {availableTags.length > 10 && (
                  <button
                    onClick={() => setShowMoreTags((v) => !v)}
                    className="px-4 py-2 rounded-xl text-sm font-medium border border-dashed border-border text-foreground/60 hover:text-foreground hover:border-foreground/30 transition-colors"
                  >
                    {showMoreTags ? "− Show less" : `+ Show ${availableTags.length - 10} more`}
                  </button>
                )}
              </div>
            </div>

            {/* Posts List with Sticky Sidebar Timeline */}
            <div className="space-y-32">
              <AnimatePresence mode="popLayout">
                {years.length > 0 ? (
                  years.map((year) => (
                    <section
                      key={year}
                      className="flex flex-col md:flex-row gap-8 md:gap-16 relative"
                    >
                      {/* Sticky Year Indicator (Minimal Sidebar) */}
                      <div className="md:w-12 shrink-0">
                        <div className="sticky top-32 z-10">
                          <h2 className="text-lg font-bold tracking-tight text-accent/30 select-none pointer-events-none">
                            {year}
                          </h2>
                        </div>
                      </div>

                      {/* Year Posts List */}
                      <div className="flex-grow space-y-20">
                        {groupedPosts[year].map((post: ParsedPost, index: number) => (
                          <motion.article
                            key={post.slug}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className="group w-full"
                          >
                            <Link href={`/blog/${post.slug}`} className="block">
                              <div className="flex items-center gap-3 mb-4">
                                <time className="text-sm font-medium text-foreground/40">
                                  {format(new Date(post.date), "MMMM d")}
                                </time>
                                <span className="w-1.5 h-1.5 rounded-full bg-accent/20" />
                                <span className="text-xs text-foreground/30">
                                  {post.readTime} read
                                </span>
                              </div>
                              <h3 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-accent transition-colors leading-tight tracking-tight">
                                {post.title}
                              </h3>
                              <p className="text-lg text-foreground/60 leading-relaxed mb-6 line-clamp-2">
                                {post.excerpt}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {post.tags.map((tag: string) => (
                                  <span
                                    key={tag}
                                    className="text-[11px] font-bold uppercase tracking-widest text-accent/50 group-hover:text-accent transition-colors"
                                  >
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            </Link>
                          </motion.article>
                        ))}
                      </div>
                    </section>
                  ))
                ) : (
                  <div className="py-20 text-center text-foreground/40 border border-dashed border-border rounded-2xl">
                    {activeLanguage === "UZ"
                      ? "Mos keluvchi maqolalar topilmadi."
                      : activeLanguage === "RU"
                      ? "Подходящих статей не найдено."
                      : "No posts found matching your criteria."}
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="sticky top-24 space-y-6">
            <div className="p-6 rounded-3xl bg-surface-soft/50 border border-border space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-foreground">
                {activeLanguage === "UZ" ? "Obuna bo'ling" : activeLanguage === "RU" ? "Подписаться" : "Subscribe"}
              </h3>
              <p className="text-sm text-foreground/60 leading-relaxed">
                {activeLanguage === "UZ"
                  ? "Yangi maqolalar haqida bevosita pochtangizga xabar oling."
                  : activeLanguage === "RU"
                  ? "Получайте уведомления о новых статьях прямо на почту."
                  : "Get notified about new articles directly in your inbox."}
              </p>
              <SubscribeForm language={activeLanguage} />
            </div>

            <div className="p-6 rounded-3xl bg-surface-soft/50 border border-border space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-widest text-foreground">
                Telegram
              </h3>
              <p className="text-sm text-foreground/60 leading-relaxed">
                {activeLanguage === "UZ"
                  ? "Yangi maqola va darslarni "
                  : activeLanguage === "RU"
                  ? "Новые статьи и уроки можно найти в моём "
                  : "Find my latest articles and tutorials on my "}
                <a
                  href="https://t.me/shokhruzisroilov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline font-bold"
                >
                  @shokhruzisroilov
                </a>
                {activeLanguage === "UZ"
                  ? " telegram kanalimda topishingiz mumkin."
                  : activeLanguage === "RU"
                  ? " телеграм-канале."
                  : " telegram channel."}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
