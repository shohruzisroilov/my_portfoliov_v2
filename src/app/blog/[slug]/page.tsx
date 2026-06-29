import { getPostBySlug, getPosts } from "@/lib/actions/posts";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, ArrowRight, Grid } from "lucide-react";
import { PostProgress } from "@/components/ui/post-progress";
import { CopyEmail } from "@/components/ui/copy-email";
import type { Metadata } from "next";
import { marked } from "marked";
import "./blog-content.css";

marked.setOptions({ gfm: true, breaks: false });

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://www.shohruzisroilov.uz";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  try {
    const post = await getPostBySlug(params.slug);
    if (!post) return { title: "Post Not Found" };

    const url = `${BASE_URL}/blog/${post.slug}`;
    const tags = post.tags ?? [];
    const publishedTime = new Date(post.date).toISOString();

    return {
      title: post.title,
      description: post.excerpt,
      keywords: tags,
      authors: [{ name: "Shohruz" }],
      alternates: { canonical: url },
      openGraph: {
        title: post.title,
        description: post.excerpt,
        url,
        siteName: "Shohruz Isroilov",
        type: "article",
        publishedTime,
        authors: ["Shohruz"],
        tags,
      },
      twitter: {
        card: "summary",
        title: post.title,
        description: post.excerpt,
      },
    };
  } catch {
    return { title: "Post Not Found" };
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;

  try {
    const post = await getPostBySlug(slug);
    const allPosts = await getPosts();

    if (!post) notFound();

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      author: { "@type": "Person", name: "Shohruz" },
      datePublished: new Date(post.date).toISOString(),
      dateModified: new Date(post.updatedAt).toISOString(),
      url: `${BASE_URL}/blog/${post.slug}`,
      keywords: (post.tags ?? []).join(", "),
      publisher: {
        "@type": "Person",
        name: "Shohruz",
        url: BASE_URL,
      },
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PostProgress />
        <article className="py-24 animate-in fade-in duration-700">
          <div className="container-blog">
            {/* Back button */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-foreground/40 hover:text-accent transition-colors mb-12 group"
            >
              <ArrowLeft
                size={16}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Back to Blog
            </Link>

            {/* Header */}
            <header className="mb-16">
              <div className="flex items-center gap-4 text-sm text-foreground/40 mb-6">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  {format(new Date(post.date), "MMMM d, yyyy")}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={14} />{post.readTime} read
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                {post.title}
              </h1>
              <div className="flex flex-wrap gap-2">
                {post.tags?.map((tag: string) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-surface-soft border border-border rounded-full text-xs font-medium text-foreground/60"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </header>

            {/* Content — old posts are markdown, new posts are Quill HTML;
                marked renders markdown and passes raw HTML through unchanged. */}
            <div
              className="blog-content max-w-none"
              dangerouslySetInnerHTML={{ __html: marked.parse(post.content) as string }}
            />

            {/* Footer Navigation */}
            <footer className="mt-20 pt-12 border-t border-border">
              <div className="flex items-center justify-between md:grid md:grid-cols-3 gap-4 md:gap-8">
                {/* Previous Post (Older) */}
                <div className="flex justify-start">
                  {(() => {
                    const sortedPosts = [...allPosts].sort(
                      (a, b) =>
                        new Date(b.date).getTime() - new Date(a.date).getTime(),
                    );
                    const currentIndex = sortedPosts.findIndex(
                      (p) => p.slug === slug,
                    );
                    const prevPost = sortedPosts[currentIndex + 1];

                    if (prevPost) {
                      return (
                        <Link
                          href={`/blog/${prevPost.slug}`}
                          className="group flex items-center gap-2 text-xs font-bold text-foreground/40 uppercase tracking-widest hover:text-accent transition-colors"
                          title={`Previous: ${prevPost.title}`}
                        >
                          <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-accent group-hover:bg-accent/5 transition-all">
                            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                          </div>
                          <span className="hidden md:block">Previous Post</span>
                        </Link>
                      );
                    }
                    return <div className="w-10 md:w-auto" />; // Placeholder
                  })()}
                </div>

                {/* See All */}
                <div className="flex justify-center">
                  <Link
                    href="/blog"
                    className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-2.5 rounded-full bg-surface-soft border border-border text-xs md:text-sm font-bold hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all group shadow-sm"
                  >
                    <Grid size={16} className="group-hover:rotate-90 transition-transform duration-500" />
                    See All
                  </Link>
                </div>

                {/* Next Post (Newer) */}
                <div className="flex justify-end">
                  {(() => {
                    const sortedPosts = [...allPosts].sort(
                      (a, b) =>
                        new Date(b.date).getTime() - new Date(a.date).getTime(),
                    );
                    const currentIndex = sortedPosts.findIndex(
                      (p) => p.slug === slug,
                    );
                    const nextPost = sortedPosts[currentIndex - 1];

                    if (nextPost) {
                      return (
                        <Link
                          href={`/blog/${nextPost.slug}`}
                          className="group flex items-center gap-2 text-xs font-bold text-foreground/40 uppercase tracking-widest hover:text-accent transition-colors"
                          title={`Next: ${nextPost.title}`}
                        >
                          <span className="hidden md:block">Next Post</span>
                          <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-accent group-hover:bg-accent/5 transition-all">
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                          </div>
                        </Link>
                      );
                    }
                    return <div className="w-10 md:w-auto" />; // Placeholder
                  })()}
                </div>
              </div>

              <div className="mt-16 text-center text-sm text-foreground/40">
                Found a mistake? Please let me know at{" "}
                <CopyEmail email="devshohruz@gmail.com" />
              </div>
            </footer>
          </div>
        </article>
      </>
    );
  } catch {
    notFound();
  }
}
