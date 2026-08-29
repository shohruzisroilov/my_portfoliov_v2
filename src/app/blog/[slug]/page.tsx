import { getPostBySlug, getPosts } from "@/lib/actions/posts";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import Link from "next/link";
import { ArrowLeft, Calendar, ArrowRight, Grid } from "lucide-react";
import { PostProgress } from "@/components/ui/post-progress";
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
        <article className="animate-fade-in py-16 md:py-20">
          <div className="container-blog">
            {/* Breadcrumb / Back */}
            <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-10" aria-label="Breadcrumb">
              <Link
                href="/blog"
                className="group inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <ArrowLeft
                  size={13}
                  strokeWidth={2.5}
                  className="group-hover:-translate-x-0.5 transition-transform"
                />
                Blog
              </Link>
              <span className="text-border" aria-hidden="true">/</span>
              <span className="text-foreground/50 truncate max-w-[200px]">{post.title}</span>
            </nav>

            {/* Header */}
            <header className="mb-12">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-5">
                <Calendar size={12} strokeWidth={2} />
                <time dateTime={new Date(post.date).toISOString()}>
                  {format(new Date(post.date), "MMMM d, yyyy")}
                </time>
              </div>
              <h1 className="text-3xl md:text-[2.75rem] font-bold leading-[1.1] tracking-tight text-balance text-foreground">
                {post.title}
              </h1>
            </header>

            {/* Divider */}
            <div className="h-px bg-border mb-12" />

            {/* Content */}
            <div
              className="blog-content max-w-none"
              dangerouslySetInnerHTML={{ __html: contentHtml }}
            />

            {/* Footer Navigation */}
            <footer className="mt-16 pt-10 border-t border-border">
              <div className="flex items-center justify-between md:grid md:grid-cols-3 gap-4 md:gap-6">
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
                          className="group flex items-center gap-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                          title={`Previous: ${prevPost.title}`}
                        >
                          <div className="w-9 h-9 rounded-xl border border-border flex items-center justify-center group-hover:border-foreground/20 group-hover:bg-surface-soft transition-all">
                            <ArrowLeft size={15} strokeWidth={2.5} className="group-hover:-translate-x-0.5 transition-transform" />
                          </div>
                          <span className="hidden md:block">Previous</span>
                        </Link>
                      );
                    }
                    return <div className="w-9 md:w-auto" />;
                  })()}
                </div>

                {/* See All */}
                <div className="flex justify-center">
                  <Link
                    href="/blog"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-soft border border-border text-xs font-semibold hover:bg-surface-muted transition-all"
                  >
                    <Grid size={14} strokeWidth={2} />
                    All posts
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
                          className="group flex items-center gap-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                          title={`Next: ${nextPost.title}`}
                        >
                          <span className="hidden md:block">Next</span>
                          <div className="w-9 h-9 rounded-xl border border-border flex items-center justify-center group-hover:border-foreground/20 group-hover:bg-surface-soft transition-all">
                            <ArrowRight size={15} strokeWidth={2.5} className="group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </Link>
                      );
                    }
                    return <div className="w-9 md:w-auto" />;
                  })()}
                </div>
              </div>

              {/* Contact note */}
              <div className="mt-12 p-5 rounded-2xl border border-border bg-surface-soft/40 text-center">
                <p className="text-sm text-muted-foreground">
                  Found a mistake or have a thought?{" "}
                  <a
                    href="https://t.me/Shohruz_Isroilov"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-foreground hover:underline underline-offset-2"
                  >
                    @Shohruz_Isroilov
                  </a>
                </p>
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
