import type { AboutStandardsBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";

function Panel({ tone, data }: { tone: "yes" | "no"; data: { title: string; items: string[] } }) {
  return (
    <div className={`ab-panel ${tone}`} data-r="">
      <h3>{data.title}</h3>
      <ul>{data.items.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

export function AboutStandards({ block }: { block: AboutStandardsBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="ab-two">
          <Panel tone="yes" data={block.yes} />
          <Panel tone="no" data={block.no} />
        </div>
      </div>
    </section>
  );
}
