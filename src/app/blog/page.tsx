import { getPosts } from "@/lib/actions/posts";
import BlogClient from "./blog-client";

export const metadata = {
  title: "Blog",
  description: "Read my latest articles on software development, AI, and career.",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return <BlogClient initialPosts={posts} />;
}
