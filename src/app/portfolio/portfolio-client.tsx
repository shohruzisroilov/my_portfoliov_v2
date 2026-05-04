"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Github, ExternalLink, Lock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ParsedProject } from "@/types";

export default function PortfolioClient({ initialProjects }: { initialProjects: ParsedProject[] }) {
  const projects = initialProjects;
  const categories = ["All", ...Array.from(new Set(projects.map(p => p.category)))];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projects.filter((project) => 
    activeCategory === "All" || project.category === activeCategory
  );

  return (
    <div className="py-24">
      <div className="container-portfolio">
        <div className="mb-16">
          <h1 className="text-4xl font-bold mb-6">Portfolio</h1>
          <p className="text-lg text-foreground/60 max-w-2xl leading-relaxed">
            A collection of my work across various domains. I focus on creating clean, intuitive, and high-performance applications.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-all border",
                activeCategory === category
                  ? "bg-foreground text-background border-foreground"
                  : "bg-surface-soft text-foreground/60 border-border hover:border-foreground/20 hover:text-foreground"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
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
                      <div className="text-foreground/20 cursor-not-allowed" title="Private Repository">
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
                      <div className="text-foreground/20 cursor-not-allowed" title="Private Live Link">
                        <ExternalLink size={20} className="opacity-50" />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
