import { cmsMetadata, renderCmsPage } from "@/lib/page-route";

export const generateMetadata = () => cmsMetadata("/sourcing");

export default function Page() {
  return renderCmsPage("/sourcing");
}
