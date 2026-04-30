import prisma from "@/lib/prisma";

export async function getPosts() {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { date: "desc" },
    });
    return posts.map(post => ({
      ...post,
      tags: JSON.parse(post.tags as unknown as string) as string[]
    }));
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    return [];
  }
}

export async function getPostBySlug(slug: string) {
  try {
    const post = await prisma.post.findUnique({
      where: { slug },
    });
    if (!post) return null;
    return {
      ...post,
      tags: JSON.parse(post.tags as unknown as string) as string[]
    };
  } catch (error) {
    console.error("Failed to fetch post:", error);
    return null;
  }
}
