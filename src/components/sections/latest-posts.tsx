import Link from "next/link";
import { format } from "date-fns";
import { ArrowRight } from "lucide-react";
import { Post } from "@/types";

export function LatestPosts({ posts }: { posts: Post[] }) {
  if (!posts.length) return null;

  return (
    <section>
      <div className="container-portfolio py-16 md:py-20">
        {/* Header */}
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Latest blog
          </h2>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-accent transition-colors whitespace-nowrap"
          >
            View all
            <ArrowRight
              size={16}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>

        {/* Posts */}
        <div className="divide-y divide-border border-t border-border">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex items-center justify-between gap-4 rounded-xl px-4 py-5 -mx-4 transition-colors duration-200 hover:bg-surface-soft/60"
            >
              <div className="min-w-0">
                <time className="text-xs font-medium text-muted-foreground">
                  {format(new Date(post.date), "d MMMM yyyy")}
                </time>
                <h3 className="mt-1 text-lg md:text-xl font-semibold leading-snug tracking-tight group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
              </div>
              <ArrowRight
                size={20}
                className="shrink-0 text-accent opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
