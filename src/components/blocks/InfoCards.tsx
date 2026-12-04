import type { InfoCardsBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";

export function InfoCards({ block }: { block: InfoCardsBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="co-grid">
          {block.cards.map((c) => (
            <div className="co-card" data-r="" key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
