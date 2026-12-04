"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { SiteSettings } from "@/types/site";
import { Lines } from "@/components/ui/Lines";

export function Footer({ site }: { site: SiteSettings }) {
  const f = site.footer;
  const rootRef = useRef<HTMLElement>(null);
  const megaRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: f.timezone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, [f.timezone]);

  // Cursor spotlight on the wordmark (idle sweep when the pointer rests).
  useEffect(() => {
    const mega = megaRef.current;
    const root = rootRef.current;
    if (!mega || !root || window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let idle = 0;
    let visible = false;
    let raf = 0;
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; });
    io.observe(root);
    const onMove = (e: PointerEvent) => {
      const r = mega.getBoundingClientRect();
      mega.style.setProperty("--my", `${e.clientY - r.top}px`);
      mega.style.setProperty("--mx", `${e.clientX - r.left}px`);
      idle = performance.now();
    };
    root.addEventListener("pointermove", onMove);
    const sweep = (t: number) => {
      if (visible && t - idle > 1800) {
        const w = mega.offsetWidth;
        mega.style.setProperty("--mx", `${(Math.sin(t / 1800) * 0.5 + 0.5) * w * 1.1 - w * 0.05}px`);
        mega.style.setProperty("--my", "55%");
      }
      raf = requestAnimationFrame(sweep);
    };
    raf = requestAnimationFrame(sweep);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      root.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <footer ref={rootRef}>
      <div className="wrap">
        <div className="ft">
          <div><p>{f.about}</p></div>
          {f.columns.map((col) => (
            <div key={col.title}>
              <strong>{col.title}</strong>
              {col.links.map((l) => (
                <Link key={l.href + l.label} href={l.href}>{l.label}</Link>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="wrap">
        <Link className="ftcta" href={f.cta.href}><span><Lines lines={f.cta.lines} /></span></Link>
      </div>
      <div className="mega" id="mega" ref={megaRef} aria-hidden="true" data-mega="" data-t={f.wordmark}>{f.wordmark}</div>
      <div className="wrap">
        <div className="fb">
          <span>{f.copyright}</span>
          <span>{f.note}</span>
          <span className="clk"><i aria-hidden="true" />{f.timezoneLabel} <b id="pkt">{time}</b> PKT</span>
          <a className="top" href="#home">Back to top <u aria-hidden="true">↑</u></a>
        </div>
      </div>
    </footer>
  );
}
