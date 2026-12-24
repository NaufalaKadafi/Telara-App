import type { MetadataRoute } from "next";
import { aset } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Telara",
    short_name: "Telara",
    start_url: aset("/"),
    display: "standalone",
    background_color: "#3B2314",
    theme_color: "#3B2314",
    icons: [
      { src: aset("/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: aset("/icon-512.png"), sizes: "512x512", type: "image/png" },
      { src: aset("/icon-maskable-512.png"), sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
