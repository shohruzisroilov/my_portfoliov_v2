"use server";

import { getPublishedPosts, BLOG_PAGE_SIZE } from "@/lib/actions/posts";

export async function loadMorePosts(skip: number) {
  const { posts } = await getPublishedPosts(skip, BLOG_PAGE_SIZE);
  return posts;
}
