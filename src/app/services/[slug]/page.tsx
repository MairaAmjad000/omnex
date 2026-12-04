import { cmsMetadata, renderCmsPage } from "@/lib/page-route";
import { listPages } from "@/lib/api/endpoints";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const pages = await listPages();
  return pages.filter((p) => p.path.startsWith("/services/")).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  return cmsMetadata(`/services/${slug}`);
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  return renderCmsPage(`/services/${slug}`);
}
