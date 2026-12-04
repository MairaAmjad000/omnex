import type { LensesBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { CtaLink } from "@/components/ui/CtaLink";
import { RemoteImage } from "@/components/ui/RemoteImage";

export function Lenses({ block }: { block: LensesBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="lenses" style={{ marginTop: 0 }}>
          {block.items.map((it) => (
            <div className="lens" key={it.letter}>
              <div className="lens-img">
                <RemoteImage src={it.image.src} alt={it.image.alt} />
                <span className="lb">{it.letter}</span>
              </div>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          ))}
        </div>
        <div className="pcta">
          <CtaLink className="btn" href={block.cta.href} prefill={block.cta.prefill}>{block.cta.label}</CtaLink>
        </div>
      </div>
    </section>
  );
}
