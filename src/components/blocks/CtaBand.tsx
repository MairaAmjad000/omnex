import type { CtaBandBlock } from "@/types/blocks";
import { CtaLink } from "@/components/ui/CtaLink";

export function CtaBand({ block }: { block: CtaBandBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap pcg">
        <div>
          <h2 className="title">{block.title}</h2>
          <p>{block.text}</p>
        </div>
        <div className="pcb">
          {block.actions.map((a) => (
            <CtaLink key={a.label} className={a.variant === "ghost" ? "btn ghost" : "btn"} href={a.href} prefill={a.prefill}>{a.label}</CtaLink>
          ))}
        </div>
      </div>
    </section>
  );
}
