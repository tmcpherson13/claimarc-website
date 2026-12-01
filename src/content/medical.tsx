import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { PARALLEL_RUN } from "@/config/site";

/* ------------------------------------------------------------------ Sources
 * Medical-side sources. `url` is optional: some figures on the site are cited
 * by publisher and report name only. */

export type MedSourceKey = "caqh" | "kodiak" | "denials";

export const MED_SRC: Record<MedSourceKey, { name: string; url?: string }> = {
  caqh: {
    name: "CAQH Index, 2025 Executive Report",
    url: "https://index.caqh.org/hubfs/Index/CAQH_IndexReport_2025_Executive%20Report_v6.pdf",
  },
  kodiak: { name: "Kodiak Solutions, 2026 RCM Benchmark" },
  denials: { name: "Experian Health and Change Healthcare, 2025" },
};

export { PARALLEL_RUN };

/* ----------------------------------------------------------------- Articles */

export interface MedArticleBlock {
  h?: string;
  p: ReactNode;
}

export interface MedArticle {
  slug: string;
  tag: string;
  title: string;
  dek: string;
  src: MedSourceKey[];
  body: MedArticleBlock[];
}

const inlineLink = "font-semibold text-[var(--arc-1)] underline-offset-4 hover:underline";

export const MED_ARTICLES: MedArticle[] = [
  {
    slug: "the-55-day-wait",
    tag: "Cash flow",
    title: "The 55-day wait: what slow payment really costs.",
    dek: "Providers wait more than 55 days to be paid, and the number barely moved last year. Here is how to put a dollar figure on it.",
    src: ["kodiak", "denials"],
    body: [
      {
        p: "Most industries expect payment in about 30 days. Healthcare providers wait longer. Kodiak Solutions' 2026 revenue cycle benchmark puts the average wait to be paid at more than 55 days, and time to payment barely moved from 2024 to 2025.",
      },
      {
        h: "Denials make the wait longer",
        p: "Every denied claim restarts part of the clock. 73% of providers say denials are rising, and the initial denial rate reached 11.81%, the highest on record, according to Experian Health and Change Healthcare. Commercial payers run closer to 13.9%.",
      },
      {
        h: "Putting a number on the float",
        p: "The money owed to you while you wait is easy to estimate. Take annual insurance collections, divide by 365, and multiply by the days you wait. A group that collects $1 million a month from payers and waits 55 days has about $1.8 million sitting with payers at any moment. Each day shaved off is worth roughly $33,000 of cash on hand.",
      },
      {
        h: "What that cash is doing instead",
        p: "That float is cash you've already earned but can't use for payroll, equipment, new providers or a new location. Many organizations cover the gap with a line of credit or factoring, which means paying interest or fees to borrow their own money.",
      },
      {
        h: "Run your own numbers",
        p: (
          <>
            Our{" "}
            <Link to="/calculator" className={inlineLink}>
              cash calculator
            </Link>{" "}
            takes your monthly claims, average payment and days to payment, and shows how much cash a 1-business-day funding target would free up.
          </>
        ),
      },
    ],
  },
  {
    slug: "factoring-credit-lines-or-acceleration",
    tag: "Financing",
    title: "Factoring, credit lines, or acceleration: what cash really costs.",
    dek: "Three ways to stop waiting on payers, and the questions to ask before you sign any of them.",
    src: [],
    body: [
      {
        p: "When payers are slow, providers usually reach for one of two tools: a line of credit or a factoring agreement. Both turn receivables into cash. Neither was designed around how claims actually get paid.",
      },
      {
        h: "Lines of credit",
        p: "A line of credit is debt. It sits on your balance sheet, usually comes with covenants, and costs interest for as long as the balance is out. It doesn't know which of your claims are likely to pay in full and which aren't, so the bank prices the risk of your whole organization.",
      },
      {
        h: "Factoring",
        p: "Factoring sells receivables at a discount. The discount is typically flat, so a clean claim from a reliable payer costs the same as a risky one. Agreements often cover a whole book of receivables, and recourse tends to run one way: if a claim pays less, you make up the difference, but if it pays more, the factor keeps it.",
      },
      {
        h: "Claim payment acceleration",
        p: (
          <>
            ClaimARC advances payment on the claims you choose, targeting 1 business day. AI scores each claim's propensity to pay, so the fee reflects that claim, and cleaner claims cost less. There's no new debt and no covenants. Every advance carries a bi-directional true-up: if the payer pays more than predicted, the difference comes back to you. See the{" "}
            <Link to="/accelerator" className={inlineLink}>
              Claims Accelerator
            </Link>{" "}
            for how it works.
          </>
        ),
      },
      {
        h: "Questions to ask any provider",
        p: "Is it debt, and does it carry covenants? Is the fee flat or priced claim by claim? Do I have to commit my whole book, or can I choose? Which way does recourse run? And how fast does the cash arrive?",
      },
    ],
  },
  {
    slug: "medical-is-78-percent-electronic",
    tag: "Paper",
    title: "Medical is 78% electronic. Without solving paper, the job isn't finished.",
    dek: "Electronic payments have come a long way. The paper that's left still lands on your team, and a solution that ignores it is incomplete.",
    src: ["caqh"],
    body: [
      {
        p: "Medical has done most of the work of moving to electronic payments. In the CAQH Index, medical health plans paid 78% of claims electronically and sent 87% of remittance advice electronically in the latest report. That's well ahead of dental, which sits at 33% and 39%.",
      },
      {
        h: "The other 22% still arrives",
        p: "78% electronic still means roughly 1 in 5 claim payments doesn't arrive electronically. That's paper checks and paper EOBs from smaller, regional and specialty payers, workers' compensation and auto carriers, and secondary coverage. On top of that, correspondence keeps arriving on paper regardless of how a payer pays: denials, requests for information, refunds and recoupments.",
      },
      {
        h: "Why an ERA-only solution is incomplete",
        p: "Most posting automation assumes remittance arrives as an 835. It handles the electronic share well and leaves the rest with your team: opening mail, matching checks to claims, keying EOB lines and triaging letters. That last fifth is where the manual hours, the posting errors and the correspondence backlog live. Without solving for paper, your automation stops short of the finish line.",
      },
      {
        h: "Solving for both",
        p: (
          <>
            ClaimARC converts paper EOBs and correspondence into the same structured 835 data that electronic remittance produces, with your business rules applied, so both post the same way. See{" "}
            <Link to="/eob-conversion" className={inlineLink}>
              Claim to Cash Conversion
            </Link>{" "}
            and{" "}
            <Link to="/era-processing" className={inlineLink}>
              ERA Processing
            </Link>
            .
          </>
        ),
      },
    ],
  },
];

/* ---------------------------------------------------------------- Use cases
 * Illustrative examples only (not client results). Days to payment are
 * anchored on the 55-day Kodiak benchmark used across the site. Calculator
 * inputs respect the calculator's slider steps. */

export interface MedUseCase {
  key: string;
  title: string;
  profile: string;
  who: string;
  problem: string;
  doing: string[];
  m: { claims: number; avg: number; dso: number };
}

export const MED_USE_CASES: MedUseCase[] = [
  {
    key: "group",
    title: "Independent physician group",
    profile: "Multi-specialty · 12 locations · about 6,000 claims a month",
    who: "A billing team of five posts payments and works denials for every location.",
    problem:
      "Electronic remittance posts, but paper EOBs and correspondence from smaller payers still get keyed by hand, and insurance cash takes about 50 days. The group wants to add providers without adding debt.",
    doing: [
      "Claim to Cash Conversion turns paper EOBs and correspondence into postable 835s",
      "ERA Processing normalizes the electronic side across payers",
      "The Accelerator funds the claims the group chooses, in 1 business day (target)",
    ],
    m: { claims: 6000, avg: 180, dso: 50 },
  },
  {
    key: "specialty",
    title: "Specialty practice or surgery center",
    profile: "Orthopedics and ASC · about 3,000 claims a month · high-dollar claims",
    who: "A small revenue cycle team manages high-value claims and heavy payer correspondence.",
    problem:
      "Each claim is large, so a single slow payer moves the whole month's cash. Requests for information and denials arrive on paper, and payment takes about 55 days while equipment and payroll can't wait.",
    doing: [
      "Correspondence indexed and categorized so denials and requests for information are worked first",
      "AI scoring prices each high-dollar claim on its own propensity to pay",
      "Accelerated cash on the claims you choose, without a line of credit",
    ],
    m: { claims: 3000, avg: 1100, dso: 55 },
  },
  {
    key: "system",
    title: "Hospital or health system",
    profile: "2 hospitals plus clinics · about 90,000 claims a month",
    who: "A central business office posts for every facility and owns cash forecasting.",
    problem:
      "Paper from workers' compensation, auto and smaller commercial payers runs through a lockbox and a manual queue. Correspondence backs up, and insurance cash takes about 52 days.",
    doing: [
      "Paper, correspondence and ERA from every facility in one normalized dataset",
      "Your posting rules applied the same way across facilities",
      "Accelerator funding sized to system cash needs, priced by AI per claim",
    ],
    m: { claims: 90000, avg: 420, dso: 52 },
  },
];

/** Same math as the cash calculator: annual receipts × (days − 1) / 365. */
export const cashUnlocked = (m: MedUseCase["m"]) => (m.claims * m.avg * 12 * (m.dso - 1)) / 365;

/* ---------------------------------------------------------------------- FAQ */

export const MED_FAQ: [string, string][] = [
  [
    "Does ClaimARC work with our practice management or patient accounting system?",
    "Very likely. We encode your posting logic, payer mappings, exception handling and adjustment codes into every 835, so it posts the way your system expects. We confirm yours in a working session.",
  ],
  [
    "We're already mostly electronic. Why do we need paper conversion?",
    "Medical is about 78% electronic for claim payments, so roughly 1 in 5 payments still isn't. Correspondence like denials, requests for information, refunds and recoupments arrives on paper regardless. Claim to Cash Conversion turns all of it into structured 835 data so it posts like the rest.",
  ],
  [
    "Is the Accelerator a loan?",
    "No. There are no covenants and no new debt on your balance sheet. ClaimARC advances payment on claims you choose, priced by AI per claim.",
  ],
  [
    "What happens if a payer pays more or less than predicted?",
    "Every advance carries a bi-directional true-up. If the payer pays more than predicted, the difference comes back to you. If it pays less, the difference is taken out of future advances.",
  ],
  ["Can we try it before committing?", `Yes. ${PARALLEL_RUN}`],
  [
    "Is it HIPAA compliant?",
    "Yes. ClaimARC is SOC 2 Type II and HIPAA compliant, signs a BAA, and keeps a 7-year searchable archive with a 10-year option.",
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
    "We have multiple facilities or entities. Is that one setup or many?",
    "One. Remittance from every location lands in one normalized pipeline, with your rules applied the same way everywhere.",
  ],
  [
    "What does Contract Intelligence add?",
    "It benchmarks your payer contracts against real, nationwide market rates and surfaces underpayment claim by claim, so renegotiations are backed by data.",
  ],
];
