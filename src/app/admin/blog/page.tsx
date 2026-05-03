export const dynamic = "force-dynamic";

import prisma from "@/lib/prisma";
import { deletePost } from "./actions";
import { BlogTable } from "./blog-table";

export default async function AdminBlogList() {
  const posts = await prisma.post.findMany({
    orderBy: { date: "desc" },
  });

  return <BlogTable posts={posts} deleteAction={deletePost} />;
}
