"use client";

import type { EnquiryFormConfig } from "@/types/forms";
import type { RfqOptions } from "@/types/site";
import { FormItems } from "./FormItems";
import { useFormEngine } from "./useFormEngine";

/** Schema-driven enquiry form (RFQ, service enquiry, contact message). */
export function EnquiryForm({ config, options }: { config: EnquiryFormConfig; options: RfqOptions }) {
  const { values, setValue, status, busy, onSubmit } = useFormEngine({
    items: config.items,
    options,
    formName: config.formName,
    successMessage: config.successMessage,
    errorMessage: config.errorMessage,
  });

  return (
    <form className="form" id="rfq-form" data-r="" data-endpoint="" onSubmit={onSubmit}>
      <FormItems items={config.items} ctx={{ values, setValue, options }} />
      <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="consent">
        <input type="checkbox" required /> {config.consent}
      </label>
      <button className="submit" type="submit" disabled={busy}>{config.submitLabel}</button>
      <p className={status.kind === "err" ? "ok err" : "ok"} id="ok" role="status" hidden={status.kind === "idle"}>
        {status.message}
      </p>
    </form>
  );
}
