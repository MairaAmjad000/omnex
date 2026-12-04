import { cmsMetadata, renderCmsPage } from "@/lib/page-route";

export const generateMetadata = () => cmsMetadata("/rfq");

export default function Page() {
  return renderCmsPage("/rfq");
}
