"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import type { CardGridBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { CtaLink } from "@/components/ui/CtaLink";
import { RemoteImage } from "@/components/ui/RemoteImage";

/** Staggered reveal + gentle parallax drift for the photo cards. */
function useCardMotion(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    const cards = Array.from(grid.children) as HTMLElement[];
    const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    const cols = () => getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    const io = new IntersectionObserver(
      (entries, obs) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = cards.indexOf(e.target as HTMLElement);
          (e.target as HTMLElement).style.setProperty("--d", `${(i % cols()) * 100}ms`);
          e.target.classList.add("in");
          obs.unobserve(e.target);
        }),
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );
    cards.forEach((c) => io.observe(c));
    let raf = 0;
    const drift = () => {
      raf = 0;
      if (reduce) return;
      const vh = window.innerHeight;
      cards.forEach((c) => {
        const r = c.getBoundingClientRect();
        if (r.bottom < -50 || r.top > vh + 50) return;
        c.style.setProperty("--py", (((r.top + r.height / 2 - vh / 2) / vh) * -30).toFixed(1));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(drift); };
    window.addEventListener("scroll", onScroll, { passive: true });
    drift();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}

export function CardGrid({ block }: { block: CardGridBlock }) {
  const gridRef = useRef<HTMLDivElement>(null);
  useCardMotion(gridRef);
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="catgrid" id="catgrid" ref={gridRef}>
          {block.items.map((it) => (
            <CtaLink key={it.title} className="cat" href={it.href} prefill={it.prefill}>
              <div className="cat-img"><RemoteImage src={it.image.src} alt={it.image.alt} fallbackSrc={it.image.fallbackSrc} /></div>
              <div className="cat-body">
                <h3>{it.title}</h3>
                <p>{it.text}</p>
                <span className="go">{it.actionLabel}</span>
              </div>
            </CtaLink>
          ))}
        </div>
        {block.note && (
          <p className="catnote" data-r="">
            {block.note.text}{" "}
            <CtaLink href={block.note.link.href} prefill={block.note.link.prefill}>{block.note.link.label}</CtaLink>
          </p>
        )}
      </div>
    </section>
  );
}
