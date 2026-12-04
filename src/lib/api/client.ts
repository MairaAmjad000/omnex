import { cmsConfig, useMockCms } from "./config";
import { CmsError } from "./errors";
import { mockCms } from "./mock-adapter";

/** Single transport for every CMS read. Server-side only. */
export async function cmsGet<T>(path: string, tags: string[] = []): Promise<T> {
  if (useMockCms) return (await mockCms(path)) as T;

  const res = await fetch(`${cmsConfig.baseUrl}${path}`, {
    headers: {
      Accept: "application/json",
      ...(cmsConfig.token ? { Authorization: `Bearer ${cmsConfig.token}` } : {}),
    },
    next: { revalidate: cmsConfig.revalidate, tags },
  });
  if (!res.ok) throw new CmsError(`CMS request failed (${res.status})`, res.status, path);
  return (await res.json()) as T;
}
