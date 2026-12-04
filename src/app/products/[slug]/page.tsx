import { cmsMetadata, renderCmsPage } from "@/lib/page-route";
import { listPages } from "@/lib/api/endpoints";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const pages = await listPages();
  return pages.filter((p) => p.path.startsWith("/products/")).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  return cmsMetadata(`/products/${slug}`);
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  return renderCmsPage(`/products/${slug}`);
}
