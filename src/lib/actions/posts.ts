import prisma from "@/lib/prisma";
import { parseJsonArray } from "@/lib/db-utils";

export async function getPosts() {
  try {
    const posts = await prisma.post.findMany({
      where: { published: true },
      orderBy: { date: "desc" },
    });
    return posts.map((post) => ({ ...post, tags: parseJsonArray(post.tags) }));
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Failed to fetch posts:", error);
    }
    return [];
  }
}

export async function getPostBySlug(slug: string) {
  try {
    const post = await prisma.post.findUnique({ where: { slug } });
    if (!post) return null;
    return { ...post, tags: parseJsonArray(post.tags) };
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Failed to fetch post:", error);
    }
    return null;
  }
}
