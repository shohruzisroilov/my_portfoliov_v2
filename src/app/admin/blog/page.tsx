export const dynamic = "force-dynamic";

import prisma from "@/lib/prisma";
import { deletePost } from "./actions";
import { BlogTable } from "./blog-table";

const PAGE_SIZE = 10;

export default async function AdminBlogList({
  searchParams,
}: {
  searchParams: { page?: string };
}) {
  const page = Math.max(1, Number(searchParams?.page) || 1);

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      orderBy: { date: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.post.count(),
  ]);

  return (
    <BlogTable
      posts={posts}
      deleteAction={deletePost}
      total={total}
      page={page}
      pageSize={PAGE_SIZE}
    />
  );
}
