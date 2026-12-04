"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import type { ProductCatalogBlock } from "@/types/blocks";
import { SectionHead } from "@/components/ui/SectionHead";
import { CtaLink } from "@/components/ui/CtaLink";
import { RemoteImage } from "@/components/ui/RemoteImage";
import { emitPrefill } from "@/lib/prefill";
import { plural } from "@/lib/search";
import { CatalogItemLink } from "./catalog/CatalogItemLink";
import { useCatalog } from "./catalog/useCatalog";

const ARROW = { viewBox: "0 0 24 24", width: 18, height: 18, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

/** Category tiles, search + industry filter, and the detail / results panel. */
export function ProductCatalog({ block }: { block: ProductCatalogBlock }) {
  const cat = useCatalog(block);
  const L = block.labels;
  const detailRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const tilesRef = useRef<HTMLDivElement>(null);
  const activeNode = useRef<HTMLElement | null>(null);

  // Restart the swap animation whenever the displayed panel changes.
  const panelKey = `${cat.mode}:${cat.selected}:${cat.scope}:${cat.query}:${cat.industry}`;
  useEffect(() => {
    const el = activeNode.current;
    if (!el) return;
    el.classList.remove("sw");
    void el.offsetWidth;
    el.classList.add("sw");
  }, [panelKey]);

  // On narrow screens the tiles form a horizontal strip: keep the selected tile centred.
  useEffect(() => {
    if (cat.mode !== "view") return;
    const strip = tilesRef.current;
    const tile = strip?.querySelector<HTMLElement>(`[data-cat="${cat.selected}"]`);
    if (!strip || !tile || strip.scrollWidth <= strip.clientWidth + 2) return;
    const left = strip.scrollLeft + tile.getBoundingClientRect().left - strip.getBoundingClientRect().left - (strip.clientWidth - tile.offsetWidth) / 2;
    const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    strip.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
  }, [cat.mode, cat.selected]);

  // "/" focuses the search box.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName ?? "")) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const reveal = useCallback(() => {
    const el = detailRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hh")) || 92;
    const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (r.top > window.innerHeight * 0.6 || r.top < hh + 96 - 40) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, []);

  const onTile = (id: string) => {
    if (cat.searching) cat.setScope(cat.scope === id ? "all" : id);
    else {
      cat.setSelected(id);
      try { history.replaceState(null, "", `#${id}`); } catch { /* ignore */ }
    }
    reveal();
  };

  const mark = (active: boolean) => (el: HTMLDivElement | null) => { if (active) activeNode.current = el; };

  const dpLabel = cat.mode === "empty" ? (cat.searching ? L.panelNoResults : L.panelNoCategories) : cat.mode === "results" ? L.panelResults : L.panelCategories;
  const listed = cat.visible.filter((s) => s.matches.length && (cat.scope === "all" || cat.scope === s.cat.id));
  const scoped = cat.states.find((s) => s.cat.id === cat.scope);

  return (
    <section className={block.className} id={block.id}>
      <div className="wrap">
        <SectionHead heading={block.heading} />
        <div className="tb" role="search">
          <div className="srch">
            <label className="sr" htmlFor="q">{block.search.label}</label>
            <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </svg>
            <input id="q" ref={searchRef} type="search" autoComplete="off" placeholder={block.search.placeholder} aria-controls="detail" value={cat.query} onChange={(e) => cat.setQuery(e.target.value)} />
          </div>
          <div className="indsel">
            <label className="sr" htmlFor="ind">{block.industryFilter.label}</label>
            <select id="ind" value={cat.industry} onChange={(e) => cat.setIndustry(e.target.value)}>
              <option value="all">{block.industryFilter.allLabel}</option>
              {block.industryFilter.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>
        <div className="sum" aria-live="polite">
          <span id="sum">
            {typeof cat.summary === "string" ? cat.summary : (<><b>{cat.summary.count}</b> for “{cat.summary.query}”</>)}
          </span>
          <button className="lk" id="clear" type="button" hidden={!(cat.searching || cat.industry !== "all")} onClick={() => { cat.clear(); searchRef.current?.focus(); }}>{L.clear}</button>
        </div>
        <div className="tiles" id="tiles" ref={tilesRef} role="group" aria-label="Product categories">
          {cat.states.map(({ cat: c, ok, matches }) => {
            const pressed = cat.mode === "view" ? c.id === cat.selected : cat.mode === "results" ? cat.scope === c.id : false;
            const show = cat.searching && matches.length > 0;
            return (
              <button
                key={c.id}
                type="button"
                className={cat.searching && matches.length === 0 ? "tile dim" : "tile"}
                data-cat={c.id}
                data-ind={c.industries.join(" ")}
                data-kw={c.keywords}
                aria-pressed={pressed}
                aria-controls="detail"
                hidden={!ok}
                onClick={() => onTile(c.id)}
              >
                <span className="t-img">
                  <RemoteImage src={c.tileImage.src} alt={c.tileImage.alt} fallbackSrc={c.tileImage.fallbackSrc} />
                  <span className="t-hit" hidden={!show}>{show ? matches.length : ""}</span>
                </span>
                <span className="t-body"><b>{c.title}</b><em><span>{L.tileAction}</span></em></span>
              </button>
            );
          })}
        </div>
        <section className="dp" id="detail" ref={detailRef} aria-label="Category details">
          <div className="dp-bar">
            <span id="dpl">{dpLabel}</span>
            <div className="stp" id="stp" hidden={cat.mode !== "view" || cat.visible.length < 2}>
              <button id="prev" type="button" aria-label={L.previous} onClick={() => cat.step(-1)}><svg {...ARROW}><path d="M15 5l-7 7 7 7" /></svg></button>
              <button id="next" type="button" aria-label={L.next} onClick={() => cat.step(1)}><svg {...ARROW}><path d="M9 5l7 7-7 7" /></svg></button>
            </div>
          </div>
          <div className="dp-views" id="views">
            {block.categories.map((c) => {
              const active = cat.mode === "view" && c.id === cat.selected;
              return (
                <div className="view" data-cat={c.id} hidden={!active} key={c.id} ref={mark(active)}>
                  <div className="v-left">
                    <div className="v-img"><RemoteImage src={c.detailImage.src} alt={c.detailImage.alt} fallbackSrc={c.detailImage.fallbackSrc} /></div>
                    <h3>{c.title}</h3>
                    {c.flag && <span className="flag">{c.flag}</span>}
                    <p>{c.summary}</p>
                    <div className="v-rs">
                      <em>Related services</em>
                      {c.relatedServices.map((s) => <Link key={s.label} href={s.href}>{s.label}</Link>)}
                    </div>
                    <CtaLink className="btn" href="#rfq" prefill={{ cat: c.title }}>{L.rfq}</CtaLink>
                    {c.detailLink && <Link className="btn ghost" href={c.detailLink.href}>{c.detailLink.label}</Link>}
                  </div>
                  <div className="v-right">
                    {c.groups.map((g) => (
                      <div className="sg" key={g.title}>
                        <div className="sg-t"><span>{g.title}</span></div>
                        <ul>{g.items.map((it) => <CatalogItemLink key={it.label} item={it} category={c.title} />)}</ul>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
            <div className="view results" id="results" hidden={cat.mode !== "results"} ref={mark(cat.mode === "results")}>
              {cat.mode === "results" && (
                <>
                  <div className="r-head">
                    <h3>{cat.scope === "all" ? `${L.resultsIn} ${plural(cat.catCount, "category", "categories")}` : `${L.resultsIn} ${scoped?.cat.title ?? ""}`}</h3>
                    {cat.scope !== "all" && <button type="button" className="lk" onClick={() => cat.setScope("all")}>{L.showAll}</button>}
                  </div>
                  {listed.map((s) => (
                    <div className="rg" key={s.cat.id}>
                      <button type="button" className="rg-t" onClick={() => { if (cat.scope === "all") cat.setScope(s.cat.id); }}>
                        <span>{s.cat.title}</span><span>{s.matches.length}</span>
                      </button>
                      <ul>{s.matches.map((it) => <CatalogItemLink key={it.label} item={it} category={s.cat.title} />)}</ul>
                    </div>
                  ))}
                </>
              )}
            </div>
            <div className="none" id="empty" hidden={cat.mode !== "empty"} ref={mark(cat.mode === "empty")}>
              <h3>{block.emptyState.title}</h3>
              <p>{block.emptyState.text}</p>
              <a className="btn" href="#rfq" id="emptygo" onClick={() => { if (cat.query.trim()) emitPrefill({ spec: cat.query.trim() }); }}>{block.emptyState.cta}</a>
            </div>
          </div>
        </section>
        <p className="note">{block.note}</p>
      </div>
    </section>
  );
}
