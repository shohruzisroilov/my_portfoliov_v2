"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Github, ExternalLink, Lock, ArrowRight } from "lucide-react";
import { ParsedProject } from "@/types";

export function FeaturedProjects({ projects }: { projects: ParsedProject[] }) {
  const featured = projects;

  return (
    <section className="py-24 bg-surface-soft">
      <div className="container-portfolio">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">Featured Work</h2>
            <p className="text-foreground/60 max-w-md">
              A selection of projects I&apos;ve built recently, ranging from
              dashboards to full platforms.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="text-accent font-medium hover:underline hidden md:block"
          >
            View All Projects
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link href={`/portfolio/${project.slug || project.id}`} className="block">
                <div className="relative aspect-video rounded-xl overflow-hidden border border-border mb-6 bg-surface-muted">
                  {project.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-foreground/20 font-geist font-bold text-xl uppercase tracking-widest">
                      {project.title}
                    </div>
                  )}
                </div>

                <div className="text-xs font-bold text-accent uppercase tracking-widest mb-2">
                  {project.year}
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-foreground/60 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
              </Link>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.stack.map((tech: string) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-surface-muted text-[10px] font-bold uppercase tracking-wider rounded border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-4">
                <Link
                  href={`/portfolio/${project.slug || project.id}`}
                  className="inline-flex items-center gap-1.5 text-accent font-semibold text-sm hover:gap-2.5 transition-all"
                >
                  View Details
                  <ArrowRight size={15} />
                </Link>
                <div className="flex items-center gap-4">
                  {project.github ? (
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/40 hover:text-foreground transition-colors"
                      title="View Code"
                    >
                      <Github size={20} />
                    </Link>
                  ) : (
                    <div
                      className="text-foreground/20 cursor-not-allowed"
                      title="Private Repository"
                    >
                      <Lock size={18} />
                    </div>
                  )}
                  {project.live ? (
                    <Link
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/40 hover:text-foreground transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink size={20} />
                    </Link>
                  ) : (
                    <div
                      className="text-foreground/20 cursor-not-allowed"
                      title="Private Live Link"
                    >
                      <ExternalLink size={20} className="opacity-50" />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link
            href="/portfolio"
            className="text-accent font-medium hover:underline"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
