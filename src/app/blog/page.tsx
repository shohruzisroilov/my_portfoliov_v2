import { getPosts } from "@/lib/actions/posts";
import BlogClient from "./blog-client";

export const metadata = {
  title: "Blog",
  description: "Articles on software development, Next.js, TypeScript, React, and career insights from a full-stack developer.",
  keywords: ["blog", "software development", "Next.js", "TypeScript", "React", "web development"],
  alternates: { canonical: "https://shohruz.dev/blog" },
  openGraph: {
    title: "Blog | Shohruz Dev",
    description: "Articles on software development, Next.js, TypeScript, React, and career insights.",
    url: "https://shohruz.dev/blog",
    type: "website",
  },
};

export default async function BlogPage() {
  const posts = await getPosts();

  return <BlogClient initialPosts={posts} />;
}
