import Link from "next/link";
import type { PairsBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";

export function Pairs({ block }: { block: PairsBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="ppl">
          {block.pairs.map((p) => (
            <Link className="pp" href={p.href} data-r="" key={p.left + p.right}>
              <span>{p.left}</span>
              <i aria-hidden="true">↔</i>
              <span>{p.right}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
