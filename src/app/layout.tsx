import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { cn } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/react";
import { PageTracker } from "@/components/analytics/page-tracker";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist",
});

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://shohruz.dev";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Shohruz Dev | Full-Stack Developer",
    template: "%s | Shohruz Dev",
  },
  description:
    "Shohruz — Full-Stack Developer specializing in Next.js, TypeScript, and modern web applications. Explore my projects, blog, and more.",
  keywords: ["Shohruz", "Full-Stack Developer", "Next.js", "TypeScript", "React", "Web Development", "Portfolio"],
  authors: [{ name: "Shohruz", url: BASE_URL }],
  creator: "Shohruz",
  openGraph: {
    title: "Shohruz Dev | Full-Stack Developer",
    description:
      "Full-Stack Developer specializing in Next.js, TypeScript, and modern web applications.",
    url: BASE_URL,
    siteName: "Shohruz Dev",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shohruz Dev | Full-Stack Developer",
    description: "Full-Stack Developer specializing in Next.js, TypeScript, and modern web applications.",
    creator: "@shohruzdev",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
};

import { ConditionalLayout } from "@/components/layout/conditional-layout";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          inter.variable,
          geist.variable,
          "min-h-screen font-sans"
        )}
      >
        <PageTracker />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ConditionalLayout>{children}</ConditionalLayout>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
