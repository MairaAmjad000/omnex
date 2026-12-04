"use client";

import type { FormField, FormItem } from "@/types/forms";
import type { RfqOptions } from "@/types/site";
import { Dropzone } from "./Dropzone";
import { isVisible, resolveOptions } from "./useFormEngine";

interface Ctx {
  values: Record<string, string>;
  setValue: (id: string, v: string) => void;
  options: RfqOptions;
  onReject?: (message: string) => void;
}

function Field({ f, ctx }: { f: FormField; ctx: Ctx }) {
  if (f.kind === "dropzone") return <Dropzone field={f} onReject={ctx.onReject ?? (() => undefined)} />;
  if (f.kind === "hidden") return <input type="hidden" id={f.id} name={f.id} value={ctx.values[f.id] ?? f.value} readOnly />;
  const hidden = !isVisible(f.showWhen, ctx.values);
  const common = { id: f.id, name: f.id, required: f.required, autoComplete: f.autoComplete, placeholder: f.placeholder };
  let control;
  if (f.kind === "select") {
    control = (
      <select id={f.id} name={f.id} required={f.required} value={ctx.values[f.id] ?? ""} onChange={(e) => ctx.setValue(f.id, e.target.value)}>
        {f.emptyLabel !== undefined && <option value="">{f.emptyLabel}</option>}
        {resolveOptions(f, ctx.options).map((o) => <option key={o}>{o}</option>)}
      </select>
    );
  } else if (f.kind === "textarea") {
    control = <textarea {...common} value={ctx.values[f.id] ?? ""} onChange={(e) => ctx.setValue(f.id, e.target.value)} />;
  } else if (f.kind === "file") {
    control = <input id={f.id} name={f.id} type="file" multiple />;
  } else {
    control = <input {...common} type={f.kind === "text" ? undefined : f.kind} value={ctx.values[f.id] ?? ""} onChange={(e) => ctx.setValue(f.id, e.target.value)} />;
  }
  return (
    <div className={f.full ? "field full" : "field"} id={f.wrapperId} hidden={hidden || undefined}>
      <label htmlFor={f.id}>{f.label}</label>
      {control}
      {f.help && <small>{f.help}</small>}
    </div>
  );
}

export function FormItems({ items, ctx }: { items: FormItem[]; ctx: Ctx }) {
  return (
    <>
      {items.map((it, i) => {
        if (it.kind === "heading") return <p className="gt" key={`h${i}`}>{it.text}</p>;
        if (it.kind === "field") return <Field key={it.field.id} f={it.field} ctx={ctx} />;
        return (
          <div className="cgroup" id={it.id} key={it.id} hidden={!isVisible(it.showWhen, ctx.values) || undefined}>
            <FormItems items={it.items} ctx={ctx} />
          </div>
        );
      })}
    </>
  );
}
