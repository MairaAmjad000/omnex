/** CMS connection settings (see .env.example). */
export const cmsConfig = {
  baseUrl: process.env.CMS_API_URL?.replace(/\/$/, "") ?? "",
  token: process.env.CMS_API_TOKEN ?? "",
  revalidate: Number(process.env.CMS_REVALIDATE_SECONDS ?? 60),
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

/** When no CMS URL is configured the bundled mock CMS (src/mocks/cms) answers instead. */
export const useMockCms = cmsConfig.baseUrl === "";
