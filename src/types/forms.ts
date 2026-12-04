export interface FieldCondition {
  field: string;
  equals: string;
  /** Show when the condition is NOT met. */
  negate?: boolean;
}

interface FieldBase {
  id: string;
  label: string;
  required?: boolean;
  full?: boolean;
  autoComplete?: string;
  placeholder?: string;
  help?: string;
  /** Wrapper element id (used by CSS / legacy hooks). */
  wrapperId?: string;
  showWhen?: FieldCondition;
}

export type FormField =
  | (FieldBase & { kind: "text" | "email" | "tel" | "date" })
  | (FieldBase & { kind: "textarea" })
  | (FieldBase & { kind: "file" })
  | (FieldBase & {
      kind: "select";
      /** Label of the empty first option. */
      emptyLabel?: string;
      options?: string[];
      /** Take options from the shared site-wide lists instead. */
      optionsRef?: "locations" | "enquiryTypes" | "productCategories";
    })
  | (FieldBase & { kind: "dropzone"; title: string; hint: string; accept: string })
  | (FieldBase & { kind: "hidden"; value: string });

export type FormItem =
  | { kind: "heading"; text: string }
  | { kind: "field"; field: FormField }
  | { kind: "group"; id: string; showWhen: FieldCondition; items: FormItem[] };

export interface EnquiryFormConfig {
  items: FormItem[];
  consent: string;
  submitLabel: string;
  successMessage: string;
  errorMessage: string;
  /** Logical form name sent to the API (rfq, contact, ...). */
  formName: string;
  /** Pre-select the service <select> from the page's primary service. */
  defaultService?: string;
}

export interface RfqPageFormConfig {
  formName: string;
  typeLegend: string;
  types: { value: string; title: string; text: string; span: 2 | 3 }[];
  /** Remaining fieldsets, rendered in order. */
  fieldsets: { legend: string; items: FormItem[] }[];
  consent: string;
  submitLabel: string;
  hint: string;
  successMessage: string;
  errorMessage: string;
}
