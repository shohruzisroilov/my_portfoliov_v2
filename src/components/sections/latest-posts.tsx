"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { format } from "date-fns";

import { ParsedPost } from "@/types";

export function LatestPosts({ posts }: { posts: ParsedPost[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="py-24">
      <div className="container-blog">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">Latest from Blog</h2>
            <p className="text-foreground/60 max-w-md">
              Notes from my learning journey — programming, AI, books, startups,
              productivity, and life lessons.
            </p>
          </div>
          <Link
            href="/blog"
            className="text-accent font-medium hover:underline hidden md:block"
          >
            Read All Posts
          </Link>
        </div>

        <div className="space-y-8">
          {posts
            .slice(0, 4)
            .map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group border-b border-border pb-8 last:border-0"
            >
              <Link href={`/blog/${post.slug}`} className="block">
                <h3 className="text-xl font-bold group-hover:text-accent transition-colors mb-2">
                  {post.title}
                </h3>
                <p className="text-foreground/60 leading-relaxed max-w-2xl mb-4">
                  {post.excerpt}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <time className="text-xs text-foreground/40 font-medium">
                    {format(new Date(post.date), "MMMM d, yyyy")}
                  </time>
                  {post.tags.length > 0 && (
                    <>
                      <span className="text-xs text-foreground/30">•</span>
                      <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag: string) => (
                          <span
                            key={tag}
                            className="text-xs text-accent font-medium"
                          >
                            #{tag.toLowerCase()}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                  <span className="text-xs text-foreground/30">•</span>
                  <span className="text-xs text-foreground/40">
                    {post.readTime}
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link
            href="/blog"
            className="text-accent font-medium hover:underline"
          >
            Read All Posts
          </Link>
        </div>
      </div>
    </section>
  );
}
