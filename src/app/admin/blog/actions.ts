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
  content: z.string().min(1, "Content required"),
  date: z.coerce.date({ message: "Valid date required" }),
  published: z.boolean().default(false),
});

// The rich-text editor can emit &nbsp; between words, which removes normal
// line-break opportunities and makes the browser break words mid-way. Replace
// them with regular spaces so content wraps naturally.
function cleanContent(html: string): string {
  return html.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}

function parseForm(formData: FormData) {
  return {
    title: formData.get("title"),
    slug: formData.get("slug"),
    content: formData.get("content"),
    date: formData.get("date"),
    published: formData.get("published") === "on",
  };
}

export async function createPost(formData: FormData): Promise<{ error: string } | void> {
  await requireAdmin();
  let validated: z.infer<typeof PostSchema>;
  try {
    validated = PostSchema.parse(parseForm(formData));
  } catch (err) {
    if (err instanceof z.ZodError) {
      return { error: err.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join(" | ") };
    }
    return { error: "Validation failed" };
  }

  try {
    await prisma.post.create({
      data: {
        title: validated.title,
        slug: validated.slug,
        content: cleanContent(validated.content),
        published: validated.published,
        date: validated.date,
      },
    });
  } catch (err) {
    console.error("createPost DB error:", err);
    return { error: "Database error — check server logs" };
  }

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

export async function updatePost(id: string, formData: FormData): Promise<{ error: string } | void> {
  await requireAdmin();
  let validated: z.infer<typeof PostSchema>;
  try {
    validated = PostSchema.parse(parseForm(formData));
  } catch (err) {
    if (err instanceof z.ZodError) {
      return { error: err.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join(" | ") };
    }
    return { error: "Validation failed" };
  }

  try {
    await prisma.post.update({
      where: { id },
      data: {
        title: validated.title,
        slug: validated.slug,
        content: cleanContent(validated.content),
        published: validated.published,
        date: validated.date,
      },
    });
  } catch (err) {
    console.error("updatePost DB error:", err);
    return { error: "Database error — check server logs" };
  }

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${validated.slug}`);
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

export async function deletePost(id: string) {
  await requireAdmin();
  await prisma.post.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
}
