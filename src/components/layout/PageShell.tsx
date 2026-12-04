import type { ReactNode } from "react";
import type { PageKey } from "@/types/pages";
import type { SiteSettings } from "@/types/site";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { PageEffects } from "@/components/effects/PageEffects";

/**
 * Wraps every page. `data-page` scopes the page-specific stylesheets
 * (see src/styles/README.md).
 */
export function PageShell({
  pageKey, site, main, afterMain,
}: {
  pageKey: PageKey;
  site: SiteSettings;
  main: ReactNode;
  afterMain?: ReactNode;
}) {
  return (
    <div data-page={pageKey}>
      <Header site={site} />
      <main id="home">{main}</main>
      {afterMain}
      <Footer site={site} />
      <PageEffects />
    </div>
  );
}
