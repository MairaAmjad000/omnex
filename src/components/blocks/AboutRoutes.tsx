import Link from "next/link";
import type { AboutRoutesBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { RemoteImage } from "@/components/ui/RemoteImage";

export function AboutRoutes({ block }: { block: AboutRoutesBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="ab-rgrid">
          {block.routes.map((r) => (
            <article className="ab-route" data-r="" key={r.title}>
              <figure className="ab-rimg"><RemoteImage src={r.image.src} alt={r.image.alt} /></figure>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <ul>{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              <Link className="go" href={r.link.href}>{r.link.label}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
