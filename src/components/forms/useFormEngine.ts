"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import type { FieldCondition, FormField, FormItem } from "@/types/forms";
import type { Prefill } from "@/types/common";
import type { RfqOptions } from "@/types/site";
import { onPrefill } from "@/lib/prefill";
import { submitEnquiry } from "@/lib/api/submit";

export type Status = { kind: "idle" | "ok" | "err"; message: string };

export function flattenFields(items: FormItem[]): FormField[] {
  return items.flatMap((i) => (i.kind === "field" ? [i.field] : i.kind === "group" ? flattenFields(i.items) : []));
}

export function resolveOptions(f: Extract<FormField, { kind: "select" }>, opts: RfqOptions): string[] {
  return f.optionsRef ? opts[f.optionsRef] : (f.options ?? []);
}

function initialValues(fields: FormField[], opts: RfqOptions): Record<string, string> {
  const v: Record<string, string> = {};
  for (const f of fields) {
    if (f.kind === "hidden") v[f.id] = f.value;
    else if (f.kind === "select") v[f.id] = f.emptyLabel !== undefined ? "" : (resolveOptions(f, opts)[0] ?? "");
    else if (f.kind !== "file") v[f.id] = "";
  }
  return v;
}

export function isVisible(cond: FieldCondition | undefined, values: Record<string, string>): boolean {
  if (!cond) return true;
  const met = values[cond.field] === cond.equals;
  return cond.negate ? !met : met;
}

interface EngineOptions {
  items: FormItem[];
  options: RfqOptions;
  formName: string;
  successMessage: string;
  errorMessage: string;
  /** Extra mapping of an incoming prefill onto values (page specific rules). */
  applyPrefill?: (p: Prefill, current: Record<string, string>) => Record<string, string>;
  initial?: Record<string, string>;
}

/** Controlled-state engine shared by every enquiry form: values, conditional fields, prefill, submit. */
export function useFormEngine({ items, options, formName, successMessage, errorMessage, applyPrefill, initial }: EngineOptions) {
  const fields = useMemo(() => flattenFields(items), [items]);
  const [values, setValues] = useState<Record<string, string>>(() => ({ ...initialValues(fields, options), ...initial }));
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const [busy, setBusy] = useState(false);

  const setValue = useCallback((id: string, value: string) => setValues((v) => ({ ...v, [id]: value })), []);

  useEffect(
    () =>
      onPrefill((p) => {
        setValues((cur) => (applyPrefill ? applyPrefill(p, cur) : defaultPrefill(p, cur, fields, options)));
      }),
    [applyPrefill, fields, options],
  );

  const reset = useCallback(() => setValues(initialValues(fields, options)), [fields, options]);

  const onSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>, extra?: FormData) => {
      e.preventDefault();
      const form = e.currentTarget;
      const data = new FormData(form);
      if (extra) extra.forEach((v, k) => data.append(k, v));
      setStatus({ kind: "idle", message: "" });
      if (data.get("website")) return; // honeypot
      setBusy(true);
      try {
        await submitEnquiry(formName, data);
        setStatus({ kind: "ok", message: successMessage });
        reset();
        form.reset();
      } catch {
        setStatus({ kind: "err", message: errorMessage });
      } finally {
        setBusy(false);
      }
    },
    [errorMessage, formName, reset, successMessage],
  );

  return { values, setValue, status, busy, onSubmit, fields };
}

/** Default mapping, mirrors the original site's prefill behaviour. */
export function defaultPrefill(p: Prefill, cur: Record<string, string>, fields: FormField[], options: RfqOptions): Record<string, string> {
  const next = { ...cur };
  const has = (id: string) => fields.some((f) => f.id === id);
  if (has("type")) {
    if (p.route) next.type = p.route;
    else if (p.type) next.type = p.type;
    else if (p.item || p.cat) next.type = "Trading & Supplies";
  }
  if (p.loc && has("location")) next.location = p.loc;
  if (has("category")) next.category = p.cat ?? "";
  if (p.svc) {
    const svc = fields.find((f) => f.id === "service" && f.kind === "select");
    if (svc && svc.kind === "select" && resolveOptions(svc, options).includes(p.svc)) next.service = p.svc;
    else if (has("spec") && !next.spec?.trim()) next.spec = `Service category: ${p.svc}\n`;
  }
  if (has("spec")) {
    if (p.item && (!next.spec?.trim() || /^Item: /.test(next.spec))) next.spec = `Item: ${p.item}\n`;
    if (p.group && !next.spec?.trim()) next.spec = `Item group: ${p.group}\n`;
    if (p.spec && (!next.spec?.trim() || /^Item: /.test(next.spec))) next.spec = `Item: ${p.spec}\n`;
  }
  return next;
}
