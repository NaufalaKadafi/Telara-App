import type { NextConfig } from "next";

// Situs statis penuh supaya bisa dihosting di GitHub Pages.
// NEXT_PUBLIC_BASE_PATH diisi otomatis oleh workflow deploy (mis. "/Telara-App").
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
