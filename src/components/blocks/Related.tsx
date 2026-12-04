import Link from "next/link";
import type { RelatedBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { RemoteImage } from "@/components/ui/RemoteImage";

export function Related({ block }: { block: RelatedBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="relg">
          {block.boxes.map((b) => (
            <div className="relbox" data-r="" key={b.title}>
              {block.linkStyle === "list" && b.image ? (
                <>
                  <figure className="rimg">
                    <RemoteImage src={b.image.src} alt={b.image.alt} />
                    <figcaption>
                      <div className="tag">{b.tag}</div>
                      <h3>{b.title}</h3>
                    </figcaption>
                  </figure>
                  <div className="relist">
                    {b.links.map((l) => (
                      <Link key={l.label} href={l.href}><em>{l.label}</em></Link>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <div className="tag">{b.tag}</div>
                  <h3>{b.title}</h3>
                  {b.links.map((l) => (
                    <Link key={l.label} href={l.href}>{block.linkStyle === "span" ? <span>{l.label}</span> : l.label}</Link>
                  ))}
                </>
              )}
            </div>
          ))}
        </div>
        {block.note && <p className="catnote" data-r="">{block.note}</p>}
      </div>
    </section>
  );
}
