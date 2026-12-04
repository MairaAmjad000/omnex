import { cmsMetadata, renderCmsPage } from "@/lib/page-route";

export const generateMetadata = () => cmsMetadata("/industries");

export default function Page() {
  return renderCmsPage("/industries");
}
