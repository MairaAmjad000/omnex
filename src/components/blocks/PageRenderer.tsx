import type { CmsPage } from "@/types/pages";
import type { SiteSettings } from "@/types/site";
import { PageShell } from "@/components/layout/PageShell";
import { renderBlock } from "./BlockRenderer";

/**
 * Renders a CMS page document. Blocks up to (not including) the closing "contact" block
 * live inside <main>; the contact band and footer sit after it, as in the original layout.
 */
export function PageRenderer({ page, site }: { page: CmsPage; site: SiteSettings }) {
  const split = page.blocks.findIndex((b) => b.type === "contact");
  const mainBlocks = split === -1 ? page.blocks : page.blocks.slice(0, split);
  const tail = split === -1 ? [] : page.blocks.slice(split);
  const render = (blocks: typeof page.blocks, offset: number) =>
    blocks.map((b, i) => renderBlock(b, site, `${b.type}-${b.id ?? offset + i}`));
  return (
    <PageShell
      pageKey={page.key}
      site={site}
      main={render(mainBlocks, 0)}
      afterMain={tail.length ? render(tail, mainBlocks.length) : undefined}
    />
  );
}
