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
    <div className="py-24 container-portfolio space-y-24">
      {/* Hero */}
      <div className="flex flex-col gap-6 max-w-2xl">
        <Skeleton className="h-12 w-12 rounded-full" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/6" />
        </div>
        <div className="flex gap-3 pt-2">
          <Skeleton className="h-10 w-28 rounded-xl" />
          <Skeleton className="h-10 w-28 rounded-xl" />
        </div>
      </div>

      {/* Featured projects */}
      <div className="space-y-8">
        <Skeleton className="h-6 w-40" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="rounded-2xl border border-border p-6 space-y-4">
              <Skeleton className="h-48 w-full rounded-xl" />
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
              <div className="flex gap-2">
                <Skeleton className="h-6 w-16 rounded-full" />
                <Skeleton className="h-6 w-16 rounded-full" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BlogSkeleton() {
  return (
    <div className="py-24 container-portfolio">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-16">
        <div className="space-y-16">
          <div className="space-y-4">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-5 w-2/3" />
          </div>
          <div className="space-y-12">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="space-y-4">
                <div className="flex gap-3">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <div className="flex gap-2">
                  <Skeleton className="h-4 w-12" />
                  <Skeleton className="h-4 w-12" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <Skeleton className="h-48 rounded-3xl" />
          <Skeleton className="h-32 rounded-3xl" />
        </div>
      </div>
    </div>
  );
}

function PortfolioSkeleton() {
  return (
    <div className="py-24 container-portfolio space-y-12">
      <div className="space-y-4">
        <Skeleton className="h-10 w-36" />
        <Skeleton className="h-5 w-1/2" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="rounded-2xl border border-border overflow-hidden">
            <Skeleton className="h-48 w-full rounded-none" />
            <div className="p-5 space-y-3">
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
              <div className="flex gap-2 pt-1">
                <Skeleton className="h-6 w-14 rounded-full" />
                <Skeleton className="h-6 w-14 rounded-full" />
              </div>
            </div>
          </div>
        ))}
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
  variant?: "default" | "blog" | "portfolio" | "home";
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  if (variant === "blog") return <BlogSkeleton />;
  if (variant === "portfolio") return <PortfolioSkeleton />;
  if (variant === "home") return <HomeSkeleton />;

  return <DefaultSkeleton label={label} />;
}
