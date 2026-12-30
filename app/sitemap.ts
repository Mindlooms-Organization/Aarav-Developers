import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://arav.group";
  return ["/", "/v1", "/v2", "/v3"].map((p) => ({ url: base + p }));
}
