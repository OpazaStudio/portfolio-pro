import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/webp"], minimumCacheTTL: 2678400 },
};

export default nextConfig;
