import Link from "next/link";
import { BrandIcon, LOGO, SOCIALS } from "@/components/ui/brand-icons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-soft/40">
      <div className="container-portfolio py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          {/* Brand */}
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-geist text-lg tracking-tight"
            >
              <span className="font-medium text-muted-foreground">Shohruz&apos;s</span>{" "}
              <span className="font-bold text-foreground">blog</span>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Notes on programming, books, startups, and the lessons I learn
              along the way.
            </p>
          </div>

          {/* Nav + Social */}
          <div className="flex flex-col sm:flex-row gap-10 sm:gap-16">
            <nav className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Explore
              </span>
              <Link href="/" className="text-sm text-muted-foreground hover:text-accent transition-colors w-fit">
                Home
              </Link>
              <Link href="/blog" className="text-sm text-muted-foreground hover:text-accent transition-colors w-fit">
                Blog
              </Link>
            </nav>

            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Elsewhere
              </span>
              <div className="flex items-center gap-2">
                {SOCIALS.map((s) => (
                  <Link
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-accent hover:border-accent/40 transition-colors"
                  >
                    <BrandIcon path={LOGO[s.key]} size={18} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
