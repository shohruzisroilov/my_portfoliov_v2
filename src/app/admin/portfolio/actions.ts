"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProject(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const category = formData.get("category") as string;
  const year = formData.get("year") as string;
  const thumbnail = formData.get("thumbnail") as string;
  const github = formData.get("github") as string;
  const live = formData.get("live") as string;
  const featured = formData.get("featured") === "on";
  const stackString = formData.get("stack") as string;
  
  const stack = JSON.stringify(stackString.split(",").map(s => s.trim()).filter(Boolean));

  await prisma.project.create({
    data: {
      title,
      description,
      category,
      year,
      thumbnail,
      github: github || null,
      live: live || null,
      featured,
      stack: stack as any,
    },
  });

  revalidatePath("/portfolio");
  revalidatePath("/");
  revalidatePath("/admin/portfolio");
  redirect("/admin/portfolio");
}

export async function updateProject(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const category = formData.get("category") as string;
  const year = formData.get("year") as string;
  const thumbnail = formData.get("thumbnail") as string;
  const github = formData.get("github") as string;
  const live = formData.get("live") as string;
  const featured = formData.get("featured") === "on";
  const stackString = formData.get("stack") as string;
  
  const stack = JSON.stringify(stackString.split(",").map(s => s.trim()).filter(Boolean));

  await prisma.project.update({
    where: { id },
    data: {
      title,
      description,
      category,
      year,
      thumbnail,
      github: github || null,
      live: live || null,
      featured,
      stack: stack as any,
    },
  });

  revalidatePath("/portfolio");
  revalidatePath("/");
  revalidatePath("/admin/portfolio");
  redirect("/admin/portfolio");
}

export async function deleteProject(id: string) {
  await prisma.project.delete({
    where: { id },
  });

  revalidatePath("/portfolio");
  revalidatePath("/");
  revalidatePath("/admin/portfolio");
}
