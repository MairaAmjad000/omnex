import { cmsMetadata, renderCmsPage } from "@/lib/page-route";

export const generateMetadata = () => cmsMetadata("/");

export default function Page() {
  return renderCmsPage("/");
}
