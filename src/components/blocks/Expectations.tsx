import type { ExpectationsBlock } from "@/types/blocks";
import { Lines } from "@/components/ui/Lines";
import { CtaLink } from "@/components/ui/CtaLink";

export function Expectations({ block }: { block: ExpectationsBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap exg">
        <div className="exl">
          <div className="tag" data-r="">{block.eyebrow}</div>
          <h2 className="title" data-r=""><Lines lines={block.title} /></h2>
          <p data-r="">{block.text}</p>
          <CtaLink className="btn" href={block.cta.href} prefill={block.cta.prefill} data-r="">{block.cta.label}</CtaLink>
        </div>
        <ol className="nx exn">
          {block.items.map((it) => (
            <li data-r="" key={it.title}><div><b>{it.title}</b><span>{it.text}</span></div></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
