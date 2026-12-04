import Link from "next/link";
import type { ChipsBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";

export function Chips({ block }: { block: ChipsBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="chips" data-r="">
          {block.chips.map((c) => <Link key={c.label} href={c.href}>{c.label}</Link>)}
        </div>
      </div>
    </section>
  );
}
