import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { cn } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/react";
import { SOCIALS } from "@/components/ui/brand-icons";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist",
});

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://www.shohruzisroilov.uz";

const SITE_NAME = "Shohruz Isroilov";
const DESCRIPTION =
  "Shohruz Isroilov — Frontend Developer. I write about programming, JavaScript, React, Next.js, books, startups, and the lessons I learn along the way.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Shohruz Isroilov — Frontend Developer & Blog",
    template: "%s · Shohruz Isroilov",
  },
  description: DESCRIPTION,
  keywords: [
    "Shohruz Isroilov",
    "Frontend Developer",
    "blog",
    "programming",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "web development",
    "dasturlash",
    "frontend",
  ],
  authors: [{ name: "Shohruz Isroilov", url: BASE_URL }],
  creator: "Shohruz Isroilov",
  publisher: "Shohruz Isroilov",
  applicationName: SITE_NAME,
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    title: "Shohruz Isroilov — Frontend Developer & Blog",
    description: DESCRIPTION,
    url: BASE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shohruz Isroilov — Frontend Developer & Blog",
    description: DESCRIPTION,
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
    canonical: "/",
  },
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

// Site-wide structured data (Person + WebSite) for rich results
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#person`,
      name: "Shohruz Isroilov",
      url: BASE_URL,
      jobTitle: "Frontend Developer",
      image: `${BASE_URL}/images/shohruz.jpg`,
      sameAs: SOCIALS.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      name: SITE_NAME,
      url: BASE_URL,
      description: DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${BASE_URL}/#person` },
    },
  ],
};

import { ConditionalLayout } from "@/components/layout/conditional-layout";
import { LanguageProvider } from "@/components/layout/language-provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body
        className={cn(
          inter.variable,
          geist.variable,
          "min-h-screen font-sans"
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider>
            <ConditionalLayout>{children}</ConditionalLayout>
            <Analytics />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
