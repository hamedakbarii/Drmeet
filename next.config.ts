import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "devapi.drmeet.ir",
      },
    ],
  },
};

export default nextConfig;
