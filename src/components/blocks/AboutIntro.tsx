import type { AboutIntroBlock } from "@/types/blocks";
import { RemoteImage } from "@/components/ui/RemoteImage";

const SLOTS = ["a", "b", "c", "d", "e"];

export function AboutIntro({ block }: { block: AboutIntroBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap ab-intro-grid">
        <div>
          <div className="tag" data-r="">{block.eyebrow}</div>
          <p className="ab-lead" data-r="">{block.lead.before}<b>{block.lead.strong}</b></p>
          <p className="ab-sub" data-r="">{block.sub}</p>
        </div>
        <div className="ab-bento" data-r="">
          {block.images.map((im, i) => (
            <figure className={`bt ${SLOTS[i] ?? ""}`} key={im.src}><RemoteImage src={im.src} alt={im.alt} /></figure>
          ))}
        </div>
      </div>
    </section>
  );
}
