"use client";

import { projects } from "@/lib/data";
import { motion } from "framer-motion";
import Link from "next/link";
import { Github, ExternalLink, Lock } from "lucide-react";

export function FeaturedProjects() {
  const featured = [...projects]
    .filter((p) => p.featured)
    .sort((a, b) => {
      const yearA = parseInt(a.year.split(" ").pop() || "0");
      const yearB = parseInt(b.year.split(" ").pop() || "0");
      if (yearB !== yearA) return yearB - yearA;
      return b.id - a.id;
    })
    .slice(0, 3);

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
              <div className="relative aspect-video rounded-xl overflow-hidden border border-border mb-6 bg-surface-muted">
                {/* Placeholder for project image */}
                <div className="absolute inset-0 flex items-center justify-center text-foreground/20 font-geist font-bold text-xl uppercase tracking-widest">
                  {project.title}
                </div>
                {/* Real Image once available
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                */}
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

              <div className="flex flex-wrap gap-2 mb-6">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-surface-muted text-[10px] font-bold uppercase tracking-wider rounded border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4">
                {project.github ? (
                  <Link
                    href={project.github}
                    target="_blank"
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
