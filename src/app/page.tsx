import { Hero } from "@/components/sections/hero";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { LatestPosts } from "@/components/sections/latest-posts";
import { getFeaturedProjects } from "@/lib/actions/projects";
import { getPosts } from "@/lib/actions/posts";

export default async function Home() {
  const [featuredProjects, latestPosts] = await Promise.all([
    getFeaturedProjects(),
    getPosts(),
  ]);

  return (
    <div className="flex flex-col">
      <Hero />
      <FeaturedProjects projects={featuredProjects} />
      <LatestPosts posts={latestPosts} />

      {/* Newsletter or CTA section */}
      <section className="py-24 border-t border-border">
        <div className="container-blog text-center">
          <h2 className="text-2xl font-bold mb-4">
            Let&apos;s build something together.
          </h2>
          <p className="text-foreground/60 mb-8 max-w-sm mx-auto">
            I&apos;m always open to discussing new projects, creative ideas or
            opportunities to be part of your visions.
          </p>
          <a
            href="https://t.me/shokhruzisroilov"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-sm font-medium text-background transition-colors hover:opacity-90"
          >
            Join Telegram
          </a>
        </div>
      </section>
    </div>
  );
}
