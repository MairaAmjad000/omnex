import Link from "next/link";
import type { ContactDirectoryBlock } from "@/types/blocks";
import { Lines } from "@/components/ui/Lines";
import { Icon } from "@/components/ui/Icon";

export function ContactDirectory({ block }: { block: ContactDirectoryBlock }) {
  const { rfqCard } = block;
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap cd">
        <div className="cd-l">
          <div className="tag" data-r="">{block.eyebrow}</div>
          <h2 className="title" data-r=""><Lines lines={block.title} /></h2>
          <p className="intro" data-r="">{block.text}</p>
          <div className="cd-rfq" data-r="">
            <span className="k">{rfqCard.kicker}</span>
            <h3>{rfqCard.title}</h3>
            <p>{rfqCard.text}</p>
            <Link className="btn" href={rfqCard.cta.href}>{rfqCard.cta.label}</Link>
          </div>
        </div>
        <div className="cd-panel">
          {block.channels.map((c) => (
            <div className="cd-r" data-r="" key={c.label}>
              <span className="ic"><Icon markup={c.icon} /></span>
              <div className="tx"><span className="k">{c.label}</span><span className="v">{c.value}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
