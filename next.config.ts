import type { NextConfig } from "next";
import { LEGACY_CATEGORY_REDIRECTS } from "./data/categories";
import { LEGACY_PRODUCT_REDIRECTS } from "./data/products";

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
  // Old category URLs (before the brief's 8 categories) and removed pages.
  async redirects() {
    return [
      ...Object.entries(LEGACY_CATEGORY_REDIRECTS).map(([from, to]) => ({
        source: `/category/${from}`,
        destination: `/category/${to}`,
        permanent: true,
      })),
      // Products split into one listing per colour / model.
      ...Object.entries(LEGACY_PRODUCT_REDIRECTS).map(([from, to]) => ({
        source: `/product/${from}`,
        destination: `/product/${to}`,
        permanent: true,
      })),
      { source: "/quote", destination: "/contact", permanent: false },
      { source: "/certifications", destination: "/about", permanent: false },
    ];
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
