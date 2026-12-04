"use client";

import { useEffect, useRef, useState } from "react";
import type { ProcessStepsBlock } from "@/types/blocks";
import { Lines } from "@/components/ui/Lines";
import { CtaLink } from "@/components/ui/CtaLink";

/** Vertical timeline whose fill + active steps follow scroll position. */
export function ProcessSteps({ block }: { block: ProcessStepsBlock }) {
  const stepsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<boolean[]>(() => block.steps.map(() => false));

  useEffect(() => {
    const el = stepsRef.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".step"));
    const frame = () => {
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      el.style.setProperty("--p", String(p));
      const next = items.map((s) => s.getBoundingClientRect().top < vh * 0.62);
      setActive((prev) => (prev.length === next.length && prev.every((v, i) => v === next[i]) ? prev : next));
    };
    frame();
    window.addEventListener("scroll", frame, { passive: true });
    window.addEventListener("resize", frame);
    return () => {
      window.removeEventListener("scroll", frame);
      window.removeEventListener("resize", frame);
    };
  }, []);

  return (
    <section className={block.className} id={block.id}>
      <div className="wrap grid">
        <div className="sticky">
          <div className="tag" data-r="">{block.eyebrow}</div>
          <h2 className="title" data-r=""><Lines lines={block.title} /></h2>
          <p data-r="">{block.text}</p>
          <CtaLink className="btn" href={block.cta.href} prefill={block.cta.prefill} data-r="">{block.cta.label}</CtaLink>
        </div>
        <div className="steps" id="steps" ref={stepsRef}>
          <div className="fill" />
          {block.steps.map((s, i) => (
            <div className={active[i] ? "step on" : "step"} key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
