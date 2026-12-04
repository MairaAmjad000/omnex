import type { MetadataRoute } from "next";
import { cmsConfig } from "@/lib/api/config";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${cmsConfig.siteUrl}/sitemap.xml` };
}
