import type { CatalogItem } from "@/types/blocks";
import { CtaLink } from "@/components/ui/CtaLink";

const SVG_PROPS = {
  viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6,
  strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
} as const;

/** One catalogue item: icon + label, pushes category/item into the RFQ form. */
export function CatalogItemLink({ item, category }: { item: CatalogItem; category: string }) {
  return (
    <li>
      <CtaLink className="itm has-ic" href="#rfq" prefill={{ cat: category, item: item.label }}>
        <svg className="ic" {...SVG_PROPS} dangerouslySetInnerHTML={{ __html: item.icon }} />
        <span>{item.label}</span>
      </CtaLink>
    </li>
  );
}
