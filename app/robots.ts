import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/*?utm_",
        "/*?ref=",
        "/*?fbclid=",
        "/*?gclid=",
        "/dashboard/",
        "/api/",
      ],
    },
    sitemap: "https://drmeet.ir/sitemap.xml",
    host: "https://drmeet.ir",
  };
}
