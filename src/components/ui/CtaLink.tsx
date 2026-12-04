"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Prefill } from "@/types/common";
import { emitPrefill, prefillDataAttrs } from "@/lib/prefill";

interface Props {
  href: string;
  className?: string;
  prefill?: Prefill;
  children: ReactNode;
  style?: CSSProperties;
  "data-r"?: string;
  ariaLabel?: string;
  onMouseEnter?: () => void;
  onFocus?: () => void;
}

const isInternalRoute = (href: string) => href.startsWith("/");

/** Anchor/Link that can push values into the page's enquiry form before navigating. */
export function CtaLink({ href, className, prefill, children, style, ariaLabel, onMouseEnter, onFocus, ...rest }: Props) {
  const onClick = () => {
    if (prefill) emitPrefill(prefill);
  };
  const attrs = { ...prefillDataAttrs(prefill), ...(rest["data-r"] !== undefined ? { "data-r": rest["data-r"] } : {}) };
  if (isInternalRoute(href)) {
    return (
      <Link href={href} className={className} style={style} onClick={onClick} onMouseEnter={onMouseEnter} onFocus={onFocus} aria-label={ariaLabel} {...attrs}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} style={style} onClick={onClick} onMouseEnter={onMouseEnter} onFocus={onFocus} aria-label={ariaLabel} {...attrs}>
      {children}
    </a>
  );
}
