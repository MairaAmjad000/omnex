"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Page-level behaviour that is independent of any one block:
 *  - Lenis smooth scrolling + in-page anchor scrolling (header-aware offset)
 *  - IntersectionObserver reveal ("in" class) for [data-r], [data-mega] and .lens
 */
export function PageEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll("[data-r],[data-mega],.lens").forEach((el) => io.observe(el));

    let lenis: Lenis | null = null;
    let raf = 0;
    if (!reduce) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
        prevent: (node: Element) => !!node.closest?.(".mobile-menu"),
      });
      (window as unknown as { lenis?: Lenis }).lenis = lenis;
      const loop = (t: number) => {
        lenis?.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    const scrollToHash = (hash: string, smooth: boolean) => {
      const header = document.querySelector("header");
      if (hash === "#home" || hash === "") {
        if (lenis) lenis.scrollTo(0, { duration: 1.3 });
        else window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
        return true;
      }
      const el = document.getElementById(hash.slice(1));
      if (!el) return false;
      const pad = parseFloat(getComputedStyle(el).paddingTop) || 0;
      const offset = pad - (header?.offsetHeight ?? 0) - 16;
      if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
      else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: smooth ? "smooth" : "auto" });
      return true;
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href^='#']");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (href === "#") return;
      if (scrollToHash(href, true)) {
        e.preventDefault();
        history.pushState(null, "", href);
      }
    };
    document.addEventListener("click", onClick);

    // Deep link on arrival (e.g. /services#floors).
    const t = window.location.hash ? window.setTimeout(() => scrollToHash(window.location.hash, false), 350) : 0;

    return () => {
      window.clearTimeout(t);
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      io.disconnect();
      lenis?.destroy();
      delete (window as unknown as { lenis?: Lenis }).lenis;
    };
  }, [pathname]);

  return null;
}
