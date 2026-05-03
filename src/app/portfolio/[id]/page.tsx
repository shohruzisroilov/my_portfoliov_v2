import { getProjectById } from "@/lib/actions/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink, Lock } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://shohruz.dev";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const project = await getProjectById(params.id);
  if (!project) return { title: "Project Not Found" };

  const url = `${BASE_URL}/portfolio/${project.id}`;
  const description = project.description;
  const images = project.thumbnail
    ? [{ url: project.thumbnail, width: 1200, height: 630, alt: project.title }]
    : [];

  return {
    title: `${project.title} — ${project.category}`,
    description,
    keywords: project.stack,
    alternates: { canonical: url },
    openGraph: {
      title: `${project.title} — ${project.category}`,
      description,
      url,
      siteName: "Shohruz Dev",
      type: "website",
      images,
    },
    twitter: {
      card: project.thumbnail ? "summary_large_image" : "summary",
      title: project.title,
      description,
      ...(project.thumbnail ? { images: [project.thumbnail] } : {}),
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = await getProjectById(params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="py-24 animate-in fade-in duration-700">
      <div className="container-portfolio">
        {/* Back button */}
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm text-foreground/40 hover:text-accent transition-colors mb-12 group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Portfolio
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <header className="mb-12">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-accent mb-4">
                <span>{project.category}</span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span className="text-foreground/40">{project.year}</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                {project.title}
              </h1>
              <p className="text-xl text-foreground/60 leading-relaxed">
                {project.description}
              </p>
            </header>

            {/* Featured Image Placeholder */}
            <div className="aspect-[16/9] rounded-3xl overflow-hidden border border-border bg-surface-soft mb-16 relative">
              <div className="absolute inset-0 flex items-center justify-center text-foreground/10 font-geist font-black text-6xl uppercase select-none text-center px-8">
                {project.title}
              </div>
              {project.thumbnail && (
                <Image src={project.thumbnail} alt={project.title} fill className="object-cover" />
              )}
            </div>

            {/* Detailed Description */}
            <div className="prose prose-neutral dark:prose-invert max-w-none">
              <h2 className="text-2xl font-bold mb-6">About the Project</h2>
              <div className="space-y-6 text-foreground/60 leading-relaxed text-lg">
                <p>
                  This project was designed to address key challenges in {project.category.toLowerCase()} management. 
                  By leveraging modern technologies like {project.stack[0]} and {project.stack[1] || 'others'}, 
                  we were able to create a seamless user experience that is both performant and scalable.
                </p>
                <p>
                  The development process involved careful planning of the architecture and 
                  user interface to ensure that every interaction feels intuitive. 
                  Key features include real-time data synchronization, responsive design across all devices, 
                  and a robust backend system.
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-12">
            {/* Tech Stack */}
            <div className="p-8 rounded-3xl border border-border bg-surface-soft/50">
              <h3 className="text-sm font-bold uppercase tracking-widest text-foreground/40 mb-6">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-background border border-border rounded-xl text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="p-8 rounded-3xl border border-border bg-surface-soft/50">
              <h3 className="text-sm font-bold uppercase tracking-widest text-foreground/40 mb-6">
                Project Links
              </h3>
              <div className="space-y-4">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full py-4 bg-foreground text-background rounded-full font-bold hover:opacity-90 transition-opacity text-center"
                  >
                    <Github size={20} /> View Source Code
                  </a>
                ) : (
                  <div className="flex items-center justify-center gap-3 w-full py-4 border border-border text-foreground/20 rounded-full font-bold cursor-not-allowed">
                    <Lock size={18} /> Private Repository
                  </div>
                )}
                
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full py-4 border border-foreground text-foreground rounded-full font-bold hover:bg-foreground hover:text-background transition-all text-center"
                  >
                    <ExternalLink size={20} /> Live Demo
                  </a>
                ) : (
                  <div className="flex items-center justify-center gap-3 w-full py-4 border border-border text-foreground/20 rounded-full font-bold cursor-not-allowed">
                    <ExternalLink size={20} className="opacity-50" /> Live Demo (Private)
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
