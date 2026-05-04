"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth-guard";

const YEAR_RE = /^\d{4}$/;

const ProjectSchema = z
  .object({
    title: z.string().min(1, "Title required").max(200),
    slug: z
      .string()
      .min(1, "Slug required")
      .max(200)
      .regex(/^[a-z0-9-]+$/, "Slug: lowercase letters, digits and hyphens only"),
    description: z.string().min(1, "Description required").max(2000),
    category: z.string().min(1, "Category required").max(100),
    startYear: z.string().regex(YEAR_RE, "Start year must be 4 digits"),
    endYear: z.string().regex(YEAR_RE, "End year must be 4 digits"),
    thumbnail: z.string().min(1, "Thumbnail required").max(500),
    github: z.string().url("Must be a valid URL").or(z.literal("")).optional(),
    live: z.string().url("Must be a valid URL").or(z.literal("")).optional(),
    featured: z.boolean().default(false),
    stack: z.string().min(1, "Stack required"),
  })
  .refine((d) => Number(d.endYear) >= Number(d.startYear), {
    message: "End year must not be before start year",
    path: ["endYear"],
  });

function buildYearDisplay(startYear: string, endYear: string) {
  return startYear === endYear ? startYear : `${startYear} — ${endYear}`;
}

export async function createProject(formData: FormData): Promise<{ error: string } | void> {
  await requireAdmin();
  const raw = {
    title: formData.get("title"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    category: formData.get("category"),
    startYear: formData.get("startYear"),
    endYear: formData.get("endYear"),
    thumbnail: formData.get("thumbnail"),
    github: formData.get("github") ?? "",
    live: formData.get("live") ?? "",
    featured: formData.get("featured") === "on",
    stack: formData.get("stack"),
  };

  let validated: z.infer<typeof ProjectSchema>;
  try {
    validated = ProjectSchema.parse(raw);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return { error: err.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join(" | ") };
    }
    return { error: "Validation failed" };
  }

  const stack = JSON.stringify(
    validated.stack.split(",").map((s) => s.trim()).filter(Boolean)
  );

  try {
    await prisma.project.create({
      data: {
        title: validated.title,
        slug: validated.slug,
        description: validated.description,
        category: validated.category,
        year: buildYearDisplay(validated.startYear, validated.endYear),
        startYear: validated.startYear,
        endYear: validated.endYear,
        thumbnail: validated.thumbnail,
        github: validated.github || null,
        live: validated.live || null,
        featured: validated.featured,
        stack,
      },
    });
  } catch (err) {
    console.error("createProject DB error:", err);
    return { error: err instanceof Error ? err.message : "Database error" };
  }

  revalidatePath("/portfolio");
  revalidatePath("/");
  revalidatePath("/admin/portfolio");
  redirect("/admin/portfolio");
}

export async function updateProject(id: string, formData: FormData): Promise<{ error: string } | void> {
  await requireAdmin();
  const raw = {
    title: formData.get("title"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    category: formData.get("category"),
    startYear: formData.get("startYear"),
    endYear: formData.get("endYear"),
    thumbnail: formData.get("thumbnail"),
    github: formData.get("github") ?? "",
    live: formData.get("live") ?? "",
    featured: formData.get("featured") === "on",
    stack: formData.get("stack"),
  };

  let validated: z.infer<typeof ProjectSchema>;
  try {
    validated = ProjectSchema.parse(raw);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return { error: err.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join(" | ") };
    }
    return { error: "Validation failed" };
  }

  const stack = JSON.stringify(
    validated.stack.split(",").map((s) => s.trim()).filter(Boolean)
  );

  try {
    await prisma.project.update({
      where: { id },
      data: {
        title: validated.title,
        slug: validated.slug,
        description: validated.description,
        category: validated.category,
        year: buildYearDisplay(validated.startYear, validated.endYear),
        startYear: validated.startYear,
        endYear: validated.endYear,
        thumbnail: validated.thumbnail,
        github: validated.github || null,
        live: validated.live || null,
        featured: validated.featured,
        stack,
      },
    });
  } catch (err) {
    console.error("updateProject DB error:", err);
    return { error: err instanceof Error ? err.message : "Database error" };
  }

  revalidatePath("/portfolio");
  revalidatePath("/");
  revalidatePath("/admin/portfolio");
  redirect("/admin/portfolio");
}

export async function deleteProject(id: string) {
  await requireAdmin();
  await prisma.project.delete({ where: { id } });
  revalidatePath("/portfolio");
  revalidatePath("/");
  revalidatePath("/admin/portfolio");
}
