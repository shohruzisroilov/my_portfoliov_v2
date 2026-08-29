"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BrandIcon, LOGO, SOCIALS } from "@/components/ui/brand-icons";
import { useMediaQuery } from "@/lib/hooks/use-media-query";

const ROLES = ["Frontend Developer", "Software Engineer", "Frontend Teacher"];

export function Hero() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  // The typewriter is driven by JS timers, so the CSS reduced-motion block in
  // globals.css can't stop it. Check the query here and hold on a single role.
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (prefersReducedMotion) {
      setText(ROLES[0]);
      return;
    }

    const current = ROLES[roleIndex];
    let delay = isDeleting ? 50 : 100;

    if (!isDeleting && text === current) {
      delay = 1800;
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
  }, [text, isDeleting, roleIndex, prefersReducedMotion]);

  return (
    <section className="relative flex-grow flex items-center py-20 md:py-28 overflow-hidden">
      {/* Background texture */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid" aria-hidden="true" />

      {/* Subtle gradient orb behind the photo */}
      <div
        className="pointer-events-none absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full opacity-[0.035] dark:opacity-[0.06] blur-3xl"
        style={{ background: "radial-gradient(circle, var(--foreground) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="container-portfolio w-full relative">
        {/* Photo, name and role — no entrance animation to avoid LCP delay */}
        <div className="max-w-3xl">
          {/* Identity row */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-14 mb-14">
            {/* Photo */}
            <div className="flex-shrink-0">
              <div className="relative w-[140px] h-[140px] md:w-[160px] md:h-[160px] rounded-2xl overflow-hidden ring-1 ring-border">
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
            <div className="text-center md:text-left flex-1">
              {/* Name */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] mb-3 text-foreground tracking-tight">
                Shohruz Isroilov
              </h1>

              {/* Typewriter role */}
              <p className="text-xl md:text-2xl font-semibold text-muted-foreground mb-1 h-8 md:h-9 tracking-tight">
                {text}
                {!prefersReducedMotion && (
                  <span className="inline-block w-0.5 h-[0.85em] bg-foreground/60 ml-0.5 align-middle animate-caret" />
                )}
              </p>

              {/* Social icons */}
              <div
                className="flex items-center justify-center md:justify-start gap-0.5 animate-fade-up"
                style={{ animationDelay: "80ms" }}
              >
                {SOCIALS.map((s) => (
                  <Link
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface-soft transition-all duration-200 active:scale-95"
                  >
                    <BrandIcon path={LOGO[s.key]} size={18} />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Description & CTA */}
          <div className="text-center md:text-left">
            <div
              className="mb-10 max-w-xl mx-auto md:mx-0 animate-fade-up"
              style={{ animationDelay: "160ms" }}
            >
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                I write about what I&apos;m learning throughout my life and my
                personal thoughts — programming, books, startups, and everything
                in between.
              </p>
            </div>

            {/* CTA Buttons */}
            <div
              className="flex flex-wrap items-center justify-center md:justify-start gap-3 animate-fade-up"
              style={{ animationDelay: "220ms" }}
            >
              <Link
                href="/blog"
                className="group inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-background rounded-xl text-sm font-semibold hover:opacity-85 transition-opacity active:scale-[0.98]"
              >
                Read the blog
                <ArrowRight
                  size={15}
                  strokeWidth={2.5}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
              <Link
                href="https://www.youtube.com/@shokhruzisroilov"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-border text-muted-foreground hover:text-foreground hover:bg-surface-soft transition-all active:scale-[0.98]"
              >
                <BrandIcon path={LOGO.youtube} size={16} />
                Subscribe
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
