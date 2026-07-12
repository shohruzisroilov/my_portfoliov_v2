import prisma from "@/lib/prisma";

// Number of posts loaded per page / per infinite-scroll batch on the public blog.
export const BLOG_PAGE_SIZE = 9;

export async function getPublishedPosts(skip = 0, take = BLOG_PAGE_SIZE) {
  try {
    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where: { published: true },
        orderBy: { date: "desc" },
        skip,
        take,
      }),
      prisma.post.count({ where: { published: true } }),
    ]);
    return { posts, total };
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Failed to fetch posts:", error);
    }
    return { posts: [], total: 0 };
  }
}

export async function getPosts() {
  try {
    return await prisma.post.findMany({
      where: { published: true },
      orderBy: { date: "desc" },
    });
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Failed to fetch posts:", error);
    }
    return [];
  }
}

export async function getPostBySlug(slug: string) {
  try {
    return await prisma.post.findUnique({ where: { slug } });
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Failed to fetch post:", error);
    }
    return null;
  }
}
