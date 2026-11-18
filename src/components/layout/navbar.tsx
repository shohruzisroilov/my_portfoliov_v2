"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { BrandIcon, LOGO, SOCIALS } from "@/components/ui/brand-icons";
import { useLanguage } from "@/components/layout/language-provider";
import { LanguageSwitcher } from "@/components/layout/language-switcher";

export function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { path: "/blog", label: t.nav.blog },
    { path: "/links", label: t.nav.links },
  ];

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "bg-background/85 backdrop-blur-xl border-b border-border shadow-sm shadow-black/[0.04]"
            : "bg-background/60 backdrop-blur-md border-b border-transparent"
        )}
      >
        <nav className="container-portfolio flex items-center justify-between h-[60px]">
          {/* Brand */}
          <Link
            href="/"
            className="group font-geist text-[17px] tracking-tight hover:opacity-90 transition-opacity"
          >
            <span className="font-medium text-muted-foreground group-hover:text-muted-foreground transition-colors">
              {t.nav.brandName}
            </span>{" "}
            <span className="font-bold text-foreground">{t.nav.brandSub}</span>
          </Link>

          {/* Desktop nav */}
          <div className="flex items-center gap-2 md:gap-4">
            <ul className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive =
                  pathname === item.path || pathname?.startsWith(`${item.path}/`);
                return (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      className={cn(
                        "relative px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-200",
                        isActive
                          ? "text-foreground bg-surface-soft"
                          : "text-muted-foreground hover:text-foreground hover:bg-surface-soft/60"
                      )}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-lg bg-surface-soft -z-10"
                          initial={false}
                          transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1.5">
              {/* Language switcher */}
              <LanguageSwitcher variant="desktop" />

              {/* Theme toggle */}
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="inline-flex h-9 w-9 items-center justify-center cursor-pointer rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface-soft transition-all duration-200 active:scale-95"
                aria-label={t.nav.toggleTheme}
              >
                {mounted ? (
                  theme === "dark" ? (
                    <Sun size={16} strokeWidth={2} />
                  ) : (
                    <Moon size={16} strokeWidth={2} />
                  )
                ) : (
                  <span className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              {/* Mobile hamburger */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex h-9 w-9 items-center justify-center cursor-pointer md:hidden rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface-soft transition-all duration-200"
                aria-label={isOpen ? t.nav.menuClose : t.nav.menuOpen}
                aria-expanded={isOpen}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <X size={16} strokeWidth={2} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <Menu size={16} strokeWidth={2} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="md:hidden fixed inset-0 top-[60px] bg-background/98 backdrop-blur-2xl z-[60] overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2, delay: 0.05 }}
              onClick={(e) => e.stopPropagation()}
              className="container-portfolio py-10 flex flex-col items-center gap-6 text-center"
            >
              {navItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + index * 0.06 }}
                >
                  <Link
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-4xl font-bold tracking-tight transition-colors",
                      pathname === item.path
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile Language Switcher */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-2"
              >
                <LanguageSwitcher variant="mobile" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="mt-4 pt-6 border-t border-border w-full flex justify-center gap-1"
              >
                {SOCIALS.map((s) => (
                  <Link
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    onClick={() => setIsOpen(false)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-muted-foreground hover:text-foreground hover:bg-surface-soft transition-all duration-200"
                  >
                    <BrandIcon path={LOGO[s.key]} size={20} />
                  </Link>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
