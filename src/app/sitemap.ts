import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nrxdistrict.com";
  const routes = [
    "",
    "/experiences",
    "/the-setup",
    "/streamer-district",
    "/lifestyle",
    "/partners",
    "/story",
    "/access",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : route === "/access" ? 0.95 : 0.85,
  }));
}
