import type { MetadataRoute } from "next";
import { cmsConfig } from "@/lib/api/config";
import { listPages } from "@/lib/api/endpoints";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await listPages();
  return pages.map((p) => ({ url: `${cmsConfig.siteUrl}${p.path}`, changeFrequency: "monthly" as const }));
}
