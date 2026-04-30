import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { posts } from "./data";

const BLOG_DIR = path.join(process.cwd(), "src/content/blog");

export async function getPostBySlug(slug: string) {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  
  if (fs.existsSync(filePath)) {
    const source = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(source);
    return {
      meta: data,
      content,
    };
  }

  // Fallback to mock data
  const mockPost = posts.find((p) => p.slug === slug);
  if (!mockPost) throw new Error("Post not found");

  return {
    meta: {
      title: mockPost.title,
      date: mockPost.date,
      excerpt: mockPost.excerpt,
      tags: mockPost.tags,
      language: mockPost.language,
    },
    content: `${mockPost.excerpt}\n\nThis is a placeholder for the full content of the blog post. In a real application, this content would be loaded from an MDX file in the \`content/blog\` directory.`,
  };
}

export async function getAllPostSlugs() {
  return posts.map((post) => post.slug);
}
