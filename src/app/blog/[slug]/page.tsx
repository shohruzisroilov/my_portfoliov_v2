import { getPostBySlug, getPosts } from "@/lib/actions/posts";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import Link from "next/link";
import { ArrowLeft, Calendar, ArrowRight, Grid } from "lucide-react";
import { PostProgress } from "@/components/ui/post-progress";
import { CopyEmail } from "@/components/ui/copy-email";
import type { Metadata } from "next";
import { marked } from "marked";
import { highlightCodeBlocks } from "@/lib/highlight";
import "./blog-content.css";

marked.setOptions({ gfm: true, breaks: false });

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://www.shohruzisroilov.uz";

// Some posts were saved with &nbsp; between every word (from the rich-text
// editor), which strips normal line-break opportunities and forces the browser
// to break mid-word. Restore regular spaces before rendering.
function cleanHtml(html: string): string {
  return html.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}

function snippet(html: string, len = 160): string {
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length <= len ? text : text.slice(0, len).replace(/\s+\S*$/, "") + "…";
}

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
    if (!post) return {};

    const url = `${BASE_URL}/blog/${post.slug}`;
    const description = snippet(post.content);
    const publishedTime = new Date(post.date).toISOString();
    const modifiedTime = new Date(post.updatedAt).toISOString();

    return {
      title: post.title,
      description,
      authors: [{ name: "Shohruz Isroilov", url: BASE_URL }],
      alternates: { canonical: url },
      openGraph: {
        title: post.title,
        description,
        url,
        siteName: "Shohruz Isroilov",
        type: "article",
        publishedTime,
        modifiedTime,
        authors: ["Shohruz Isroilov"],
      },
      twitter: {
        card: "summary_large_image",
        title: post.title,
        description,
        creator: "@shohruzdev",
      },
    };
  } catch {
    return {};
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

    const contentHtml = await highlightCodeBlocks(
      marked.parse(cleanHtml(post.content)) as string,
    );

    const postUrl = `${BASE_URL}/blog/${post.slug}`;

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: snippet(post.content),
      image: `${postUrl}/opengraph-image`,
      inLanguage: "uz",
      author: { "@type": "Person", name: "Shohruz Isroilov", url: BASE_URL },
      datePublished: new Date(post.date).toISOString(),
      dateModified: new Date(post.updatedAt).toISOString(),
      url: postUrl,
      mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
      publisher: {
        "@type": "Person",
        name: "Shohruz Isroilov",
        url: BASE_URL,
      },
    };

    const breadcrumbLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
      ],
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
        />
        <PostProgress />
        <article className="py-24 animate-in fade-in duration-700">
          <div className="container-blog">
            {/* Back button */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors mb-12 group"
            >
              <ArrowLeft
                size={16}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Back to Blog
            </Link>

            {/* Header */}
            <header className="mb-16">
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  {format(new Date(post.date), "MMMM d, yyyy")}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold leading-[1.1] tracking-tight text-balance">
                {post.title}
              </h1>
            </header>

            {/* Content — old posts are markdown, new posts are Quill HTML;
                marked renders markdown and passes raw HTML through unchanged,
                then Shiki highlights whatever code blocks came out of either. */}
            <div
              className="blog-content max-w-none"
              dangerouslySetInnerHTML={{ __html: contentHtml }}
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
                          className="group flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest hover:text-accent transition-colors"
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
                          className="group flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest hover:text-accent transition-colors"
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

              <div className="mt-16 text-center text-sm text-muted-foreground">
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
