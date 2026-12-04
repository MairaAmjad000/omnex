"use client";

import { useEffect, useRef } from "react";
import type { TickerBlock } from "@/types/blocks";

/** Marquee whose speed follows scroll velocity. Content is doubled for a seamless loop. */
export function Ticker({ block }: { block: TickerBlock }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let tx = 0, half = 0, lastY = window.scrollY, raf = 0;
    const loop = () => {
      const vel = window.scrollY - lastY;
      lastY = window.scrollY;
      if (!half) half = el.scrollWidth / 2;
      tx -= 0.7 + Math.min(Math.abs(vel) * 0.35, 30);
      if (-tx >= half) tx += half;
      el.style.transform = `translateX(${tx}px)`;
      raf = requestAnimationFrame(loop);
    };
    const reset = () => { half = 0; };
    window.addEventListener("resize", reset);
    document.fonts?.ready.then(reset);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", reset); };
  }, []);

  return (
    <>
      <div className="edge" aria-hidden="true" />
      <div className="ticker" aria-hidden="true">
        <div className="tk" id="tk" ref={track}>
          {[...block.items, ...block.items].map((t, i) => <span key={`${t}-${i}`}>{t}</span>)}
        </div>
      </div>
    </>
  );
}
