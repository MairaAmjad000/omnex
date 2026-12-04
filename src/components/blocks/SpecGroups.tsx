import type { SpecGroupsBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { CtaLink } from "@/components/ui/CtaLink";

export function SpecGroups({ block }: { block: SpecGroupsBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="spc" data-r="">
          {block.groups.map((g) => (
            <div className="spg" key={g.title}>
              <h4>{g.title}</h4>
              <ul>
                {g.items.map((it) => (
                  <li key={it.label}><b>{it.label}</b><span>{it.example}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pcta">
          <CtaLink className="btn" href={block.cta.href} prefill={block.cta.prefill}>{block.cta.label}</CtaLink>
        </div>
      </div>
    </section>
  );
}
