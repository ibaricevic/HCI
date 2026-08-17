import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // All photography is served from public/images now — no remote hosts.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90, 100],
  },
};

export default nextConfig;
