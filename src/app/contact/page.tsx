import { cmsMetadata, renderCmsPage } from "@/lib/page-route";

export const generateMetadata = () => cmsMetadata("/contact");

export default function Page() {
  return renderCmsPage("/contact");
}
