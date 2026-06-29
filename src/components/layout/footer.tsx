import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-soft py-12">
      <div className="container-portfolio">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm text-foreground/60">
            © 2026 shohruzisroilov.uz
          </div>

          <div className="flex items-center gap-6 text-sm font-medium">
            <Link
              href="https://github.com/shohruzisroilov"
              target="_blank"
              className="hover:text-accent transition-colors"
            >
              GitHub
            </Link>
            <Link
              href="https://www.linkedin.com/in/shohruzisroilov/"
              target="_blank"
              className="hover:text-accent transition-colors"
            >
              LinkedIn
            </Link>
            <Link
              href="https://www.youtube.com/@shokhruzisroilov"
              target="_blank"
              className="hover:text-accent transition-colors"
            >
              YouTube
            </Link>
            <Link
              href="https://t.me/ShohruzIsroilov"
              target="_blank"
              className="hover:text-accent transition-colors"
            >
              Telegram
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
