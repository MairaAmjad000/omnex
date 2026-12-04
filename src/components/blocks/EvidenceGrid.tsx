import type { EvidenceGridBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { CtaLink } from "@/components/ui/CtaLink";

export function EvidenceGrid({ block }: { block: EvidenceGridBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="proj-grid p4">
          {block.cards.map((c) => (
            <div className="proj-card" data-r="" key={c.title}>
              <h3>{c.title}</h3>
              <span>{c.status}</span>
            </div>
          ))}
        </div>
        {block.cta && (
          <div className="pcta">
            <CtaLink className="btn" href={block.cta.href} prefill={block.cta.prefill}>{block.cta.label}</CtaLink>
          </div>
        )}
      </div>
    </section>
  );
}
