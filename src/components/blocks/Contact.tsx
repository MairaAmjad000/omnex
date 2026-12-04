import type { ContactBlock } from "@/types/blocks";
import { CtaLink } from "@/components/ui/CtaLink";

export function Contact({ block }: { block: ContactBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap contact-grid">
        <div>
          <div className="tag" data-r="">{block.eyebrow}</div>
          <h2 className="title" data-r="">{block.title}</h2>
          <p className="contact-p" data-r="">{block.text}</p>
          <CtaLink className="btn" href={block.cta.href} data-r="">{block.cta.label}</CtaLink>
        </div>
        <div data-r="">
          <ul className="clist">
            {block.channels.map((c) => (
              <li key={c.label}>
                <b>{c.label}</b>
                <span className={c.placeholder ? "ph-text" : undefined}>{c.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="cmap" role="img" aria-label="Map placeholder"><span>{block.mapNote}</span></div>
      </div>
    </section>
  );
}
