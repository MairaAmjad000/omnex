"use client";

import { useState } from "react";
import type { ServiceSelectorBlock } from "@/types/blocks";
import { CtaLink } from "@/components/ui/CtaLink";
import { RemoteImage } from "@/components/ui/RemoteImage";
import { Lines } from "@/components/ui/Lines";

/** Image-led service picker with a detail panel (hover / focus / click / arrows). */
export function ServiceSelector({ block }: { block: ServiceSelectorBlock }) {
  const [active, setActive] = useState(0);
  const n = block.services.length;
  const show = (i: number) => setActive(((i % n) + n) % n);
  const hoverShow = (i: number) => () => {
    if (window.matchMedia("(hover:hover)").matches) show(i);
  };
  const cur = block.services[active];

  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <div className="svc-head">
          <div>
            <div className="tag" data-r="">{block.eyebrow}</div>
            <h2 className="title" data-r="" style={{ marginTop: 16 }}><Lines lines={block.title} /></h2>
          </div>
          <p data-r="">{block.intro}</p>
        </div>
        <div className="sv" data-r="">
          <div className="sv-stage" id="svs">
            <div className="sv-imgs" id="svimgs" aria-hidden="true">
              {block.services.map((s, i) => (
                <RemoteImage key={s.key} className={i === active ? "sv-img on" : "sv-img"} src={s.image} alt="" fallbackChain={s.fallbacks} />
              ))}
            </div>
            <div className="sv-shade" />
            <div className="sv-pb" id="pb" aria-hidden="true" />
            <div className="sv-top"><span /><span id="dpk">{cur.key}</span></div>
            <div className="sv-body" id="dpbody" aria-live="polite" key={cur.key}>
              <h3 id="dpt">{cur.title}</h3>
              <p className="sv-d" id="dpd">{cur.text}</p>
              <ul id="dpl">{cur.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              <div className="sv-foot">
                <CtaLink className="btn" href={block.cta.href} prefill={{ ...block.cta.prefill, svc: cur.title }}>{block.cta.label}</CtaLink>
                <div className="stp">
                  <button id="dpdn" type="button" aria-label={block.stepLabels.previous} onClick={() => show(active - 1)}>←</button>
                  <button id="dpup" type="button" aria-label={block.stepLabels.next} onClick={() => show(active + 1)}>→</button>
                </div>
              </div>
            </div>
          </div>
          <div className="sv-list" id="svl" role="group" aria-label={block.listLabel}>
            {block.services.map((s, i) => (
              <button
                key={s.key}
                type="button"
                className={i === active ? "sv-row on" : "sv-row"}
                data-i={i}
                onMouseEnter={hoverShow(i)}
                onFocus={() => show(i)}
                onClick={() => show(i)}
              >
                <RemoteImage className="sv-th" src={s.image} alt="" fallbackChain={s.fallbacks} />
                <span><b>{s.title}</b><em>{s.key}</em></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
