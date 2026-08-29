import { getPostBySlug, getPosts } from "@/lib/actions/posts";
import { notFound } from "next/navigation";
import { PostProgress } from "@/components/ui/post-progress";
import type { Metadata } from "next";
import { marked } from "marked";
import { highlightCodeBlocks } from "@/lib/highlight";
import { PostHeader } from "@/components/blog/post-header";
import { PostFooter } from "@/components/blog/post-footer";
import "./blog-content.css";

marked.setOptions({ gfm: true, breaks: false });

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://www.shohruzisroilov.uz";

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
            <PostHeader title={post.title} date={post.date} />

            {/* Divider */}
            <div className="h-px bg-border mb-12" />

            {/* Content */}
            <div
              className="blog-content max-w-none"
              dangerouslySetInnerHTML={{ __html: contentHtml }}
            />

            {/* Footer Navigation */}
            <PostFooter slug={slug} allPosts={allPosts} />
          </div>
        </article>
      </>
    );
  } catch {
    notFound();
  }
}
