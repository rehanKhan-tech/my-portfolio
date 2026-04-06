import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Point to the client directory as the source
  experimental: {
    // Enable app directory (this is now standard in Next.js 13+)
  },
};

export default nextConfig;
