"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { CapabilitiesBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { CtaLink } from "@/components/ui/CtaLink";
import { RemoteImage } from "@/components/ui/RemoteImage";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Notched clip-path for the image plate (matches the card outline in the design). */
function plateClip(w: number, h: number): string {
  const X = 30, T = 76, r = 14, q = 10, R = 22, C = 12;
  return `path("M ${C} 0 H ${w - C} A ${C} ${C} 0 0 1 ${w} ${C} V ${h - C} A ${C} ${C} 0 0 1 ${w - C} ${h} H ${X + R} A ${R} ${R} 0 0 1 ${X} ${h - R} V ${T + r} A ${r} ${r} 0 0 0 ${X - r} ${T} H ${q} A ${q} ${q} 0 0 1 0 ${T - q} V ${C} A ${C} ${C} 0 0 1 ${C} 0 Z")`;
}

/** Scroll-pinned capability list: the active row and the photo plate follow scroll progress (desktop). */
export function Capabilities({ block }: { block: CapabilitiesBlock }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const phRef = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  const [idx, setIdx] = useState(0);
  const n = block.items.length;

  const pinned = () => window.innerWidth > 980 && !window.matchMedia("(prefers-reduced-motion:reduce)").matches;

  useEffect(() => {
    let cur = -1;
    let raf = 0;
    const frame = () => {
      raf = 0;
      const track = trackRef.current, stage = stageRef.current, ph = phRef.current;
      if (!track || !stage || !ph || !pinned()) return;
      const r = track.getBoundingClientRect();
      const p = clamp((100 - r.top) / (r.height - stage.offsetHeight));
      const s = p * n;
      const i = Math.min(n - 1, Math.floor(s));
      const lp = s - i;
      if (i !== cur) {
        cur = i;
        setIdx(i);
        stage.style.setProperty("--k", String(i));
      }
      rows.current.forEach((row, k) => row?.style.setProperty("--lp", String(k < i ? 1 : k > i ? 0 : lp)));
      ph.style.transform = `translateY(${(0.5 - lp) * 28}px)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };
    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [n]);

  useEffect(() => {
    const plate = plateRef.current;
    if (!plate || !("ResizeObserver" in window)) return;
    const apply = () => {
      if (plate.offsetWidth && plate.offsetHeight) plate.style.clipPath = plateClip(plate.offsetWidth, plate.offsetHeight);
    };
    const ro = new ResizeObserver(apply);
    ro.observe(plate);
    apply();
    return () => ro.disconnect();
  }, []);

  const jumpTo = useCallback((i: number) => {
    const track = trackRef.current, stage = stageRef.current;
    if (!track || !stage || !pinned()) return;
    const r = track.getBoundingClientRect();
    const top = window.scrollY + r.top - 100 + (r.height - stage.offsetHeight) * ((i + 0.5) / n);
    const lenis = (window as unknown as { lenis?: { scrollTo(y: number, o?: object): void } }).lenis;
    if (lenis) lenis.scrollTo(top, { duration: 1.3 });
    else window.scrollTo({ top });
  }, [n]);

  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="cap">
          <div className="track" id="track" ref={trackRef}>
            <div className="stage" id="stage" ref={stageRef} data-i={idx}>
              <div className="idx">
                {block.items.map((it, i) => (
                  <div
                    key={it.title}
                    ref={(el) => { rows.current[i] = el; }}
                    className={i === idx ? "ci on" : "ci"}
                    style={{ "--bg": it.background, "--fg": it.foreground } as CSSProperties}
                    data-l={it.label}
                  >
                    <i className="bar" />
                    <RemoteImage className="cimg" src={it.image.src} alt={it.image.alt} fallbackSrc={it.image.fallbackSrc} />
                    <h3><button type="button" onClick={() => jumpTo(i)}>{it.title}</button></h3>
                    <div className="more">
                      <div>
                        <p>{it.text}</p>
                        <ul className="ci-tags">{it.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                        {it.actions.map((a) => (
                          <CtaLink key={a.label} className="go" href={a.href} prefill={a.prefill} style={a.gap ? { marginLeft: 22 } : undefined}>{a.label}</CtaLink>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="plate" ref={plateRef} aria-hidden="true">
                <div className="ph" ref={phRef}>
                  {block.items.map((it, i) => (
                    <RemoteImage
                      key={it.plateImage.src}
                      className={i === idx ? "on" : ""}
                      src={it.plateImage.src}
                      alt=""
                      fallbackSrc={it.plateImage.fallbackSrc}
                      loading={i === 0 ? "eager" : "lazy"}
                    />
                  ))}
                </div>
                <span className="cm a" /><span className="cm b" /><span className="cm c" /><span className="cm d" />
                <span className="pl r" data-lbl="">{block.items[idx]?.label}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
