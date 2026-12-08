import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build plain HTML into out/ so GitHub Pages can serve it.
  output: "export",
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
