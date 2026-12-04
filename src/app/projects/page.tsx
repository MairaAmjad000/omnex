import { cmsMetadata, renderCmsPage } from "@/lib/page-route";

export const generateMetadata = () => cmsMetadata("/projects");

export default function Page() {
  return renderCmsPage("/projects");
}
