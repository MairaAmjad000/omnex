import type { CatalogItem } from "@/types/blocks";
import { CtaLink } from "@/components/ui/CtaLink";
import { Icon } from "@/components/ui/Icon";

const SVG_PROPS = {
  fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round",
} as const;

/** One catalogue item: icon + label, pushes category/item into the RFQ form. */
export function CatalogItemLink({ item, category }: { item: CatalogItem; category: string }) {
  return (
    <li>
      <CtaLink className="itm has-ic" href="#rfq" prefill={{ cat: category, item: item.label }}>
        <Icon className="ic" icon={item.icon} hidden {...SVG_PROPS} />
        <span>{item.label}</span>
      </CtaLink>
    </li>
  );
}
