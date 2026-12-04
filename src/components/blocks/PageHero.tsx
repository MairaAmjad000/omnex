import { Fragment } from "react";
import type { PageHeroBlock } from "@/types/blocks";
import { cssVars } from "@/lib/css";
import { CtaLink } from "@/components/ui/CtaLink";
import { SplitHeading } from "@/components/ui/SplitHeading";
import Link from "next/link";

export function PageHero({ block }: { block: PageHeroBlock }) {
  return (
    <section className="hero hero-rework sub-rework">
      <div className="hero-photo" style={cssVars({ "--hero-img": `url('${block.image}')` })} aria-hidden="true" />
      <div className="hero-wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="crumb">
              {block.crumbs.map((c, i) => (
                <Fragment key={c.label}>
                  {i > 0 && " / "}
                  {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
                </Fragment>
              ))}
            </div>
            {block.eyebrow && <div className="tag">{block.eyebrow}</div>}
            <SplitHeading lines={block.titleLines} />
            <p className="hero-desc">{block.description}</p>
            <div className="hero-cta">
              {block.ctas.map((c) => (
                <CtaLink key={c.label} className={c.variant === "ghost" ? "btn ghost" : "btn"} href={c.href} prefill={c.prefill}>
                  {c.label}
                </CtaLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
