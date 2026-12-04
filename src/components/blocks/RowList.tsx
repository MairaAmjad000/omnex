import type { RowListBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { CtaLink } from "@/components/ui/CtaLink";

export function RowList({ block }: { block: RowListBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="indl">
          {block.rows.map((r) =>
            r.href ? (
              <CtaLink key={r.label + r.value} className="row" href={r.href} data-r="">
                <i>{r.label}</i>
                <b>{r.value}</b>
              </CtaLink>
            ) : (
              <div key={r.label + r.value} className={r.full ? "row full" : "row"} data-r="">
                <i>{r.label}</i>
                <b>
                  {r.value}
                  {r.placeholder && (<>{" "}<span className="ph-text">{r.placeholder}</span></>)}
                </b>
                <span />
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
