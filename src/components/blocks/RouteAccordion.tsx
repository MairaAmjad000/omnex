"use client";

import { useState } from "react";
import type { RouteAccordionBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { CtaLink } from "@/components/ui/CtaLink";
import { RemoteImage } from "@/components/ui/RemoteImage";

/** Photo accordion: the hovered / focused route expands. */
export function RouteAccordion({ block }: { block: RouteAccordionBlock }) {
  const [active, setActive] = useState(0);
  const activate = (i: number) => () => setActive(i);
  const hoverActivate = (i: number) => () => {
    if (window.matchMedia("(hover:hover)").matches) setActive(i);
  };
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="routes" data-r="">
          {block.routes.map((r, i) => (
            <CtaLink
              key={r.title}
              className={active === i ? "rt on" : "rt"}
              href={r.href}
              prefill={r.prefill}
              onMouseEnter={hoverActivate(i)}
              onFocus={activate(i)}
            >
              <>
                <RemoteImage
                  className="rt-img"
                  src={r.image.src}
                  alt={r.image.alt}
                  style={r.image.objectPosition ? { objectPosition: r.image.objectPosition } : undefined}
                />
                <div>
                  <h3>{r.title}</h3>
                  <div className="more">{r.text}<br /><span className="go">{r.cta}</span></div>
                </div>
              </>
            </CtaLink>
          ))}
        </div>
      </div>
    </section>
  );
}
