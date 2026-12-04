import { cache } from "react";
import type { CmsPage } from "@/types/pages";
import type { SiteSettings } from "@/types/site";
import { cmsGet } from "./client";
import { CmsError } from "./errors";

export type PageSummary = Pick<CmsPage, "key" | "slug" | "path" | "seo">;

export const getSiteSettings = cache(() => cmsGet<SiteSettings>("/site-settings", ["site"]));

/** `path` is the public URL path, e.g. "/", "/about", "/services/floors". */
export const getPage = cache(async (path: string): Promise<CmsPage | null> => {
  const apiPath = `/pages/${path === "/" ? "home" : path.replace(/^\//, "")}`;
  try {
    return await cmsGet<CmsPage>(apiPath, ["pages", `page:${path}`]);
  } catch (e) {
    if (e instanceof CmsError && e.status === 404) return null;
    throw e;
  }
});

export const listPages = cache(() => cmsGet<PageSummary[]>("/pages", ["pages"]));
