import type { CmsPage } from "@/types/pages";
import type { SiteSettings } from "@/types/site";
import site from "./site.json";
import home from "./pages/home.json";
import about from "./pages/about.json";
import products from "./pages/products.json";
import category from "./pages/category-protective-coatings.json";
import servicesHub from "./pages/services-hub.json";
import coatings from "./pages/service-coatings.json";
import floors from "./pages/service-floors.json";
import safety from "./pages/service-safety.json";
import prepare from "./pages/service-prepare.json";
import protect from "./pages/service-protect.json";
import facility from "./pages/service-facility.json";
import systems from "./pages/service-systems.json";
import sourcing from "./pages/sourcing.json";
import industries from "./pages/industries.json";
import projects from "./pages/projects.json";
import rfq from "./pages/rfq.json";
import contact from "./pages/contact.json";

/**
 * Stand-in for the admin panel's database. The JSON files here are exactly the documents the
 * real CMS API is expected to return, so swapping to a live API needs no component changes.
 * (JSON modules are widened by TypeScript; the cast is the contract boundary.)
 */
const pageDocs = [
  home, about, products, category, servicesHub, coatings, floors, safety, prepare, protect, facility, systems,
  sourcing, industries, projects, rfq, contact,
] as unknown as CmsPage[];

export const mockSite = site as unknown as SiteSettings;
export const mockPages: Record<string, CmsPage> = Object.fromEntries(pageDocs.map((p) => [p.path, p]));
