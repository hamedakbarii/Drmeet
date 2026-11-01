import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // رفع Trailing Slash — نسخه رسمی بدون اسلش
  trailingSlash: false,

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

  async redirects() {
    return [
      // WWW → non-WWW
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.drmeet.ir" }],
        destination: "https://drmeet.ir/:path*",
        permanent: true,
      },
      // index.html → /
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      // index.php → /
      {
        source: "/index.php",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
