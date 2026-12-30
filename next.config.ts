import type { NextConfig } from "next";

/** Set by the GitHub Pages workflow: empty on a custom domain, "/Food-recos" without one. */
const basePath = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  // Every page is static, so the build is a folder of files (out/) that any host can serve.
  output: "export",
  basePath,
  trailingSlash: true,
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
