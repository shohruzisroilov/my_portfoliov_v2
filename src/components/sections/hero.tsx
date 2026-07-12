"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BrandIcon, LOGO, SOCIALS } from "@/components/ui/brand-icons";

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
    <section className="relative flex-grow flex items-center py-16 md:py-20 overflow-hidden">
      {/* Subtle background texture */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid" aria-hidden="true" />

      <div className="container-portfolio w-full relative">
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
              <div className="relative w-[150px] h-[150px] rounded-full overflow-hidden ring-1 ring-border shadow-lg shadow-black/5">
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
              <div className="flex items-center justify-center md:justify-start gap-5">
                {SOCIALS.map((s) => (
                  <Link
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="text-foreground/50 hover:text-accent hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <BrandIcon path={LOGO[s.key]} size={22} />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Section: Description & Buttons */}
          <div className="text-center md:text-left">
            {/* Description */}
            <div className="mb-10 max-w-2xl mx-auto md:mx-0 space-y-6">
              <p className="text-lg md:text-xl text-foreground/60 leading-relaxed">
                I write about what I&apos;m learning throughout my life and my
                personal thoughts.
              </p>

            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <Link
                href="/blog"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-full font-medium hover:opacity-90 transition-opacity"
              >
                Read the blog
                <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="https://www.youtube.com/@shokhruzisroilov"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium border border-border text-foreground hover:bg-surface-soft transition-colors"
              >
                <BrandIcon path={LOGO.youtube} size={18} />
                Subscribe
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
