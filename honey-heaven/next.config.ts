import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Fix external images (picsum)
    remotePatterns: [{ protocol: "https", hostname: "picsum.photos" }],

    // Fix "quality 100 not configured" warning
    qualities: [75, 100],
  },
};

export default nextConfig;
