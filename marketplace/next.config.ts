import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_BASE_PATH: process.env.GITHUB_PAGES === "true" ? "/shopland-sherkat" : "",
  },
  output: "export",
  basePath: process.env.GITHUB_PAGES === "true" ? "/shopland-sherkat" : undefined,
  trailingSlash: true,
  images: { unoptimized: true, loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
  /* config options here */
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
