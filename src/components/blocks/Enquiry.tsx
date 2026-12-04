import Link from "next/link";
import type { EnquiryBlock } from "@/types/blocks";
import type { SiteSettings } from "@/types/site";
import { Lines } from "@/components/ui/Lines";
import { RemoteImage } from "@/components/ui/RemoteImage";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export function Enquiry({ block, site }: { block: EnquiryBlock; site: SiteSettings }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap rfq-grid">
        <div className="rfq-copy">
          <div className="tag" data-r="">{block.eyebrow}</div>
          <h2 className="title" data-r=""><Lines lines={block.title} /></h2>
          <p data-r="">{block.text}</p>
          <ol className="nx" data-r="">
            {block.steps.map((s) => (
              <li key={s.title}><div><b>{s.title}</b><span>{s.text}</span></div></li>
            ))}
          </ol>
          {block.image && (
            <div className="rfq-ph" data-r="">
              <RemoteImage src={block.image.src} alt={block.image.alt} />
              {block.image.caption && <span>{block.image.caption}</span>}
            </div>
          )}
          {block.note && (
            <p className="cn-note" data-r="">
              {block.note.text} <Link href={block.note.link.href}>{block.note.link.label}</Link>
            </p>
          )}
        </div>
        <EnquiryForm config={block.form} options={site.rfqOptions} />
      </div>
    </section>
  );
}
