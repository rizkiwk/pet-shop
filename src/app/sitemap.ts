import type { MetadataRoute } from "next";

/** Base site URL — set SITE_URL in your env once deployed. */
const baseUrl = process.env.SITE_URL ?? "https://pawsomepets.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/products", "/contact"];
  return routes.map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
}
