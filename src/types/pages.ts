import type { Seo } from "./common";
import type { Block } from "./blocks";

/** Stable identifier used for CSS scoping (`[data-page]`) and API lookup. */
export type PageKey =
  | "home" | "about" | "products" | "category" | "services-hub" | "service"
  | "sourcing" | "industries" | "projects" | "rfq" | "contact";

export interface CmsPage {
  key: PageKey;
  /** URL slug within its collection (e.g. "floors" for /services/floors). */
  slug: string;
  path: string;
  seo: Seo;
  blocks: Block[];
}
