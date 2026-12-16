import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Articles are read with fs at render time; ship the Markdown files with the server output.
  outputFileTracingIncludes: {
    "/*": ["./content/**/*.md"],
  },
  partialPrefetching: true,
  images: {
    // Post images are GitHub attachments (see GITHUB_ASSETS in src/lib/content.ts).
    remotePatterns: [new URL("https://github.com/user-attachments/assets/**")],
  },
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
