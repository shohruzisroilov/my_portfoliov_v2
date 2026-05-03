import { getProjects } from "@/lib/actions/projects";
import PortfolioClient from "./portfolio-client";

export const metadata = {
  title: "Portfolio",
  description: "Browse my full-stack web development projects built with Next.js, TypeScript, React, and more.",
  keywords: ["portfolio", "projects", "full-stack", "Next.js", "TypeScript", "React", "web apps"],
  alternates: { canonical: "https://shohruz.dev/portfolio" },
  openGraph: {
    title: "Portfolio | Shohruz Dev",
    description: "Full-stack web development projects built with Next.js, TypeScript, React, and more.",
    url: "https://shohruz.dev/portfolio",
    type: "website",
  },
};

export default async function PortfolioPage() {
  const projects = await getProjects();

  return <PortfolioClient initialProjects={projects} />;
}
