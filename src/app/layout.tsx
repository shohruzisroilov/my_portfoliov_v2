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

export const metadata: Metadata = {
  title: {
    default: "Shohruz Dev | Developer Portfolio",
    template: "%s | Shohruz Dev",
  },
  description: "Personal developer platform focusing on minimalist design and clean code.",
  openGraph: {
    title: "Shohruz Dev",
    description: "Personal developer platform focusing on minimalist design and clean code.",
    url: "https://shohruz.dev",
    siteName: "Shohruz Dev",
    locale: "en_US",
    type: "website",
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
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ConditionalLayout>{children}</ConditionalLayout>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
