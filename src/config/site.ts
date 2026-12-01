// Single source of truth for ClaimARC marketing site navigation + metadata.

import { Banknote, FileStack, RefreshCw, Scale, type LucideIcon } from "lucide-react";

export const SITE_URL = "https://www.claimarc.com";

export const COMPANY = {
  name: "ClaimARC",
  legal: "Retrieve Remit, LLC",
  tagline: "Get paid in 1 business day.",
  arc: "Acceleration · Receivables · Contracts",
  email: "info@claimarc.com",
};

export interface NavItem {
  label: string;
  to: string;
}

export interface ServiceNavItem extends NavItem {
  /** Short benefit line shown under the service name in the mega-menu. */
  blurb: string;
  /** Color token used for the icon background and accent stripe. */
  accent: string;
  icon: LucideIcon;
}

// Primary services — Acceleration leads; the others feed it.
// URL path /eob-conversion preserved to avoid breaking inbound links and SEO.
export const services: ServiceNavItem[] = [
  {
    label: "Claims Accelerator",
    to: "/accelerator",
    blurb: "Get paid in 1 business day, priced by AI per claim.",
    accent: "var(--lime)",
    icon: Banknote,
  },
  {
    label: "Claim to Cash Conversion",
    to: "/eob-conversion",
    blurb: "Paper EOBs become clean 835s — 99.7% accuracy.",
    accent: "var(--arc-2)",
    icon: FileStack,
  },
  {
    label: "ERA Processing",
    to: "/era-processing",
    blurb: "Electronic remittance normalized across every payer.",
    accent: "var(--arc-3)",
    icon: RefreshCw,
  },
  {
    label: "Contract Intelligence",
    to: "/contract-intelligence",
    blurb: "Benchmark payer contracts against real market rates.",
    accent: "var(--arc-1)",
    icon: Scale,
  },
];

// Medical header, left to right: Services ▾ · Pricing · Resources ▾ · Why ClaimARC · Our Story
export const resourcesNav: NavItem[] = [
  { label: "Insights", to: "/insights" },
  { label: "Use Cases", to: "/use-cases" },
  { label: "Calculator", to: "/calculator" },
  { label: "FAQ", to: "/faq" },
];

export const pricingNav: NavItem = { label: "Pricing", to: "/pricing" };

export const primaryNav: NavItem[] = [
  { label: "Why ClaimARC", to: "/why-claimarc" },
  { label: "Our Story", to: "/our-story" },
];

/** Free parallel run wording — the same offer on medical and dental. */
export const PARALLEL_RUN =
  "ClaimARC runs beside your current process at no cost. For EOB and correspondence conversion, that includes up to 3 rounds of testing to perfect your business rules and file transfers. Most clients need 1 or 2.";

export const compliance = [
  "SOC 2 Type II",
  "HIPAA Compliant",
  "Patent Pending",
];

/* ------------------------------------------------------------------ Dental
 * Dental side of the site. The side is derived from
 * `pathname.startsWith("/dental")`. Medical config above is unchanged. */

export const VERTICAL_STORAGE_KEY = "claimarc-vertical";

export const dentalServices: NavItem[] = [
  { label: "Claim to Cash Conversion", to: "/dental/eob-conversion" },
  { label: "ERA Processing", to: "/dental/era-processing" },
  { label: "Claims Accelerator", to: "/dental/accelerator" },
];

export const dentalCalculators: NavItem[] = [
  { label: "Savings Calculator", to: "/dental/calculator" },
  { label: "Paper Workload Calculator", to: "/dental/paper-calculator" },
];

export type DentalNavEntry =
  | { kind: "link"; label: string; to: string }
  | { kind: "menu"; label: string; items: NavItem[] };

export const dentalNav: DentalNavEntry[] = [
  { kind: "link", label: "Home", to: "/dental" },
  { kind: "menu", label: "Services", items: dentalServices },
  { kind: "menu", label: "Calculators", items: dentalCalculators },
  { kind: "link", label: "Use Cases", to: "/dental/use-cases" },
  { kind: "link", label: "Pricing", to: "/dental/pricing" },
  { kind: "link", label: "Insights", to: "/dental/insights" },
  { kind: "link", label: "Why ClaimARC", to: "/dental/why-claimarc" },
];

export const dentalFooter: { title: string; links: (NavItem & { external?: boolean })[] }[] = [
  {
    title: "Services",
    links: [...dentalServices, { label: "Pricing", to: "/dental/pricing" }],
  },
  {
    title: "Resources",
    links: [
      ...dentalCalculators,
      { label: "Use Cases", to: "/dental/use-cases" },
      { label: "Insights", to: "/dental/insights" },
      { label: "Onboarding", to: "/dental/onboarding" },
      { label: "FAQ", to: "/dental/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Why ClaimARC", to: "/dental/why-claimarc" },
      { label: "Contact", to: "/contact?vertical=dental" },
      { label: "Our Story", to: "/our-story" },
      { label: "Switch to Medical", to: "/medical" },
      { label: "Choose a side", to: "/" },
    ],
  },
];

/** Contact link that tags the lead as dental. */
export const DENTAL_CONTACT = "/contact?vertical=dental";
