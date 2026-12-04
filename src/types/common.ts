/** Heading text split into display lines (rendered with <br />). */
export type HeadingLines = string[];

/**
 * An icon delivered by the admin panel. Accepted forms:
 *  - inner SVG markup on a 24x24 grid, e.g. '<path d="..." />'  (legacy / icon library)
 *  - an image URL (png, svg, webp, jpg, avif, gif...), absolute, protocol-relative, root-relative or data:image
 *  - an object `{ src, alt?, tint? }` when the editor needs alt text or wants the original colours kept
 */
export interface IconAsset {
  src: string;
  alt?: string;
  /** Default true: the image is used as a shape and takes the icon's CSS colour (incl. hover colour). false keeps the file's own colours. */
  tint?: boolean;
  /**
   * Padding (in 24-grid units, 0-8) between the file's edge and the glyph. Default 0: the file maps 1:1 onto the
   * same 24x24 box as the library icons. Use ~3 for tightly-cropped images so they match the library's visual size.
   */
  inset?: number;
}
export type IconSource = string | IconAsset;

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
