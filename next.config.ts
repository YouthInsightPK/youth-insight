import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  typescript: {
    // We type-check separately; keep builds resilient during content edits.
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
