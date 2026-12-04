"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { RfqPageBlock } from "@/types/blocks";
import type { SiteSettings } from "@/types/site";
import { Lines } from "@/components/ui/Lines";
import { Icon } from "@/components/ui/Icon";
import { TICK_ICON } from "@/components/ui/icons";
import { FormItems } from "@/components/forms/FormItems";
import { useFormEngine } from "@/components/forms/useFormEngine";

/** Full RFQ page: guidance column + multi-section form with type cards and file upload. */
export function RfqPage({ block, site }: { block: RfqPageBlock; site: SiteSettings }) {
  const cfg = block.form;
  const items = cfg.fieldsets.flatMap((f) => f.items);
  const engine = useFormEngine({
    items,
    options: site.rfqOptions,
    formName: cfg.formName,
    successMessage: cfg.successMessage,
    errorMessage: cfg.errorMessage,
    initial: { type: "" },
    applyPrefill: (p, cur) => ({ ...cur, ...(p.type || p.route ? { type: p.route ?? p.type ?? "" } : {}) }),
  });
  const { values, setValue } = engine;
  const [rejected, setRejected] = useState("");

  // Prefill from ?type= &category= &location= &notes= (links from other pages).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const match = (list: string[], v: string | null) => list.find((o) => o.toLowerCase() === (v ?? "").toLowerCase());
    const typeVal = match(cfg.types.map((t) => t.value), q.get("type"));
    if (typeVal) setValue("type", typeVal);
    const catField = items.find((i) => i.kind === "field" && i.field.id === "category");
    if (catField && catField.kind === "field" && catField.field.kind === "select") {
      const c = match(catField.field.options ?? [], q.get("category"));
      if (c) setValue("category", c);
    }
    const loc = match(site.rfqOptions.locations, q.get("location"));
    if (loc) setValue("location", loc);
    const notes = q.get("notes");
    if (notes) setValue("notes", notes);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    if (!e.currentTarget.checkValidity()) {
      e.preventDefault();
      e.currentTarget.reportValidity();
      return;
    }
    setRejected("");
    void engine.onSubmit(e);
  };

  const status = rejected ? { kind: "err" as const, message: rejected } : engine.status;

  return (
    <section className={block.className} id={block.id}>
      <div className="wrap rf">
        <aside className="rf-side">
          <div className="tag" data-r="">{block.eyebrow}</div>
          <h2 className="title" data-r=""><Lines lines={block.title} /></h2>
          <ul className="rf-ck" data-r="">
            {block.checklist.map((c) => (
              <li key={c}><Icon markup={TICK_ICON} hidden /><span>{c}</span></li>
            ))}
          </ul>
          <ol className="nx" data-r="">
            {block.steps.map((s) => (
              <li key={s.title}><div><b>{s.title}</b><span>{s.text}</span></div></li>
            ))}
          </ol>
          <div className="rf-note" data-r=""><b>{block.notice.title}</b><span>{block.notice.text}</span></div>
          <p className="cn-note" data-r="">
            {block.contactNote.text} <Link href={block.contactNote.link.href}>{block.contactNote.link.label}</Link>
          </p>
        </aside>
        <form className="rf-form" id="rfq-form" data-r="" data-endpoint="" noValidate onSubmit={onSubmit}>
          <fieldset className="fs">
            <legend>{cfg.typeLegend}</legend>
            <div className="tcg" role="radiogroup" aria-label="Enquiry type">
              {cfg.types.map((t) => (
                <label className={`tc s${t.span}`} key={t.value}>
                  <input type="radio" name="type" value={t.value} required checked={values.type === t.value} onChange={() => setValue("type", t.value)} />
                  <span className="tb"><b>{t.title}</b><span>{t.text}</span></span>
                </label>
              ))}
            </div>
          </fieldset>
          {cfg.fieldsets.map((fs) => (
            <fieldset className="fs" key={fs.legend}>
              <legend>{fs.legend}</legend>
              <div className="fg">
                <FormItems items={fs.items} ctx={{ values, setValue, options: site.rfqOptions, onReject: setRejected }} />
              </div>
            </fieldset>
          ))}
          <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label className="consent"><input type="checkbox" required /> {cfg.consent}</label>
          <div className="rf-act">
            <button className="submit" type="submit" disabled={engine.busy}>{cfg.submitLabel} <span aria-hidden="true" /></button>
            <span className="rf-hint">{cfg.hint}</span>
          </div>
          <p className={status.kind === "err" ? "ok err" : "ok"} id="ok" role="status" hidden={status.kind === "idle"}>{status.message}</p>
        </form>
      </div>
    </section>
  );
}
