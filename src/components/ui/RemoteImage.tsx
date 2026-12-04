"use client";

import { useCallback, useState } from "react";
import type { ImgHTMLAttributes } from "react";

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "onError"> {
  src: string;
  fallbackSrc?: string;
  /** Additional fallbacks tried in order after `fallbackSrc`. */
  fallbackChain?: string[];
}

/**
 * <img> for editor-supplied remote URLs. On failure it swaps to `fallbackSrc` once,
 * then removes itself (matching the original site's behaviour).
 */
export function RemoteImage({ src, fallbackSrc, fallbackChain, alt = "", ...rest }: Props) {
  const [current, setCurrent] = useState(src);
  const [failed, setFailed] = useState(false);

  const handleError = useCallback(() => {
    const chain = [src, ...(fallbackSrc ? [fallbackSrc] : []), ...(fallbackChain ?? [])];
    const next = chain[chain.indexOf(current) + 1];
    if (next) setCurrent(next);
    else setFailed(true);
  }, [current, fallbackChain, fallbackSrc, src]);

  // Covers images that errored before hydration attached the handler.
  const ref = useCallback(
    (el: HTMLImageElement | null) => {
      if (el && el.complete && el.naturalWidth === 0 && el.currentSrc) handleError();
    },
    [handleError],
  );

  if (failed) return null;
  return (
    <img
      ref={ref}
      src={current}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={handleError}
      {...rest}
    />
  );
}
