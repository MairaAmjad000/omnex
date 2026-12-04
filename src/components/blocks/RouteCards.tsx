import type { RouteCardsBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { CtaLink } from "@/components/ui/CtaLink";

export function RouteCards({ block }: { block: RouteCardsBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="co-grid">
          {block.cards.map((c) => (
            <CtaLink className="co-card" href={c.href} prefill={c.prefill} data-r="" key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <span className="go">{c.cta}</span>
            </CtaLink>
          ))}
        </div>
      </div>
    </section>
  );
}
