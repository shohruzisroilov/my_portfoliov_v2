import { Hero } from "@/components/sections/hero";
import { LatestPosts } from "@/components/sections/latest-posts";
import { getPublishedPosts } from "@/lib/actions/posts";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { posts } = await getPublishedPosts(0, 3);

  return (
    <div className="flex flex-col flex-grow">
      <Hero />
      <LatestPosts posts={posts} />
    </div>
  );
}
