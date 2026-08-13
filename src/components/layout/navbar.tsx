"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { BrandIcon, LOGO, SOCIALS } from "@/components/ui/brand-icons";

const navItems = [
  { path: "/blog", label: "Blog" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border">
        <nav className="container-portfolio flex items-center justify-between h-16">
          <Link
            href="/"
            className="font-geist text-xl tracking-tight hover:opacity-80 transition-opacity"
          >
            <span className="font-medium text-muted-foreground">Shohruz&apos;s</span>{" "}
            <span className="font-bold text-foreground">blog</span>
          </Link>

          <div className="flex items-center gap-4 md:gap-8">
            <ul className="hidden md:flex items-center gap-6">
              {navItems.map((item) => {
                const isActive =
                  pathname === item.path || pathname?.startsWith(`${item.path}/`);
                return (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      className={cn(
                        "text-sm font-medium transition-colors hover:text-accent",
                        isActive ? "text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {item.label}
                      {isActive && (
                        <motion.div
                          layoutId="nav-underline"
                          className="h-px bg-accent mt-0.5"
                          initial={false}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="inline-flex h-11 w-11 items-center justify-center cursor-pointer rounded-md hover:bg-surface-soft transition-all active:scale-95 border border-border"
                aria-label="Toggle theme"
              >
                {/* The icon depends on the resolved theme, so it can only be
                    rendered after mount. The button keeps its size either way
                    so the header doesn't shift when hydration lands. */}
                {mounted ? (
                  theme === "dark" ? <Sun size={18} /> : <Moon size={18} />
                ) : (
                  <span className="h-[18px] w-[18px]" aria-hidden="true" />
                )}
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex h-11 w-11 items-center justify-center cursor-pointer md:hidden rounded-md hover:bg-surface-soft transition-colors border border-border"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            onClick={() => setIsOpen(false)}
            className="md:hidden fixed inset-0 top-16 bg-background/95 backdrop-blur-xl z-[60] overflow-y-auto"
          >
            <div 
              onClick={(e) => e.stopPropagation()}
              className="container-portfolio py-12 flex flex-col items-center gap-8 text-center"
            >
              {navItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-3xl font-bold transition-all hover:text-accent active:scale-95",
                      pathname === item.path ? "text-accent" : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              
              <div className="mt-8 pt-8 border-t border-border w-full flex justify-center gap-2">
                {SOCIALS.map((s) => (
                  <Link
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    onClick={() => setIsOpen(false)}
                    className="inline-flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-accent transition-colors"
                  >
                    <BrandIcon path={LOGO[s.key]} size={22} />
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
