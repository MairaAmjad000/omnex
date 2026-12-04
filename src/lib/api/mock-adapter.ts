import { CmsError } from "./errors";
import { mockPages, mockSite } from "@/mocks/cms/registry";

/** Resolves a CMS API path against the bundled mock documents. */
export async function mockCms(path: string): Promise<unknown> {
  if (path === "/site-settings") return mockSite;
  if (path === "/pages") {
    return Object.values(mockPages).map(({ key, slug, path: p, seo }) => ({ key, slug, path: p, seo }));
  }
  const m = path.match(/^\/pages\/(.*)$/);
  if (m) {
    const pagePath = m[1] === "home" ? "/" : `/${m[1]}`;
    const page = mockPages[pagePath];
    if (page) return page;
  }
  throw new CmsError(`Not found: ${path}`, 404, path);
}
