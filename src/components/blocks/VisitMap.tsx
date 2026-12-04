import type { VisitMapBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { Icon } from "@/components/ui/Icon";

export function VisitMap({ block }: { block: VisitMapBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="vz-stage" data-r="">
          <div className="vz-map" role="img" aria-label={block.mapTitle}>
            <svg
              className="fake-map"
              viewBox="0 0 1200 480"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              dangerouslySetInnerHTML={{ __html: block.mapSvg }}
            />
            <i className="cm a" /><i className="cm b" /><i className="cm c" /><i className="cm d" />
            <iframe className="gmap" title={block.embedTitle} src={block.embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <span className="vz-n">N ↑</span>
            <div className="vz-pin">
              <span className="ring" />
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-6.8 8-12.5a8 8 0 0 0-16 0C4 15.2 12 22 12 22z" /><circle cx="12" cy="9.5" r="3" /></svg>
            </div>
          </div>
          <div className="vz-card">
            <span className="k">{block.card.kicker}</span>
            <h3>{block.card.title}</h3>
            {block.card.rows.map((r) => (
              <div className="vz-row" key={r.label}>
                <span className="ic"><Icon markup={r.icon} /></span>
                <div><span className="k">{r.label}</span><span className="v">{r.value}</span></div>
              </div>
            ))}
          </div>
        </div>
        <div className="vz-steps">
          {block.steps.map((s) => (
            <div className="vz-s" data-r="" key={s.title}>
              <span className="ic"><Icon markup={s.icon} /></span>
              <div><b>{s.title}</b><span>{s.text}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
