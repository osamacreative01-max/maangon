import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Next 16 only allows quality 75 by default, which re-compresses the
    // already-compressed catalog WebPs a second time and made them look soft.
    // An omitted `quality` snaps to the closest allowed value (85).
    qualities: [85, 92],
    formats: ["image/avif", "image/webp"],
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
