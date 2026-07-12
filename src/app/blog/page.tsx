import { getPublishedPosts } from "@/lib/actions/posts";
import BlogClient from "./blog-client";

import type { Metadata } from "next";

const description =
  "Articles and notes on programming, frontend, JavaScript, React, Next.js, books, and startups — and the lessons I learn along the way.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  keywords: ["blog", "programming", "frontend", "JavaScript", "TypeScript", "React", "Next.js", "web development"],
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog · Shohruz Isroilov",
    description,
    url: "/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog · Shohruz Isroilov",
    description,
  },
};

export default async function BlogPage() {
  const { posts, total } = await getPublishedPosts();

  return <BlogClient initialPosts={posts} total={total} />;
}
