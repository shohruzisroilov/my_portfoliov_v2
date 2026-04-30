import { getProjects } from "@/lib/actions/projects";
import PortfolioClient from "./portfolio-client";

export const metadata = {
  title: "Portfolio",
  description: "Explore my latest projects and case studies.",
};

export default async function PortfolioPage() {
  const projects = await getProjects();

  return <PortfolioClient initialProjects={projects} />;
}
