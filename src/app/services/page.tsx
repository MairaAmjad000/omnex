import { cmsMetadata, renderCmsPage } from "@/lib/page-route";

export const generateMetadata = () => cmsMetadata("/services");

export default function Page() {
  return renderCmsPage("/services");
}
