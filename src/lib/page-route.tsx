import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageRenderer } from "@/components/blocks/PageRenderer";
import { getPage, getSiteSettings } from "@/lib/api/endpoints";

/** Shared server logic for every CMS-backed route. */
export async function renderCmsPage(path: string) {
  const [page, site] = await Promise.all([getPage(path), getSiteSettings()]);
  if (!page) notFound();
  return <PageRenderer page={page} site={site} />;
}

export async function cmsMetadata(path: string): Promise<Metadata> {
  const page = await getPage(path);
  if (!page) return {};
  return {
    title: page.seo.title,
    description: page.seo.description,
    alternates: { canonical: path },
  };
}
