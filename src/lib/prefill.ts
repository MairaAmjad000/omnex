import type { Prefill } from "@/types/common";

const EVENT = "omnex:prefill";

/** Broadcast prefill values to whichever enquiry form is on the page. */
export function emitPrefill(detail: Prefill): void {
  window.dispatchEvent(new CustomEvent<Prefill>(EVENT, { detail }));
}

export function onPrefill(handler: (detail: Prefill) => void): () => void {
  const listener = (e: Event) => handler((e as CustomEvent<Prefill>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}

/** Data attributes mirrored onto CTA anchors (kept for styling/analytics hooks). */
export function prefillDataAttrs(p?: Prefill): Record<string, string> {
  const out: Record<string, string> = {};
  if (!p) return out;
  if (p.svc) out["data-svc"] = p.svc;
  if (p.type) out["data-type"] = p.type;
  if (p.cat) out["data-cat"] = p.cat;
  if (p.group ?? p.item) out["data-item"] = (p.group ?? p.item) as string;
  if (p.route) out["data-route"] = p.route;
  if (p.loc) out["data-loc"] = p.loc;
  return out;
}
