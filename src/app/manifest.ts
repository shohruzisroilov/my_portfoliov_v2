import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shohruz Isroilov — Frontend Developer & Blog",
    short_name: "Shohruz",
    description:
      "Shohruz Isroilov — Founder at AsosSoft.uz & Frontend Developer.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#000000",
  };
}
