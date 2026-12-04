import { useId } from "react";
import type { CSSProperties, SVGProps } from "react";
import type { IconSource } from "@/types/common";

/** The icon canvas. Admin images map 1:1 onto it (library glyphs already include their own padding). */
const GRID = 24;

const URL_RE = /^(?:https?:)?\/\/|^\/(?!\/)|^\.{0,2}\/|^data:image\//i;

export type IconKind = "markup" | "image" | "text";

/** "markup" = inner SVG, "image" = URL/asset from the admin panel, "text" = a plain glyph such as "◇". */
export function iconKind(icon: IconSource): IconKind {
  if (typeof icon !== "string") return "image";
  const v = icon.trim();
  if (v.startsWith("<")) return "markup";
  return URL_RE.test(v) || /\.(png|svg|webp|jpe?g|avif|gif|ico)(\?.*)?$/i.test(v) ? "image" : "text";
}

type SvgExtra = Omit<SVGProps<SVGSVGElement>, "viewBox" | "dangerouslySetInnerHTML" | "children">;

interface Props extends SvgExtra {
  icon: IconSource;
  /** Decorative icon: hidden from assistive tech. */
  hidden?: boolean;
}

/**
 * Renders an icon as an <svg viewBox="0 0 24 24">, whatever the source. Because the root element is always
 * the same <svg>, every existing size / colour / hover / transform rule in the stylesheets applies unchanged.
 *
 * Image sources are drawn as an alpha mask filled with the inherited `stroke` colour, so they follow the
 * exact same colour and hover transitions as inline SVG icons (png, svg, webp... all work).
 * With `tint: false` the file is drawn as-is, keeping its own colours (size and transform hovers still apply).
 */
export function Icon({ icon, hidden, ...svgProps }: Props) {
  const maskId = `icm-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const kind = iconKind(icon);

  if (kind === "text") return null;

  const a11y = hidden ? { "aria-hidden": "true" as const } : {};

  if (kind === "markup") {
    return <svg viewBox="0 0 24 24" {...a11y} {...svgProps} dangerouslySetInnerHTML={{ __html: icon as string }} />;
  }

  const asset = typeof icon === "string" ? { src: icon.trim() } : icon;
  const tint = !("tint" in asset) || asset.tint !== false;
  const alt = "alt" in asset ? asset.alt : undefined;
  const inset = "inset" in asset && typeof asset.inset === "number" ? Math.min(8, Math.max(0, asset.inset)) : 0;
  const label = !hidden && alt ? { role: "img" as const, "aria-label": alt } : { "aria-hidden": "true" as const };
  const image = (
    <image
      href={asset.src}
      x={inset}
      y={inset}
      width={GRID - inset * 2}
      height={GRID - inset * 2}
      preserveAspectRatio="xMidYMid meet"
    />
  );

  if (!tint) {
    return (
      <svg viewBox="0 0 24 24" data-icon="image" {...label} {...svgProps}>
        {image}
      </svg>
    );
  }

  const maskStyle: CSSProperties = { maskType: "alpha" };
  return (
    // fill/stroke attributes are only fallbacks: any stylesheet rule on the <svg> wins and is inherited by the path.
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" data-icon="image" {...label} {...svgProps}>
      <mask id={maskId} maskUnits="userSpaceOnUse" x={0} y={0} width={GRID} height={GRID} style={maskStyle}>
        {image}
      </mask>
      {/* A 24px-wide line covers the whole grid; its colour is the svg's stroke, so hover colours just work. */}
      <path d={`M0 ${GRID / 2}H${GRID}`} strokeWidth={GRID} strokeLinecap="butt" mask={`url(#${maskId})`} />
    </svg>
  );
}
