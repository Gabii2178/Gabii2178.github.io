import type { NextConfig } from "next";

// Static export for GitHub Pages (user site: https://gabii2178.github.io)
// See node_modules/next/dist/docs/01-app/02-guides/static-exports.md
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // Image Optimization requires a server; disable it for static export.
    unoptimized: true,
  },
};

export default nextConfig;
