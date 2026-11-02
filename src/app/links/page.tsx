import type { Metadata } from "next";
import { LinksView } from "./links-view";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://www.shohruzisroilov.uz";

export const metadata: Metadata = {
  title: "Havolalar",
  description:
    "Shohruz Isroilovning barcha rasmiy ijtimoiy tarmoq va veb-sayt havolalari: Instagram, Telegram, YouTube, LinkedIn, GitHub va shaxsiy blog.",
  alternates: {
    canonical: `${BASE_URL}/links`,
  },
  openGraph: {
    title: "Shohruz Isroilov · Barcha havolalar",
    description:
      "Shohruz Isroilovning rasmiy ijtimoiy tarmoqlari: Instagram, Telegram, YouTube, LinkedIn, GitHub va shaxsiy portfolio.",
    url: `${BASE_URL}/links`,
    siteName: "Shohruz Isroilov",
    locale: "uz_UZ",
    type: "profile",
  },
  twitter: {
    card: "summary",
    title: "Shohruz Isroilov · Barcha havolalar",
    description: "Shohruz Isroilovning rasmiy havolalari va sahifalari.",
  },
};

export default function LinksPage() {
  return <LinksView />;
}

