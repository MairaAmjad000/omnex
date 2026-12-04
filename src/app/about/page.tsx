import { cmsMetadata, renderCmsPage } from "@/lib/page-route";

export const generateMetadata = () => cmsMetadata("/about");

export default function Page() {
  return renderCmsPage("/about");
}
