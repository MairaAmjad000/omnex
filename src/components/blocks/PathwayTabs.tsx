"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { PathwayTabsBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { CtaLink } from "@/components/ui/CtaLink";
import { RemoteImage } from "@/components/ui/RemoteImage";

/** WAI-ARIA tabs (roving tabindex, arrow/Home/End keys). */
export function PathwayTabs({ block }: { block: PathwayTabsBlock }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = block.pathways.length;

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const map: Record<string, number> = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: count - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = (map[e.key] + count) % count;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="pwx" data-r="">
          <div className="pwl" role="tablist" aria-label={block.ariaLabel}>
            {block.pathways.map((p, i) => (
              <button
                key={p.title}
                ref={(el) => { tabRefs.current[i] = el; }}
                className={active === i ? "pwt on" : "pwt"}
                role="tab"
                id={`pt${i}`}
                aria-controls={`pp${i}`}
                aria-selected={active === i}
                tabIndex={active === i ? 0 : -1}
                type="button"
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span className="tx"><b>{p.title}</b><span>{p.summary}</span></span>
              </button>
            ))}
          </div>
          <div className="pwr">
            {block.pathways.map((p, i) => (
              <div
                key={p.title}
                className={active === i ? "pwp on" : "pwp"}
                id={`pp${i}`}
                role="tabpanel"
                aria-labelledby={`pt${i}`}
                hidden={active !== i}
              >
                <div className="pwi"><RemoteImage src={p.image.src} alt={p.image.alt} /></div>
                <div className="pwb">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <dl>
                    {p.details.map((d) => (
                      <div className={d.wide ? "wide pd" : "pd"} key={d.term}><dt>{d.term}</dt><dd>{d.detail}</dd></div>
                    ))}
                  </dl>
                  <CtaLink className="btn" href={p.cta.href} prefill={p.cta.prefill}>{p.cta.label}</CtaLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
