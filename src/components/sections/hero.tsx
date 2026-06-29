"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Github, Linkedin, Youtube, Send } from "lucide-react";

const ROLES = ["Frontend Developer", "Software Engineer", "Frontend Teacher"];

export function Hero() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let delay = isDeleting ? 50 : 100;

    if (!isDeleting && text === current) {
      delay = 1800; // pause when fully typed
    } else if (isDeleting && text === "") {
      delay = 400;
    }

    const timeout = setTimeout(() => {
      if (!isDeleting && text === current) {
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      } else {
        setText(
          isDeleting
            ? current.slice(0, text.length - 1)
            : current.slice(0, text.length + 1)
        );
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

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
              <p className="text-xl md:text-2xl font-medium text-accent mb-6 h-8 md:h-9">
                {text}
                <span className="inline-block w-0.5 h-[1em] bg-accent ml-0.5 align-middle animate-pulse" />
              </p>

              {/* Social Icons */}
              <div className="flex items-center justify-center md:justify-start gap-6">
                <Link
                  href="https://t.me/ShohruzIsroilov"
                  target="_blank"
                  className="text-foreground/60 hover:text-accent transition-colors"
                  aria-label="Telegram"
                >
                  <Send size={24} strokeWidth={1.5} />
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
                  href="https://www.linkedin.com/in/shohruzisroilov/"
                  target="_blank"
                  className="text-foreground/60 hover:text-accent transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} strokeWidth={1.5} />
                </Link>
                <Link
                  href="https://github.com/shohruzisroilov"
                  target="_blank"
                  className="text-foreground/60 hover:text-accent transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={24} strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Section: Description & Buttons */}
          <div className="text-center md:text-left">
            {/* Description */}
            <div className="mb-10 max-w-2xl mx-auto md:mx-0 space-y-6">
              <p className="text-lg md:text-xl text-foreground/60 leading-relaxed">
                I build web products, explore AI, and write about programming,
                books, startups, and the lessons I learn along the way.
              </p>

            </div>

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
