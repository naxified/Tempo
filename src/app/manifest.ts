import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tempo Cold Brew",
    short_name: "Tempo",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0e0e0e",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
