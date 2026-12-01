import { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { SavingsInputs } from "@/components/dental/model";

/* ------------------------------------------------------------------ Sources
 * Neutral, verified sources. URLs must stay exactly as given. */

export type SourceKey =
  | "caqh"
  | "caqh24"
  | "payscale"
  | "cms"
  | "hpiDso"
  | "hpiWork"
  | "hpiMcd"
  | "hpiEcon"
  | "hpiStaff"
  | "fl"
  | "tx";

export const SRC: Record<SourceKey, { name: string; url: string }> = {
  caqh: {
    name: "CAQH Index, 2025 Executive Report",
    url: "https://index.caqh.org/hubfs/Index/CAQH_IndexReport_2025_Executive%20Report_v6.pdf",
  },
  caqh24: {
    name: "CAQH Index, 2024 (calendar-year 2023 data): dental provider cost and time per transaction, manual vs. electronic, pp. 52 and 67",
    url: "https://www.caqh.org/hubfs/Index/2024%20Index%20Report/CAQH_IndexReport_2024_FINAL.pdf",
  },
  payscale: {
    name: "PayScale, Dental Insurance Biller Hourly Pay, 2026 (average $21.41/hr, 35 salary profiles, updated Sep 2, 2026)",
    url: "https://www.payscale.com/research/US/Job=Dental_Insurance_Biller/Hourly_Rate",
  },
  cms: {
    name: "CMS National Health Expenditure Highlights, 2024",
    url: "https://www.cms.gov/files/document/highlights.pdf",
  },
  hpiDso: {
    name: "ADA Health Policy Institute, Practice Modalities Among U.S. Dentists, 2025",
    url: "https://www.ada.org/resources/research/health-policy-institute/dental-practice-research/practice-modalities-among-us-dentists",
  },
  hpiWork: {
    name: "ADA Health Policy Institute, Dentist Workforce, 2025",
    url: "https://www.ada.org/resources/research/health-policy-institute/dentist-workforce",
  },
  hpiMcd: {
    name: "ADA Health Policy Institute, Dental Care in Medicaid Programs, 2024",
    url: "https://www.ada.org/resources/research/health-policy-institute/coverage-access-outcomes/dental-care-in-medicaid-programs",
  },
  hpiEcon: {
    name: "ADA Health Policy Institute, Economic Outlook and Emerging Issues in Dentistry, Q4 2025",
    url: "https://www.ada.org/resources/research/health-policy-institute",
  },
  hpiStaff: {
    name: 'ADA News, "Staffing shortages top expected challenges this year," April 2025 (HPI poll)',
    url: "https://adanews.ada.org/new-dentist/2025/march/staffing-shortages-top-expected-challenges-this-year",
  },
  fl: {
    name: "Florida Statutes §627.6131 (clean claim payment deadlines; subsection 15 covers dental-only contracts)",
    url: "https://www.flsenate.gov/Laws/Statutes/2026/627.6131",
  },
  tx: {
    name: "Texas Department of Insurance, Prompt Pay guidelines (HMO and insured PPO plans)",
    url: "https://www.tdi.texas.gov/hprovider/ppguidelines.html",
  },
};

/* ---------------------------------------------------------------- Use cases */

export interface UseCase {
  key: string;
  title: string;
  profile: string;
  who: string;
  problem: string;
  doing: string[];
  m: SavingsInputs;
}

export const USE_CASES: UseCase[] = [
  {
    key: "solo",
    title: "Solo practice",
    profile: "1 dentist · 1 office · about 300 insurance claims a month",
    who: "The office manager posts payments between patients.",
    problem:
      "About 4 in 10 payments still arrive on paper. The office manager spends roughly 8 hours a week keying EOBs and chasing checks, and insurance money takes 35 days to land.",
    doing: [
      "Claim to Cash Conversion turns paper EOBs and checks into postable 835s",
      "ERA Processing posts the electronic side",
      "The Accelerator funds the claims the owner chooses, in 1 business day (target)",
    ],
    m: { claims: 300, pay: 140, hrs: 8, rate: 21, days: 35 },
  },
  {
    key: "group",
    title: "Multi-location group",
    profile: "6 offices · about 2,400 claims a month",
    who: "Each office posts its own payments; nobody sees the whole picture.",
    problem:
      "Six front desks run six posting routines. Paper and ERA land in different places, and the owner waits about 32 days on insurance cash while opening a seventh office.",
    doing: [
      "One remittance pipeline across all six offices",
      "Your posting rules applied the same way everywhere",
      "Accelerated cash for expansion and payroll, without new debt",
    ],
    m: { claims: 2400, pay: 160, hrs: 60, rate: 21, days: 32 },
  },
  {
    key: "dso",
    title: "DSO",
    profile: "45 locations · about 18,000 claims a month",
    who: "A central billing team of about 10 posts for every location.",
    problem:
      "The central team spends about 400 hours a week on posting and reconciliation, and administrative hires are hard to find. Insurance cash takes about 30 days.",
    doing: [
      "Paper, correspondence and ERA from every location in one normalized dataset",
      "Specialists handle exceptions so the team works the queue, not data entry",
      "Accelerator funding at DSO scale, priced by AI per claim",
    ],
    m: { claims: 18000, pay: 155, hrs: 400, rate: 21, days: 30 },
  },
];

/* ---------------------------------------------------------------------- FAQ */

export const FAQ: [string, string][] = [
  [
    "Does ClaimARC work with our practice management system?",
    "Very likely. We encode your posting logic, payer mappings, exception handling and adjustment codes into every 835, so it posts the way your system expects. That lets us auto-post into the systems dental groups already run. We confirm yours in the working session.",
  ],
  [
    "What about paper EOBs from small or regional payers?",
    "That's the point of Claim to Cash Conversion. Paper EOBs, checks and correspondence from any payer are indexed, categorized and converted into 835s, with specialists handling what the models can't.",
  ],
  [
    "Is the Accelerator a loan?",
    "No. There are no covenants and no new debt on your balance sheet. ClaimARC advances payment on claims you choose, priced by AI per claim.",
  ],
  [
    "What happens if a payer pays more or less than predicted?",
    "Every advance carries a bi-directional true-up. If the payer pays more than predicted, the difference comes back to you. If it pays less, the difference is taken out of future advances.",
  ],
  [
    "Can we try it before committing?",
    "Yes. ClaimARC runs against your live remittance in parallel with your current process, at no cost, until the output meets your bar.",
  ],
  [
    "Is it HIPAA compliant?",
    "Yes. ClaimARC is SOC 2 Type II and HIPAA compliant, signs a BAA, and keeps a 7-year searchable archive with a 10-year option.",
  ],
  [
    "Do you handle Medicaid dental remittance?",
    "Yes, alongside commercial payers. About 41% of U.S. dentists participate in Medicaid or CHIP, so most groups need both in one pipeline.",
  ],
  [
    "How fast is conversion?",
    "24- or 48-hour turnaround options, with 99.7% real-world field accuracy and a 98.5% contracted SLA.",
  ],
  [
    "Does this replace our billing team?",
    "No. Your team stops keying remittance and works exceptions instead. Our claims specialists handle what the models can't.",
  ],
  [
    "We have multiple locations. Is that one setup or many?",
    "One. Remittance from every office lands in one normalized pipeline, with your rules applied the same way everywhere.",
  ],
];

/* ----------------------------------------------------------------- Articles */

export interface ArticleBlock {
  h?: string;
  p: ReactNode;
}

export interface DentalArticle {
  slug: string;
  tag: string;
  title: string;
  dek: string;
  src: SourceKey[];
  body: ArticleBlock[];
}

const inlineLink = "font-semibold text-[var(--dental)] underline-offset-4 hover:underline";

export const ARTICLES: DentalArticle[] = [
  {
    slug: "dental-still-runs-on-paper",
    tag: "Paper",
    title: "Dental still runs on paper. Here's what that costs.",
    dek: "Two-thirds of dental claim payments still aren't electronic, and adoption has stalled.",
    src: ["caqh"],
    body: [
      {
        p: "Medical providers have spent a decade moving to electronic payments and remittance. Dental has not kept pace. In the CAQH Index, the industry's standard measure of administrative automation, dental health plans paid 33% of claims electronically in the latest report, against 78% in medical. For remittance advice, the document that tells you what a payment covers, the figures were 39% for dental and 87% for medical.",
      },
      {
        p: 'The trend is not closing the gap quickly. CAQH reports that dental adoption "slowed or fell across all transactions except Claim Payment." Electronic remittance stayed flat at 39%. Electronic claim status checks fell from 28% to 23%.',
      },
      {
        h: "Where the cost lands",
        p: "The dental industry spent about $6.6 billion on administrative transactions across 5.2 billion transactions, and CAQH estimates $1.9 billion in savings still available from automation. In a practice, that cost shows up as hours: someone opening mail, matching checks to claims, keying EOB lines into the practice management system, and filing the paper.",
      },
      {
        h: 'Why "go electronic" isn\'t a complete answer',
        p: "A practice can't make its payers send ERAs. Tools that only post electronic remittance leave the paper, which is still most of the volume, with your front desk. The practical fix is to convert paper into the same structured 835 data the electronic side produces, so both post the same way.",
      },
      {
        h: "What to measure",
        p: (
          <>
            Count a month of paper EOBs, checks and letters, and time how long each takes. Our{" "}
            <Link to="/dental/paper-calculator" className={inlineLink}>
              paper workload calculator
            </Link>{" "}
            turns that into hours and dollars.
          </>
        ),
      },
    ],
  },
  {
    slug: "the-30-day-float",
    tag: "Cash flow",
    title: "The 30-day float: why dental cash sits with payers.",
    dek: "State law gives insurers weeks to pay a clean claim. Paper claims get the longest windows.",
    src: ["fl", "tx", "cms", "caqh"],
    body: [
      {
        p: "Dental care is paid largely out of pocket and by private insurance. According to CMS, those two payers accounted for 80% of the $189.2 billion spent on U.S. dental services in 2024. For the insurance share, the practice delivers care today and waits for the payer.",
      },
      {
        h: "How long the law allows",
        p: "Prompt-pay laws set the maximum time an insurer has to pay a clean claim. Florida's statute, which expressly covers dental-only contracts, allows 20 days for a clean electronic claim and 40 days for a clean paper claim. Texas allows 30 days for clean electronic claims and 45 for paper under its HMO and PPO rules. These are ceilings, and a claim that isn't clean can take longer.",
      },
      {
        h: "Why paper makes it worse",
        p: "With only a third of dental claim payments made electronically (CAQH Index 2025), many practices live in the slower paper window: mailed payments, mailed EOBs, and the days it takes to post them.",
      },
      {
        h: "What the float costs",
        p: (
          <>
            A practice collecting $50,000 a month in insurance payments that waits 30 days has roughly
            $50,000 sitting with payers at any time. Waiting one business day instead frees most of that
            up. Our{" "}
            <Link to="/dental/calculator" className={inlineLink}>
              savings calculator
            </Link>{" "}
            runs the math on your numbers.
          </>
        ),
      },
    ],
  },
  {
    slug: "dso-back-office",
    tag: "DSOs",
    title: "DSOs are growing. Their back offices have to scale.",
    dek: "More dentists work in DSOs every year, and administrative staff are hard to hire.",
    src: ["hpiDso", "hpiEcon", "hpiStaff", "hpiWork"],
    body: [
      {
        p: "Consolidation in dentistry is steady, not sudden. According to the ADA Health Policy Institute, 17% of U.S. dentists were affiliated with a dental service organization in 2025, up from 12.7% in 2022. Among dentists in their first ten years of practice it was 27.1%, and 31.4% among those in their first five.",
      },
      {
        h: "The staffing squeeze",
        p: "Growth means more remittance, and more people to post it. That is getting harder. In HPI's end-of-2024 poll, about 3 in 5 dentists said they were worried about recruiting and retaining staff. In the fourth quarter of 2025, 24.7% of dentists had recruited administrative staff in the previous three months, and about 6 in 10 of those called it very or extremely challenging.",
      },
      {
        h: "What scales and what doesn't",
        p: "Adding locations multiplies paper, ERAs, payers and posting routines. A central billing team that keys remittance by hand grows linearly with the business. A single normalized pipeline, with each group's posting rules encoded once, doesn't.",
      },
      {
        h: "Where cash fits",
        p: (
          <>
            Groups that are opening offices feel the payment float most. Accelerating insurance payments
            on chosen claims funds growth from the group's own receivables, without adding debt. See our{" "}
            <Link to="/dental/use-cases" className={inlineLink}>
              use cases
            </Link>{" "}
            for a modeled 45-location example.
          </>
        ),
      },
    ],
  },
];
