"use client";

import { useEffect, useMemo, useState } from "react";
import type { CatalogCategory, CatalogItem, ProductCatalogBlock } from "@/types/blocks";
import { normalizeText, plural } from "@/lib/search";

export interface CatState {
  cat: CatalogCategory;
  ok: boolean;
  matches: CatalogItem[];
}

export type Mode = "view" | "results" | "empty";

/** Search + industry filtering and category selection for the product catalogue. */
export function useCatalog(block: ProductCatalogBlock) {
  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState("all");
  const [selected, setSelected] = useState(block.categories[0]?.id ?? "");
  const [scope, setScope] = useState("all");

  // Deep links: ?q= ?ind= ?cat= and #category-id
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const hash = window.location.hash.slice(1);
    const ids = block.categories.map((c) => c.id);
    if (p.get("q")) setQuery(p.get("q") as string);
    const ind = p.get("ind");
    if (ind && block.industryFilter.options.some((o) => o.value === ind)) setIndustry(ind);
    const cat = p.get("cat");
    if (cat && ids.includes(cat)) setSelected(cat);
    if (hash && ids.includes(hash)) {
      setSelected(hash);
      window.setTimeout(() => document.getElementById("detail")?.scrollIntoView({ block: "start" }), 350);
    }
  }, [block]);

  const tokens = useMemo(() => normalizeText(query).split(" ").filter(Boolean), [query]);
  const searching = tokens.length > 0;

  const states: CatState[] = useMemo(
    () =>
      block.categories.map((cat) => {
        const ok = industry === "all" || cat.industries.includes(industry);
        const hay = normalizeText(`${cat.title} ${cat.keywords}`);
        const all = cat.groups.flatMap((g) => g.items);
        const matches = !ok ? [] : all.filter((i) => !searching || tokens.every((t) => `${normalizeText(i.label)} ${hay}`.includes(t)));
        return { cat, ok, matches };
      }),
    [block.categories, industry, searching, tokens],
  );

  const visible = states.filter((s) => s.ok);
  const totalItems = visible.reduce((n, s) => n + (searching ? s.matches.length : s.cat.groups.reduce((m, g) => m + g.items.length, 0)), 0);
  const catCount = visible.filter((s) => (searching ? s.matches.length : 1) > 0).length;

  const mode: Mode = !visible.length || (searching && !totalItems) ? "empty" : searching ? "results" : "view";
  const activeScope = scope !== "all" && states.find((s) => s.cat.id === scope)?.matches.length ? scope : "all";
  const activeSelected = states.find((s) => s.cat.id === selected)?.ok ? selected : (visible[0]?.cat.id ?? selected);

  const summary = !totalItems
    ? block.labels.noMatching
    : searching
      ? { count: plural(catCount, "category", "categories"), query: query.trim() }
      : "";

  const step = (dir: 1 | -1) => {
    if (visible.length < 2) return;
    const i = visible.findIndex((s) => s.cat.id === activeSelected);
    const next = visible[(i + dir + visible.length) % visible.length].cat.id;
    setSelected(next);
    try { history.replaceState(null, "", `#${next}`); } catch { /* ignore */ }
  };

  return {
    query, setQuery: (v: string) => { setScope("all"); setQuery(v); },
    industry, setIndustry: (v: string) => { setScope("all"); setIndustry(v); },
    clear: () => { setQuery(""); setIndustry("all"); setScope("all"); },
    scope: activeScope, setScope, selected: activeSelected, setSelected,
    states, visible, searching, mode, summary, catCount, step,
  };
}
