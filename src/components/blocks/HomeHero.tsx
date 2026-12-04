"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import type { HomeHeroBlock } from "@/types/blocks";
import { cssVars } from "@/lib/css";
import { CtaLink } from "@/components/ui/CtaLink";
import { Icon, iconKind } from "@/components/ui/Icon";

/** Hero with a cross-fading photo slideshow (paused for reduced-motion users / hidden tabs). */
export function HomeHero({ block }: { block: HomeHeroBlock }) {
  const count = block.slides.length;
  const [top, setTop] = useState(0);
  const [off, setOff] = useState<number[]>(() => block.slides.map((_, i) => i).slice(1));
  const [swapped, setSwapped] = useState<number | null>(null);

  useEffect(() => {
    if (count < 2 || window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let current = 0;
    let timer = 0;
    let hideTimer = 0;
    const next = () => {
      if (!document.hidden) {
        const prev = current;
        current = (current + 1) % count;
        setTop(current);
        setSwapped(current);
        setOff((o) => o.filter((i) => i !== current));
        hideTimer = window.setTimeout(() => setOff((o) => (o.includes(prev) ? o : [...o, prev])), 1300);
      }
      timer = window.setTimeout(next, 3000);
    };
    timer = window.setTimeout(next, 2800);
    return () => { window.clearTimeout(timer); window.clearTimeout(hideTimer); };
  }, [count]);

  return (
    <>
      <section className="hero hero-rework">
        {block.slides.map((src, i) => (
          <div
            key={src}
            className={["hero-photo", i > 0 ? `hero-photo-${i + 1}` : "", off.includes(i) ? "is-off" : "", top === i ? "is-top" : "", swapped === i && i !== 0 ? "sw" : ""].filter(Boolean).join(" ")}
            style={cssVars({ "--hero-img": `url('${src}')` })}
            aria-hidden="true"
          />
        ))}
        <div className="wrap hero-wrap">
          <div className="hero-grid">
            <div className="hero-copy">
              <h1 aria-label={block.titleLines.map((l) => l.text).join(" ")}>
                {block.titleLines.map((l) => (
                  <span key={l.text} className={l.accent ? "l l2" : "l l1"}>{l.text}</span>
                ))}
              </h1>
              <p className="hero-desc">{block.description}</p>
              <div className="hero-cta">
                {block.ctas.map((c) => (
                  <CtaLink key={c.label} className={c.variant === "ghost" ? "btn ghost" : "btn"} href={c.href} prefill={c.prefill}>{c.label}</CtaLink>
                ))}
              </div>
              <p className="hero-alt">
                {block.altText} <Link href={block.altLink.href}>{block.altLink.label}</Link>
              </p>
              <div className="hero-trust">
                {block.trust.map((t, i) => (
                  <Fragment key={t.lines.join()}>
                    {i > 0 && <i />}
                    <div>
                      <span className="trust-icon">{iconKind(t.icon) === "text" ? (t.icon as string) : <Icon icon={t.icon} hidden />}</span>
                      <span>{t.lines.flatMap((l, n) => (n ? [<br key={n} />, l] : [l]))}</span>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
