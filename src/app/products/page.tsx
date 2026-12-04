import { cmsMetadata, renderCmsPage } from "@/lib/page-route";

export const generateMetadata = () => cmsMetadata("/products");

export default function Page() {
  return renderCmsPage("/products");
}
