import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ["", 1], ["/services", 0.9], ["/portfolio", 0.9], ["/pricing", 0.8], ["/about", 0.7], ["/contact", 0.8],
    ["/privacy-policy", 0.3], ["/terms-of-service", 0.3], ["/refund-policy", 0.3], ["/cookie-policy", 0.3],
  ] as const;
  return routes.map(([path, priority]) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
