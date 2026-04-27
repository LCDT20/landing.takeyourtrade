import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://landing.takeyourtrade.com/sitemap.xml",
    host: "https://landing.takeyourtrade.com",
  };
}
