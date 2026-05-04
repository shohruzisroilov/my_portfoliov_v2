"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth-guard";

const PostSchema = z.object({
  title: z.string().min(1, "Title required").max(200),
  slug: z
    .string()
    .min(1, "Slug required")
    .max(200)
    .regex(/^[a-z0-9-]+$/, "Slug: lowercase letters, numbers and hyphens only"),
  excerpt: z.string().min(1, "Excerpt required").max(500),
  content: z.string().min(1, "Content required"),
  readTime: z.string().max(20).optional().default(""),
  language: z.enum(["EN", "UZ", "RU"]),
  tags: z.string().default(""),
  published: z.boolean().default(false),
});

function calcReadTime(content: string): string {
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export async function createPost(formData: FormData): Promise<{ error: string } | void> {
  await requireAdmin();
  const raw = {
    title: formData.get("title"),
    slug: formData.get("slug"),
    excerpt: formData.get("excerpt"),
    content: formData.get("content"),
    readTime: formData.get("readTime") ?? "",
    language: formData.get("language"),
    tags: formData.get("tags") ?? "",
    published: formData.get("published") === "on",
  };
  if (process.env.NODE_ENV !== "production") {
    console.log("[createPost] raw:", JSON.stringify({ ...raw, content: raw.content ? `(${String(raw.content).length} chars)` : null }));
  }

  let validated: z.infer<typeof PostSchema>;
  try {
    validated = PostSchema.parse(raw);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return { error: err.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join(" | ") };
    }
    return { error: "Validation failed" };
  }

  const readTime = validated.readTime || calcReadTime(validated.content);
  const tags = JSON.stringify(
    validated.tags.split(",").map((t) => t.trim()).filter(Boolean)
  );

  try {
    await prisma.post.create({
      data: {
        title: validated.title,
        slug: validated.slug,
        excerpt: validated.excerpt,
        content: validated.content,
        readTime,
        language: validated.language,
        tags,
        published: validated.published,
        date: new Date(),
      },
    });
  } catch (err) {
    console.error("createPost DB error:", err);
    return { error: "Database error — check server logs" };
  }

  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

export async function updatePost(id: string, formData: FormData): Promise<{ error: string } | void> {
  await requireAdmin();
  const raw = {
    title: formData.get("title"),
    slug: formData.get("slug"),
    excerpt: formData.get("excerpt"),
    content: formData.get("content"),
    readTime: formData.get("readTime") ?? "",
    language: formData.get("language"),
    tags: formData.get("tags") ?? "",
    published: formData.get("published") === "on",
  };

  let validated: z.infer<typeof PostSchema>;
  try {
    validated = PostSchema.parse(raw);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return { error: err.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join(" | ") };
    }
    return { error: "Validation failed" };
  }

  const readTime = validated.readTime || calcReadTime(validated.content);
  const tags = JSON.stringify(
    validated.tags.split(",").map((t) => t.trim()).filter(Boolean)
  );

  try {
    await prisma.post.update({
      where: { id },
      data: {
        title: validated.title,
        slug: validated.slug,
        excerpt: validated.excerpt,
        content: validated.content,
        readTime,
        language: validated.language,
        tags,
        published: validated.published,
      },
    });
  } catch (err) {
    console.error("updatePost DB error:", err);
    return { error: "Database error — check server logs" };
  }

  revalidatePath("/blog");
  revalidatePath(`/blog/${validated.slug}`);
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

export async function deletePost(id: string) {
  await requireAdmin();
  await prisma.post.delete({ where: { id } });
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
}
