import Link from "next/link";
import type { EngageLanesBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";

export function EngageLanes({ block }: { block: EngageLanesBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="rq" data-r="">
          <span>{block.requirement.label}</span>
          <em>{block.requirement.text}</em>
        </div>
        <div className="lns">
          {block.lanes.map((l) => (
            <div className={`ln ${l.tone}`} data-r="" key={l.title}>
              <div className="lnh"><h3>{l.title}</h3><p>{l.text}</p></div>
              <ul>
                {l.links.map((a) => (
                  <li key={a.href + a.label}>
                    <Link href={a.href}><span className="lt"><b>{a.label}</b><em>{a.text}</em></span></Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
