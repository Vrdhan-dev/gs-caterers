import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "G.S Caterer & Planner",
    short_name: "G.S Caterers",
    description: "Catering and event planning in Ambala Cantt",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#5A1428",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
