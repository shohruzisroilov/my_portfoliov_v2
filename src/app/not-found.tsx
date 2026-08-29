import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-24">
      <div className="text-center max-w-sm">
        {/* Large 404 */}
        <p className="text-[120px] md:text-[160px] font-black leading-none tracking-tighter text-foreground/[0.06] select-none mb-2">
          404
        </p>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">
          Page not found
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-xs mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-background rounded-xl text-sm font-semibold hover:opacity-85 transition-opacity active:scale-[0.98]"
        >
          <ArrowLeft size={15} strokeWidth={2.5} />
          Back to home
        </Link>
      </div>
    </div>
  );
}
