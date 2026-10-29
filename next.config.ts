import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.drmeet.ir", // دامنه پروداکشن بک‌اند
      },
      {
        protocol: "http",
        hostname: "devapi.drmeet.ir", // دامنه دولوپ بک‌اند
      },
    ],
  },
  experimental: {
    serverActions: {
      allowedOrigins: ["drmeet.ir", "www.drmeet.ir"],
    },
  },
};

export default nextConfig;
