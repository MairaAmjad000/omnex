import type { LinkItem } from "./common";

/** Shared option lists reused by every enquiry form. */
export interface RfqOptions {
  locations: string[];
  enquiryTypes: string[];
  productCategories: string[];
}

export interface SiteSettings {
  name: string;
  logo: { src: string; alt: string; width: number; height: number };
  /** Primary navigation (desktop + mobile). */
  navigation: LinkItem[];
  headerCta: LinkItem;
  footer: {
    about: string;
    columns: { title: string; links: LinkItem[] }[];
    cta: { lines: string[]; href: string };
    wordmark: string;
    copyright: string;
    note: string;
    timezoneLabel: string;
    timezone: string;
  };
  rfqOptions: RfqOptions;
}
