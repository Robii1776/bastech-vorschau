import type { NextConfig } from "next";

// Für die GitHub-Pages-Vorschau wird die Seite unter /bastech-vorschau/
// ausgeliefert; auf der echten Domain bleibt der Base-Path leer.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
  images: {
    // Statischer Export: Varianten werden beim Build vorberechnet (scripts/images.mjs)
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [384, 640, 828, 1100],
    imageSizes: [96, 160, 256],
  },
};

export default nextConfig;
