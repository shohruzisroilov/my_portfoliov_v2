import prisma from "@/lib/prisma";
import { parseJsonArray } from "@/lib/db-utils";

export async function getProjects() {
  try {
    const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });
    return projects.map((p) => ({ ...p, stack: parseJsonArray(p.stack) }));
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Failed to fetch projects:", error);
    }
    return [];
  }
}

export async function getFeaturedProjects() {
  try {
    const projects = await prisma.project.findMany({
      where: { featured: true },
      orderBy: { order: "asc" },
    });
    return projects.map((p) => ({ ...p, stack: parseJsonArray(p.stack) }));
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Failed to fetch featured projects:", error);
    }
    return [];
  }
}

export async function getProjectById(idOrSlug: string) {
  try {
    const project = await prisma.project.findFirst({
      where: { OR: [{ slug: idOrSlug }, { id: idOrSlug }] },
    });
    if (!project) return null;
    return { ...project, stack: parseJsonArray(project.stack) };
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Failed to fetch project:", error);
    }
    return null;
  }
}
