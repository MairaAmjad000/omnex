import { NextResponse } from "next/server";
import { mockCms } from "@/lib/api/mock-adapter";
import { CmsError } from "@/lib/api/errors";

/**
 * Reference implementation of the CMS read API (served from src/mocks/cms).
 * Point CMS_API_URL at the real admin-panel backend to replace it.
 *   GET /api/cms/site-settings
 *   GET /api/cms/pages
 *   GET /api/cms/pages/<path>   e.g. pages/home, pages/services/floors
 */
export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  try {
    return NextResponse.json(await mockCms(`/${path.join("/")}`));
  } catch (e) {
    if (e instanceof CmsError) return NextResponse.json({ error: e.message }, { status: e.status });
    throw e;
  }
}
