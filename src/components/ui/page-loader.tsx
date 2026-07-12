"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-foreground/[0.06]",
        className
      )}
    />
  );
}

function HomeSkeleton() {
  return (
    <div className="container-portfolio">
      {/* Hero */}
      <div className="py-16 md:py-20">
        <div className="max-w-3xl">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 mb-12">
            <Skeleton className="h-[150px] w-[150px] rounded-full shrink-0" />
            <div className="flex-1 w-full space-y-4">
              <Skeleton className="h-10 w-3/4 mx-auto md:mx-0" />
              <Skeleton className="h-7 w-1/2 mx-auto md:mx-0" />
              <div className="flex gap-4 justify-center md:justify-start pt-1">
                {[...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="h-6 w-6 rounded-md" />
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-3 max-w-2xl">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-4/5" />
          </div>
          <div className="flex gap-3 pt-8">
            <Skeleton className="h-12 w-36 rounded-full" />
            <Skeleton className="h-12 w-32 rounded-full" />
          </div>
        </div>
      </div>

      {/* Latest blog */}
      <div className="border-t border-border py-16 md:py-20 space-y-8">
        <Skeleton className="h-8 w-40" />
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-2.5 border-t border-border pt-5">
              <Skeleton className="h-3.5 w-28" />
              <Skeleton className="h-6 w-2/3" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BlogSkeleton() {
  return (
    <div>
      {/* Page header */}
      <div className="bg-surface-soft/40">
        <div className="container-portfolio py-7 flex justify-center">
          <Skeleton className="h-7 w-24" />
        </div>
      </div>

      <div className="container-portfolio py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10 lg:gap-16 items-start">
          <div className="space-y-8">
            {/* Year pill */}
            <Skeleton className="h-8 w-16 rounded-full" />
            {/* Month */}
            <Skeleton className="h-7 w-32" />
            {/* Rows */}
            <div className="space-y-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-2.5 border-t border-border pt-5 first:border-t-0 first:pt-0">
                  <Skeleton className="h-3.5 w-28" />
                  <Skeleton className="h-6 w-3/4" />
                </div>
              ))}
            </div>
          </div>
          {/* Sidebar */}
          <Skeleton className="h-36 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

function DefaultSkeleton({ label }: { label: string }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-8">
      {/* Animated logo mark */}
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-foreground/[0.06] animate-pulse flex items-center justify-center">
          <span className="text-foreground/20 font-black text-xl select-none">SD</span>
        </div>
        <div className="absolute -inset-1 rounded-2xl border border-foreground/10 animate-ping opacity-30" />
      </div>

      {/* Progress bar */}
      <div className="w-48 h-0.5 bg-foreground/[0.06] rounded-full overflow-hidden">
        <div className="h-full bg-accent/40 rounded-full animate-[loading_1.5s_ease-in-out_infinite]" />
      </div>

      <p className="text-xs text-foreground/30 font-medium tracking-widest uppercase">
        {label}
      </p>
    </div>
  );
}

export function PageLoader({ label = "Loading", variant = "default" }: {
  label?: string;
  variant?: "default" | "blog" | "home";
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  if (variant === "blog") return <BlogSkeleton />;
  if (variant === "home") return <HomeSkeleton />;

  return <DefaultSkeleton label={label} />;
}
