import type { Cta, HeadingLines, IconSource, ImageAsset, LinkItem, Prefill, SectionHeading } from "./common";
import type { EnquiryFormConfig, RfqPageFormConfig } from "./forms";

/** Every block may carry the DOM id used for in-page anchors. */
interface BlockBase {
  id?: string;
  /** Extra CSS classes the editor can attach to the <section> (design variants). */
  className?: string;
}

/* ---------------------------------------------------------------- heroes */

export interface HomeHeroBlock extends BlockBase {
  type: "home-hero";
  slides: string[];
  titleLines: { text: string; accent?: boolean }[];
  description: string;
  ctas: Cta[];
  altText: string;
  altLink: LinkItem;
  trust: { icon: IconSource; lines: string[] }[];
}

export interface PageHeroBlock extends BlockBase {
  type: "page-hero";
  image: string;
  crumbs: { label: string; href?: string }[];
  eyebrow?: string;
  titleLines: string[];
  description: string;
  ctas: Cta[];
}

export interface TickerBlock extends BlockBase {
  type: "ticker";
  items: string[];
}

/* ------------------------------------------------------- generic sections */

export interface InfoCardsBlock extends BlockBase {
  type: "info-cards";
  heading: SectionHeading;
  cards: { title: string; text: string }[];
}

export interface CardGridItem {
  title: string;
  text: string;
  image: ImageAsset;
  href: string;
  actionLabel: string;
  prefill?: Prefill;
}
export interface CardGridBlock extends BlockBase {
  type: "card-grid";
  heading: SectionHeading;
  items: CardGridItem[];
  note?: { text: string; link: Cta };
}

export interface RowItem {
  label: string;
  value: string;
  /** Muted italic sub-text appended inside the value (placeholders). */
  placeholder?: string;
  href?: string;
  full?: boolean;
}
export interface RowListBlock extends BlockBase {
  type: "row-list";
  heading: SectionHeading;
  rows: RowItem[];
}

export interface ProcessStepsBlock extends BlockBase {
  type: "process-steps";
  eyebrow: string;
  title: HeadingLines;
  text: string;
  cta: Cta;
  steps: { title: string; text: string }[];
}

export interface ChipsBlock extends BlockBase {
  type: "chips";
  heading: SectionHeading;
  chips: LinkItem[];
}

export interface EvidenceGridBlock extends BlockBase {
  type: "evidence-grid";
  heading: SectionHeading;
  cards: { title: string; status: string }[];
  cta?: Cta;
}

export interface LensesBlock extends BlockBase {
  type: "lenses";
  heading: SectionHeading;
  items: { letter: string; title: string; text: string; image: ImageAsset }[];
  cta: Cta;
}

export interface RelatedBoxItem {
  tag: string;
  title: string;
  links: LinkItem[];
  /** Optional photo header (About page variant). */
  image?: ImageAsset;
}
export interface RelatedBlock extends BlockBase {
  type: "related";
  heading: SectionHeading;
  boxes: RelatedBoxItem[];
  /** Markup flavour of the link rows. */
  linkStyle: "plain" | "span" | "list";
  note?: string;
}

export interface BoundariesBlock extends BlockBase {
  type: "boundaries";
  heading: SectionHeading;
  layers: { band: string; label: string; title: string; text: string }[];
}

export interface CtaBandBlock extends BlockBase {
  type: "cta-band";
  title: string;
  text: string;
  actions: Cta[];
}

export interface ExpectationsBlock extends BlockBase {
  type: "expectations";
  eyebrow: string;
  title: HeadingLines;
  text: string;
  cta: Cta;
  items: { title: string; text: string }[];
}

export interface IconCardsBlock extends BlockBase {
  type: "icon-cards";
  heading: SectionHeading;
  /** Class list of the card grid element (e.g. "sc" or "sc sc4"). */
  gridClassName: string;
  items: { icon: IconSource; title: string; text: string }[];
}

/* --------------------------------------------------------------- home */

export interface CapabilitiesBlock extends BlockBase {
  type: "capabilities";
  heading: SectionHeading;
  items: {
    label: string;
    background: string;
    foreground: string;
    title: string;
    text: string;
    tags: string[];
    image: ImageAsset;
    /** Large image shown in the pinned plate while this item is active. */
    plateImage: ImageAsset;
    actions: (Cta & { gap?: boolean })[];
  }[];
}

export interface ServiceSelectorBlock extends BlockBase {
  type: "service-selector";
  /** Labels for the prev/next arrow buttons. */
  stepLabels: { previous: string; next: string };
  listLabel: string;
  eyebrow: string;
  title: HeadingLines;
  intro: string;
  cta: Cta;
  services: { key: string; title: string; text: string; bullets: string[]; image: string; fallbacks?: string[] }[];
}

export interface RouteAccordionBlock extends BlockBase {
  type: "route-accordion";
  heading: SectionHeading;
  routes: { title: string; text: string; cta: string; href: string; image: ImageAsset; prefill: Prefill }[];
}

export interface ProjectsCarouselBlock extends BlockBase {
  type: "projects-carousel";
  heading: SectionHeading;
  projects: { year: string; title: string; text: string; image: ImageAsset; tall?: boolean; tags: string[]; href: string; ctaLabel: string }[];
  cta?: LinkItem;
}

export interface ContactBlock extends BlockBase {
  type: "contact";
  eyebrow: string;
  title: string;
  text: string;
  cta: LinkItem;
  channels: { label: string; text: string; placeholder?: boolean }[];
  mapNote: string;
}

/* -------------------------------------------------------------- forms */

export interface EnquiryBlock extends BlockBase {
  type: "enquiry";
  eyebrow: string;
  title: HeadingLines;
  text: string;
  steps: { title: string; text: string }[];
  image?: ImageAsset & { caption: string };
  note?: { text: string; link: LinkItem };
  form: EnquiryFormConfig;
}

export interface RfqPageBlock extends BlockBase {
  type: "rfq-page";
  eyebrow: string;
  title: HeadingLines;
  checklist: string[];
  steps: { title: string; text: string }[];
  notice: { title: string; text: string };
  contactNote: { text: string; link: LinkItem };
  form: RfqPageFormConfig;
}

/* -------------------------------------------------------------- about */

export interface AboutIntroBlock extends BlockBase {
  type: "about-intro";
  eyebrow: string;
  lead: { before: string; strong: string };
  sub: string;
  images: ImageAsset[];
}
export interface AboutProfileBlock extends BlockBase {
  type: "about-profile";
  items: { term: string; detail: string }[];
}
export interface AboutStandardsBlock extends BlockBase {
  type: "about-standards";
  heading: SectionHeading;
  yes: { title: string; items: string[] };
  no: { title: string; items: string[] };
}
export interface AboutRoutesBlock extends BlockBase {
  type: "about-routes";
  heading: SectionHeading;
  routes: { image: ImageAsset; title: string; text: string; bullets: string[]; link: LinkItem }[];
}
export interface AboutDocumentsBlock extends BlockBase {
  type: "about-documents";
  eyebrow: string;
  title: HeadingLines;
  text: string;
  groups: {
    title: string;
    docs: { title: string; meta: string; status?: { label: string; tone: string }; downloadLabel: string; fileName: string; fileType: string; fileUrl?: string }[];
  }[];
}

/* ----------------------------------------------------------- category */

export interface SpecGroupsBlock extends BlockBase {
  type: "spec-groups";
  heading: SectionHeading;
  groups: { title: string; items: { label: string; example: string }[] }[];
  cta: Cta;
}

/* ------------------------------------------------------------ contact */

export interface ContactDirectoryBlock extends BlockBase {
  type: "contact-directory";
  eyebrow: string;
  title: HeadingLines;
  text: string;
  rfqCard: { kicker: string; title: string; text: string; cta: LinkItem };
  channels: { icon: IconSource; label: string; value: string }[];
}
export interface VisitMapBlock extends BlockBase {
  type: "visit-map";
  heading: SectionHeading;
  mapSvg: string;
  mapTitle: string;
  embedUrl: string;
  embedTitle: string;
  card: { kicker: string; title: string; rows: { icon: IconSource; label: string; value: string }[] };
  steps: { icon: IconSource; title: string; text: string }[];
}

/* --------------------------------------------------------- industries */

export interface IndustryPathwaysBlock extends BlockBase {
  type: "industry-pathways";
  heading: SectionHeading;
  sectors: {
    image: ImageAsset;
    title: string;
    products: LinkItem[];
    services: LinkItem[];
    cta: LinkItem;
  }[];
}

/* ------------------------------------------------------ services hub */

export interface ServiceShowcaseBlock extends BlockBase {
  type: "service-showcase";
  heading: SectionHeading;
  introLink: LinkItem & { after: string };
  services: {
    id: string;
    icon: IconSource;
    navLabel: string;
    title: string;
    text: string;
    image: ImageAsset;
    bullets: string[];
    enquire: Cta;
    view: LinkItem;
    reverse?: boolean;
  }[];
}
export interface PairsBlock extends BlockBase {
  type: "pairs";
  heading: SectionHeading;
  pairs: { left: string; right: string; href: string }[];
}

/* ----------------------------------------------------------- sourcing */

export interface PathwayTabsBlock extends BlockBase {
  type: "pathway-tabs";
  heading: SectionHeading;
  ariaLabel: string;
  pathways: {
    title: string;
    summary: string;
    text: string;
    image: ImageAsset;
    details: { term: string; detail: string; wide?: boolean }[];
    cta: Cta;
  }[];
}

/* ----------------------------------------------------------- projects */

export interface EngageLanesBlock extends BlockBase {
  type: "engage-lanes";
  heading: SectionHeading;
  requirement: { label: string; text: string };
  lanes: { tone: "core" | "partner" | "valid"; title: string; text: string; links: { label: string; text: string; href: string }[] }[];
}

/* ----------------------------------------------------------- products */

export interface CatalogItem {
  label: string;
  /** Inner SVG markup (24x24 grid) or an image URL / asset from the admin panel. */
  icon: IconSource;
}
export interface CatalogCategory {
  /** URL-safe id, used for deep links (/products#electrical). */
  id: string;
  title: string;
  /** Industry option values this category is relevant to. */
  industries: string[];
  keywords: string;
  tileImage: ImageAsset;
  detailImage: ImageAsset;
  /** Optional regulatory caveat shown under the title. */
  flag?: string;
  /** Link to the full category page, when one is published. */
  detailLink?: LinkItem;
  summary: string;
  relatedServices: LinkItem[];
  groups: { title: string; items: CatalogItem[] }[];
}
export interface CatalogLabels {
  tileAction: string;
  panelCategories: string;
  panelResults: string;
  panelNoResults: string;
  panelNoCategories: string;
  noMatching: string;
  resultsIn: string;
  showAll: string;
  clear: string;
  previous: string;
  next: string;
  rfq: string;
}
export interface ProductCatalogBlock extends BlockBase {
  type: "product-catalog";
  heading: SectionHeading;
  search: { label: string; placeholder: string };
  industryFilter: { label: string; allLabel: string; options: { value: string; label: string }[] };
  labels: CatalogLabels;
  categories: CatalogCategory[];
  emptyState: { title: string; text: string; cta: string };
  note: string;
}
export interface RouteCardsBlock extends BlockBase {
  type: "route-cards";
  heading: SectionHeading;
  cards: { title: string; text: string; cta: string; href: string; prefill: Prefill }[];
}

export type Block =
  | HomeHeroBlock | PageHeroBlock | TickerBlock | InfoCardsBlock | CardGridBlock | RowListBlock
  | ProcessStepsBlock | ChipsBlock | EvidenceGridBlock | LensesBlock | RelatedBlock | BoundariesBlock
  | CtaBandBlock | ExpectationsBlock | IconCardsBlock | CapabilitiesBlock | ServiceSelectorBlock
  | RouteAccordionBlock | ProjectsCarouselBlock | ContactBlock | EnquiryBlock | RfqPageBlock
  | AboutIntroBlock | AboutProfileBlock | AboutStandardsBlock | AboutRoutesBlock | AboutDocumentsBlock
  | SpecGroupsBlock | ContactDirectoryBlock | VisitMapBlock | IndustryPathwaysBlock
  | ServiceShowcaseBlock | PairsBlock | PathwayTabsBlock | EngageLanesBlock | ProductCatalogBlock
  | RouteCardsBlock;

export type BlockType = Block["type"];
