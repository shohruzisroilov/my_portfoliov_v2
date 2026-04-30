"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const readTime = formData.get("readTime") as string;
  const language = formData.get("language") as string;
  const tagsString = formData.get("tags") as string;
  
  const tags = JSON.stringify(tagsString.split(",").map(tag => tag.trim()).filter(Boolean));

  await prisma.post.create({
    data: {
      title,
      slug,
      excerpt,
      content,
      readTime,
      language,
      tags: tags as any,
      date: new Date(),
    },
  });

  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

export async function updatePost(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const readTime = formData.get("readTime") as string;
  const language = formData.get("language") as string;
  const tagsString = formData.get("tags") as string;
  
  const tags = JSON.stringify(tagsString.split(",").map(tag => tag.trim()).filter(Boolean));

  await prisma.post.update({
    where: { id },
    data: {
      title,
      slug,
      excerpt,
      content,
      readTime,
      language,
      tags: tags as any,
    },
  });

  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

export async function deletePost(id: string) {
  await prisma.post.delete({
    where: { id },
  });

  revalidatePath("/blog");
  revalidatePath("/admin/blog");
}
