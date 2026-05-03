"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const ProjectSchema = z.object({
  title: z.string().min(1, "Title required").max(200),
  description: z.string().min(1, "Description required").max(2000),
  category: z.string().min(1, "Category required").max(100),
  year: z
    .string()
    .regex(/^\d{4}$/, "Year must be a 4-digit number"),
  thumbnail: z.string().min(1, "Thumbnail required").max(500),
  github: z.string().url("Must be a valid URL").or(z.literal("")).optional(),
  live: z.string().url("Must be a valid URL").or(z.literal("")).optional(),
  featured: z.boolean().default(false),
  stack: z.string().min(1, "Stack required"),
});

export async function createProject(formData: FormData) {
  const raw = {
    title: formData.get("title"),
    description: formData.get("description"),
    category: formData.get("category"),
    year: formData.get("year"),
    thumbnail: formData.get("thumbnail"),
    github: formData.get("github") ?? "",
    live: formData.get("live") ?? "",
    featured: formData.get("featured") === "on",
    stack: formData.get("stack"),
  };

  const validated = ProjectSchema.parse(raw);
  const stack = JSON.stringify(
    validated.stack.split(",").map((s) => s.trim()).filter(Boolean)
  );

  await prisma.project.create({
    data: {
      title: validated.title,
      description: validated.description,
      category: validated.category,
      year: validated.year,
      thumbnail: validated.thumbnail,
      github: validated.github || null,
      live: validated.live || null,
      featured: validated.featured,
      stack,
    },
  });

  revalidatePath("/portfolio");
  revalidatePath("/");
  revalidatePath("/admin/portfolio");
  redirect("/admin/portfolio");
}

export async function updateProject(id: string, formData: FormData) {
  const raw = {
    title: formData.get("title"),
    description: formData.get("description"),
    category: formData.get("category"),
    year: formData.get("year"),
    thumbnail: formData.get("thumbnail"),
    github: formData.get("github") ?? "",
    live: formData.get("live") ?? "",
    featured: formData.get("featured") === "on",
    stack: formData.get("stack"),
  };

  const validated = ProjectSchema.parse(raw);
  const stack = JSON.stringify(
    validated.stack.split(",").map((s) => s.trim()).filter(Boolean)
  );

  await prisma.project.update({
    where: { id },
    data: {
      title: validated.title,
      description: validated.description,
      category: validated.category,
      year: validated.year,
      thumbnail: validated.thumbnail,
      github: validated.github || null,
      live: validated.live || null,
      featured: validated.featured,
      stack,
    },
  });

  revalidatePath("/portfolio");
  revalidatePath("/");
  revalidatePath("/admin/portfolio");
  redirect("/admin/portfolio");
}

export async function deleteProject(id: string) {
  await prisma.project.delete({ where: { id } });
  revalidatePath("/portfolio");
  revalidatePath("/");
  revalidatePath("/admin/portfolio");
}
