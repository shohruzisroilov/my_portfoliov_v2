export const dynamic = "force-dynamic";

import prisma from "@/lib/prisma";
import { deleteProject } from "./actions";
import { PortfolioTable } from "./portfolio-table";

export default async function AdminPortfolioList() {
  const projects = await prisma.project.findMany({
    orderBy: { order: "asc" },
  });

  return <PortfolioTable projects={projects} deleteAction={deleteProject} />;
}
