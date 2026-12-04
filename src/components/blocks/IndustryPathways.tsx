import Link from "next/link";
import type { IndustryPathwaysBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { RemoteImage } from "@/components/ui/RemoteImage";

export function IndustryPathways({ block }: { block: IndustryPathwaysBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="iag">
          {block.sectors.map((s) => (
            <article className="ix" data-r="" key={s.title}>
              <RemoteImage src={s.image.src} alt={s.image.alt} />
              <div className="ixc">
                <h3>{s.title}</h3>
                <div className="ixg">
                  <span className="k">Products</span>
                  <div className="ixp">
                    {s.products.map((p) => <Link key={p.href + p.label} href={p.href}>{p.label}</Link>)}
                  </div>
                </div>
                <div className="ixg">
                  <span className="k">Services</span>
                  <ul className="ixs">
                    {s.services.map((p) => (
                      <li key={p.href + p.label}><Link href={p.href}><span>{p.label}</span></Link></li>
                    ))}
                  </ul>
                </div>
                <Link className="ixe" href={s.cta.href}>{s.cta.label}</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
