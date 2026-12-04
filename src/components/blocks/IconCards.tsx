import type { IconCardsBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { Icon } from "@/components/ui/Icon";

export function IconCards({ block }: { block: IconCardsBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className={block.gridClassName}>
          {block.items.map((it) => (
            <div className="sc-i" data-r="" key={it.title}>
              <span className="ic"><Icon markup={it.icon} /></span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
