"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Github, Linkedin, Youtube, Send } from "lucide-react";

export function Hero() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-portfolio">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          {/* Top Section: Photo & Identity */}
          <div className="flex flex-col md:flex-row items-center md:items-center gap-8 md:gap-12 mb-12">
            {/* Photo */}
            <div className="flex-shrink-0">
              <div className="relative w-[150px] h-[150px] rounded-full overflow-hidden border-2 border-border shadow-md">
                <Image
                  src="/images/shohruz.jpg"
                  alt="Shohruz Isroilov"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Identity Info */}
            <div className="text-center md:text-left">
              {/* Name & Surname */}
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-2 text-foreground">
                Shohruz Isroilov
              </h1>
              {/* Title / Role */}
              <p className="text-xl md:text-2xl font-medium text-accent mb-6">
                Frontend Developer
              </p>

              {/* Social Icons */}
              <div className="flex items-center justify-center md:justify-start gap-6">
                <Link
                  href="https://github.com/shohruzisroilov"
                  target="_blank"
                  className="text-foreground/60 hover:text-accent transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={24} strokeWidth={1.5} />
                </Link>
                <Link
                  href="https://www.linkedin.com/in/shohruzisroilov/"
                  target="_blank"
                  className="text-foreground/60 hover:text-accent transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} strokeWidth={1.5} />
                </Link>
                <Link
                  href="https://www.youtube.com/@shokhruzisroilov"
                  target="_blank"
                  className="text-foreground/60 hover:text-accent transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube size={24} strokeWidth={1.5} />
                </Link>
                <Link
                  href="https://t.me/ShohruzIsroilov"
                  target="_blank"
                  className="text-foreground/60 hover:text-accent transition-colors"
                  aria-label="Telegram"
                >
                  <Send size={24} strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Section: Description & Buttons */}
          <div className="text-center md:text-left">
            {/* Description */}
            <p className="text-lg md:text-xl text-foreground/60 mb-10 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              Based in Tashkent, I build scalable and user-friendly web
              applications with React.js and Next.js — focusing on performance,
              clean UI, and real-world usability, while exploring AI-powered
              features along the way.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <Link
                href="/portfolio"
                className="px-6 py-3 bg-accent text-accent-foreground rounded-full font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                View Work <ArrowRight size={18} />
              </Link>
              <Link
                href="/blog"
                className="px-6 py-3 border border-border rounded-full font-medium hover:bg-surface-soft transition-colors"
              >
                Read Blog
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
