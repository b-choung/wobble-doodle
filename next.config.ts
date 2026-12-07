import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Articles are read with fs at render time; ship the Markdown files with the server output.
  outputFileTracingIncludes: {
    "/*": ["./content/**/*.md"],
  },
  partialPrefetching: true,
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
