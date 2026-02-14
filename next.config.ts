import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: "*.fbsbx.com" },
      { hostname: "*.scdn.co" },
      { hostname: "*.spotifycdn.com" },
    ],
  },
};

export default nextConfig;
