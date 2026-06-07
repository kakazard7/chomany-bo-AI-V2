import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Chomany-Bot AI",
    short_name: "Chomany-Bot",
    description: "Bilingual AI assistant — English & Kurdish (Sorani)",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#4f46e5",
    categories: ["productivity", "utilities"],
    icons: [
      {
        src: "/logo.png",
        sizes: "600x600",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/logo.png",
        sizes: "600x600",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
