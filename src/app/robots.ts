import type { MetadataRoute } from "next";

const baseUrl = process.env.SITE_URL ?? "https://pawsomepets.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The contact API isn't a page — keep crawlers out of it.
      disallow: "/api/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
