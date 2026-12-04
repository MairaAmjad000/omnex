"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { ProjectsCarouselBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { RemoteImage } from "@/components/ui/RemoteImage";

/** Horizontal project timeline: buttons, arrow keys and mouse-drag scrolling. */
export function ProjectsCarousel({ block }: { block: ProjectsCarouselBlock }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let down = false, x0 = 0, s0 = 0, moved = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = 0; x0 = e.clientX; s0 = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x0;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 4) el.classList.add("dr");
      el.scrollLeft = s0 - dx;
    };
    const onUp = () => { if (!down) return; down = false; el.classList.remove("dr"); };
    const onClickCapture = (e: MouseEvent) => { if (moved > 4) { e.preventDefault(); moved = 0; } };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClickCapture, true);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClickCapture, true);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const first = el?.querySelector<HTMLElement>(".rs");
    if (el && first) el.scrollBy({ left: dir * first.getBoundingClientRect().width, behavior: "smooth" });
  };

  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="rct">
          <span />
          <div className="rcb">
            <button id="rpv" type="button" aria-label="Previous project" onClick={() => step(-1)}>←</button>
            <button id="rnx" type="button" aria-label="Next project" onClick={() => step(1)}>→</button>
          </div>
        </div>
      </div>
      <div
        className="rtk"
        id="rtk"
        ref={track}
        tabIndex={0}
        aria-label="Projects timeline"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {block.projects.map((p) => (
          <article className="rs" key={p.title}>
            <div className="rsf">
              <figure className={p.tall ? "rsp tall" : "rsp"}>
                <RemoteImage src={p.image.src} alt={p.image.alt} draggable={false} />
              </figure>
            </div>
            <div className="rsd">
              <span className="rsy">{p.year}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <div className="rsm">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
              <Link className="rsl" href={p.href}>{p.ctaLabel}</Link>
            </div>
          </article>
        ))}
        <span className="rend" aria-hidden="true" />
      </div>
      {block.cta && (
        <div className="wrap pjcta">
          <Link className="btn" href={block.cta.href}>{block.cta.label}</Link>
        </div>
      )}
    </section>
  );
}
