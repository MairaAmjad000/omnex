import type { AboutProfileBlock } from "@/types/blocks";

export function AboutProfile({ block }: { block: AboutProfileBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <dl className="ab-dl">
          {block.items.map((it) => (
            <div key={it.term}><dt>{it.term}</dt><dd>{it.detail}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
