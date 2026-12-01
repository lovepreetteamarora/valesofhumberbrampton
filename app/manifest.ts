import type { MetadataRoute } from "next";
import { PROJECT } from "@/lib/project";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: PROJECT.longName,
    short_name: PROJECT.name,
    description: PROJECT.summary,
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAF5",
    theme_color: "#2E5A36",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
