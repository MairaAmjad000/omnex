/** Heading text split into display lines (rendered with <br />). */
export type HeadingLines = string[];

export interface ImageAsset {
  src: string;
  alt: string;
  /** Tried once if `src` fails; if that fails too the image is removed. */
  fallbackSrc?: string;
  objectPosition?: string;
}

/** Values pushed into the on-page enquiry form when a call-to-action is clicked. */
export interface Prefill {
  type?: string;
  route?: string;
  loc?: string;
  cat?: string;
  /** Free-text item -> spec field ("Item: ..."). */
  item?: string;
  /** Free-text spec only (no change to enquiry type). */
  spec?: string;
  /** Item group -> spec field ("Item group: ..."). */
  group?: string;
  /** Service name -> service select / spec field. */
  svc?: string;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface Cta extends LinkItem {
  variant?: "ghost";
  prefill?: Prefill;
}

export interface SectionHeading {
  eyebrow: string;
  title: HeadingLines;
  intro?: string;
}

export interface Seo {
  title: string;
  description?: string;
}
