"use client";

import Link from "next/link";
import { BrandIcon, LOGO, SOCIALS } from "@/components/ui/brand-icons";
import { useLanguage } from "@/components/layout/language-provider";

export function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border">
      <div className="container-portfolio py-10 md:py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          {/* Brand */}
          <div className="max-w-xs">
            <Link
              href="/"
              className="font-geist text-[17px] tracking-tight hover:opacity-80 transition-opacity"
            >
              <span className="font-medium text-muted-foreground">{t.nav.brandName}</span>{" "}
              <span className="font-bold text-foreground">{t.nav.brandSub}</span>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {t.footer.bio}
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-1 mt-5 -ml-1.5">
              {SOCIALS.map((s) => (
                <Link
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface-soft transition-all duration-200"
                >
                  <BrandIcon path={LOGO[s.key]} size={16} />
                </Link>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div className="flex flex-col sm:flex-row gap-10 sm:gap-16">
            <nav className="flex flex-col gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-1">
                {t.footer.explore}
              </span>
              <Link
                href="/"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
              >
                {t.footer.home}
              </Link>
              <Link
                href="/blog"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
              >
                {t.footer.blog}
              </Link>
              <Link
                href="/links"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
              >
                {t.footer.links}
              </Link>
            </nav>

            <nav className="flex flex-col gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-1">
                {t.footer.contact}
              </span>
              <a
                href="https://t.me/shohruzisroilov"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
              >
                Telegram
              </a>
              <a
                href="https://www.instagram.com/shokhruzisroilov/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
              >
                Instagram
              </a>
              <a
                href="https://www.youtube.com/@shokhruzisroilov"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
              >
                YouTube
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border flex items-center justify-center text-xs text-muted-foreground/60">
          <span>© {year} Shohruz Isroilov. {t.footer.rightsReserved}</span>
        </div>
      </div>
    </footer>
  );
}
