import Link from "next/link";
import type { ServiceShowcaseBlock } from "@/types/blocks";
import { Icon } from "@/components/ui/Icon";
import { TICK_ICON } from "@/components/ui/icons";
import { CtaLink } from "@/components/ui/CtaLink";
import { RemoteImage } from "@/components/ui/RemoteImage";


export function ServiceShowcase({ block }: { block: ServiceShowcaseBlock }) {
  const { introLink } = block;
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <div className="head">
          <div>
            <div className="tag" data-r="">{block.heading.eyebrow}</div>
            <h2 className="title" data-r="">{block.heading.title.flatMap((l, i) => (i ? [<br key={`b${i}`} />, l] : [l]))}</h2>
          </div>
          <p className="intro" data-r="">
            {block.heading.intro} <Link className="inl" href={introLink.href}>{introLink.label}</Link>{introLink.after}
          </p>
        </div>
        <nav className="shn" aria-label="Services" data-r="">
          {block.services.map((s) => (
            <a className="shc" href={`#${s.id}`} key={s.id}><Icon markup={s.icon} hidden />{s.navLabel}</a>
          ))}
        </nav>
        <div className="shl">
          {block.services.map((s) => (
            <article className={s.reverse ? "shr rev" : "shr"} id={s.id} data-r="" key={s.id}>
              <div className="shi"><RemoteImage src={s.image.src} alt={s.image.alt} /></div>
              <div className="shb">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.bullets.map((b) => (
                    <li key={b}><Icon markup={TICK_ICON} hidden /><span>{b}</span></li>
                  ))}
                </ul>
                <div className="sha">
                  <CtaLink className="btn" href={s.enquire.href} prefill={s.enquire.prefill}>{s.enquire.label}</CtaLink>
                  <Link className="btn ghost" href={s.view.href}>{s.view.label}</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
