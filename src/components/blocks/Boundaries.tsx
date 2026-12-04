"use client";

import { useEffect, useRef, useState } from "react";
import type { BoundariesBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { cssVars } from "@/lib/css";

/** Build-up cross-section: layers "spray in" once the stack scrolls into view. */
export function Boundaries({ block }: { block: BoundariesBlock }) {
  const stackRef = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = stackRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setOn(true); return; }
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { setOn(true); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className={on ? `${block.className} on` : block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="stack" ref={stackRef}>
          {block.layers.map((l, i) => (
            <div className={`ly l${i + 1}`} style={cssVars({ "--i": i + 1 })} key={l.title}>
              <div className="band"><i>{l.band}</i></div>
              <div className="tx">
                <div className="k">{l.label}</div>
                <h3>{l.title}</h3>
                <p>{l.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
