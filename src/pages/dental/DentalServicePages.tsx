import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SeoHead from "@/components/SeoHead";
import DentalLayout from "@/components/dental/DentalLayout";
import {
  BigStat,
  CompareTable,
  DentalCtaBand,
  DEyebrow,
  DiffGrid,
  DSection,
  Grad,
  Head,
  HeroSplit,
  PaperGap,
  SourceList,
  StatCards,
  Steps,
  UseCaseCard,
  btnPrimary,
} from "@/components/dental/blocks";
import { USE_CASES } from "@/content/dental";

/* ------------------------------------------------ Claim to Cash Conversion */

export const DentalEobPage = () => (
  <DentalLayout>
    <SeoHead
      title="Dental Claim to Cash Conversion — Paper EOBs to 835 | ClaimARC"
      description="ClaimARC indexes and categorizes dental paper EOBs, checks and correspondence and turns them into clean, auto-postable 835 files with your business rules applied. 24- or 48-hour turnaround."
      path="/dental/eob-conversion"
    />
    <HeroSplit
      eyebrow="Dental Claim to Cash Conversion"
      title={
        <>
          Paper EOBs and correspondence, <Grad>posted like they were electronic.</Grad>
        </>
      }
      lede="Dental payers still mail EOBs, checks and letters. ClaimARC indexes and categorizes them, then turns them into clean, auto-postable 835 files with your business rules applied. 24- or 48-hour turnaround."
      side={<BigStat value="99.7%" cap="Real-world data accuracy" note="98.5% contracted SLA, with a service credit if we miss it. ClaimARC data." />}
    />
    <DSection tone="elev">
      <StatCards
        items={[
          { value: "99.7%", label: "real-world field accuracy", source: "ClaimARC operating data" },
          { value: "98.5%", label: "contracted accuracy SLA", source: "ClaimARC service-level agreement" },
          { value: "24 / 48 hr", label: "turnaround options", source: "ClaimARC service-level agreement" },
          { value: "7 years", label: "searchable image archive, 10-year option", source: "ClaimARC service-level agreement" },
        ]}
      />
    </DSection>
    <DSection>
      <Head
        eyebrow="Why paper persists"
        title="Two-thirds of dental claim payments still aren't electronic."
        intro="Dental health plans pay about one claim in three electronically and send about four remittances in ten as ERAs. The rest arrives as paper your team keys by hand."
      />
      <PaperGap />
    </DSection>
    <DSection tone="elev">
      <Head eyebrow="How it works" title="Four steps." />
      <Steps
        items={[
          ["Receive", "EOBs, checks and correspondence arrive from your lockbox, bank or office scanner."],
          ["Extract", "ML data lifting pulls every field, including CDT codes. Specialists handle what the models can't."],
          ["Convert", "835 output in your format, your posting rules applied, ready to post."],
          ["Archive", "Seven-year searchable archive in a HIPAA-compliant portal, 10-year option."],
        ]}
      />
    </DSection>
    <DSection>
      <Head
        eyebrow="Posts into your PMS"
        title="Your rules shape every 835."
        intro="We don't ask your practice management system to adapt to us. We encode your posting logic, payer mappings, exception handling and adjustment codes, so each 835 posts the way your system expects. That's why ClaimARC auto-posts into the systems dental groups already run."
      />
      <DiffGrid
        items={[
          ["Posting logic", "How payments, adjustments and write-offs land in your ledger."],
          ["Payer mappings", "Every dental payer mapped to the IDs and plans in your system."],
          ["Exception handling", "What goes to a person, and who."],
          ["Adjustment codes", "CARC and RARC codes translated the way your team reads them."],
        ]}
      />
    </DSection>
    <DSection tone="elev">
      <Head title="Manual keying vs. ClaimARC" />
      <CompareTable
        them="Manual keying"
        us="ClaimARC"
        rows={[
          { label: "Who keys the EOB", them: "Your front desk", us: "✓ ML plus specialists" },
          { label: "Accuracy", them: "Varies by person and day", us: "✓ 98.5% contracted SLA" },
          { label: "Correspondence", them: "A pile on a desk", us: "✓ Indexed and categorized" },
          { label: "Searchable history", them: "Filing cabinets", us: "✓ 7-year portal" },
          { label: "Feeds payment acceleration", them: "—", us: "✓ Every EOB sharpens scoring" },
        ]}
      />
    </DSection>
    <DSection>
      <div className="glass grid items-center gap-7 p-7 md:grid-cols-2">
        <div>
          <DEyebrow>Paper workload calculator</DEyebrow>
          <h2 className="display mt-3 text-[1.6rem] leading-[1.15]">How many hours does paper cost you?</h2>
          <p className="mt-2.5 text-[var(--text-mid)]">
            Count your paper EOBs, checks and letters, and see the hours and dollars your team spends keying them.
          </p>
          <p className="mt-5">
            <Link to="/dental/paper-calculator" className={btnPrimary}>
              Open the calculator <ArrowRight size={15} />
            </Link>
          </p>
        </div>
        <UseCaseCard u={USE_CASES[0]} />
      </div>
    </DSection>
    <DentalCtaBand title="See it against your own remittance." body="Twenty minutes, one recent remittance file, and a clear picture of what changes." />
    <SourceList keys={["caqh"]} />
  </DentalLayout>
);

/* ----------------------------------------------------------- ERA Processing */

export const DentalEraPage = () => (
  <DentalLayout>
    <SeoHead
      title="Dental ERA Processing — Every Payer, One Pipeline | ClaimARC"
      description="ClaimARC normalizes electronic remittance from every dental clearinghouse and payer, matches it to EFT and ACH deposits, and auto-posts it with your rules applied."
      path="/dental/era-processing"
    />
    <HeroSplit
      eyebrow="Dental ERA Processing"
      title={
        <>
          Every dental payer's ERA, <Grad>one clean pipeline.</Grad>
        </>
      }
      lede="ClaimARC pulls electronic remittance from every clearinghouse and payer into one normalized stream, matches it to your EFT and ACH deposits, and posts it. Paired with Claim to Cash Conversion, paper and electronic finally live in one dataset."
      side={<BigStat value="1" cap="Pipeline for every payer" note="No per-payer integrations to maintain." />}
    />
    <DSection tone="elev">
      <Head
        eyebrow="The electronic half is only half"
        title="Dental ERA adoption has stalled."
        intro="Dental plans send 39% of remittance advice electronically, unchanged from the year before, against 87% in medical. Only 23% of dental claim status checks are electronic. The ERAs you do get still need matching, reconciling and posting."
      />
      <StatCards
        items={[
          { value: "39%", label: "of dental remittance advice is electronic", source: "caqh", compare: "Medical: 87%" },
          { value: "23%", label: "of dental claim status inquiries are electronic", source: "caqh", compare: "Down from 28%" },
          { value: "5.2B", label: "dental administrative transactions a year", source: "caqh" },
          { value: "“Slowed or fell”", label: "dental adoption across all transactions except claim payment", source: "caqh" },
        ]}
      />
    </DSection>
    <DSection>
      <Head eyebrow="How it works" title="Four steps." />
      <Steps
        items={[
          ["Ingest", "835s from every clearinghouse and dental payer portal."],
          ["Normalize", "Adjustment codes and payer IDs standardized and validated."],
          ["Reconcile", "Matched to EFT and ACH deposits, exceptions queued for review."],
          ["Post", "Auto-posted to your PMS on your schedule."],
        ]}
      />
    </DSection>
    <DSection tone="elev">
      <Head eyebrow="What ClaimARC delivers" title="Cleaner posting. Quieter month-end." />
      <DiffGrid
        items={[
          ["Hands-off posting", "Auto-postable 835 output across every payer means your team works exceptions, not data entry."],
          ["Deposit matching", "Every EFT and ACH tied to the claims it pays."],
          ["One dataset with paper", "The same normalized layer that trains ClaimARC's AI scoring and powers acceleration."],
          ["Audit-ready archive", "Searchable remittance history and reporting on demand."],
        ]}
      />
    </DSection>
    <DSection>
      <Head
        eyebrow="Built for multi-location"
        title="One pipeline across every office."
        intro="Groups and DSOs get one normalized remittance stream across locations, with the same posting rules applied everywhere."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <UseCaseCard u={USE_CASES[1]} />
        <UseCaseCard u={USE_CASES[2]} />
      </div>
    </DSection>
    <DentalCtaBand title="Bring every remittance into one pipeline." body="We'll map your current ERA flow and show where ClaimARC removes the manual steps." />
    <SourceList keys={["caqh"]} />
  </DentalLayout>
);

/* ------------------------------------------------------- Claims Accelerator */

export const DentalAcceleratorPage = () => (
  <DentalLayout>
    <SeoHead
      title="Dental Claims Accelerator — Paid in 1 Business Day | ClaimARC"
      description="ClaimARC scores every dental claim for propensity to pay and advances payment in 1 business day (target), with a bi-directional true-up and no new debt or covenants."
      path="/dental/accelerator"
    />
    <HeroSplit
      eyebrow="Dental Claims Accelerator · Patent pending"
      title={
        <>
          Paid in 1 business day. <Grad>Not 30+.</Grad>
        </>
      }
      lede="ClaimARC scores every dental claim for propensity to pay, then advances payment in 1 business day (target) at a fraction of the cost of a line of credit or factoring. You choose which claims to fund. Most fund same- or next-day."
      side={<BigStat value="1" cap="Business day funding target" note="Some claims take extra review depending on payer and score." />}
    />
    <DSection tone="elev">
      <Head
        eyebrow="The law gives payers weeks"
        title="Even a clean claim can legally wait."
        intro="Prompt-pay laws set the longest an insurer may take, not how fast it will pay. Florida, whose statute expressly covers dental-only contracts, allows 20 days for clean electronic claims and 40 days for paper. Texas allows 30 and 45 for its HMO and PPO plans."
      />
      <StatCards
        items={[
          { value: "20 days", label: "for a clean electronic dental claim in Florida", source: "fl" },
          { value: "40 days", label: "for a clean paper dental claim in Florida", source: "fl" },
          { value: "30 / 45 days", label: "electronic / paper, Texas HMO and PPO plans", source: "tx" },
          { value: "1 day", label: "ClaimARC funding target", source: "ClaimARC data" },
        ]}
      />
    </DSection>
    <DSection>
      <Head eyebrow="How it works" title="Four steps." />
      <Steps
        items={[
          ["Score", "Each claim scored on payer, CDT code and your remittance history."],
          ["Select", "You choose which claims to fund. Lower risk, lower cost."],
          ["Get paid", "Funds land in 1 business day (target)."],
          ["True-up", "If the payer pays more than predicted, the difference comes back to you. If it pays less, the difference comes out of future advances."],
        ]}
      />
    </DSection>
    <DSection tone="elev">
      <Head eyebrow="Why most financing falls short" title="It isn't a loan. It isn't factoring." />
      <CompareTable
        them="Line of credit / factoring"
        us="ClaimARC Accelerator"
        rows={[
          { label: "Cost of funds", them: "10–30% per transaction", us: "Transparent, AI-priced per claim" },
          { label: "Recourse", them: "One-directional", us: "Bi-directional true-up" },
          { label: "Claim intelligence", them: "None", us: "Propensity to pay, per claim" },
          { label: "Balance sheet", them: "New debt or covenants", us: "No new debt, no covenants" },
          { label: "Compatibility", them: "Often vendor-specific", us: "Bank, clearinghouse and lockbox agnostic" },
        ]}
      />
    </DSection>
    <DSection>
      <Head eyebrow="What practices use it for" title="Cash on your schedule." />
      <DiffGrid
        items={[
          ["Payroll and supplies", "Meet the 1st and the 15th without waiting on payers."],
          ["New locations", "Fund build-outs and equipment from your own receivables."],
          ["Smoother month-end", "Less AR aging, fewer surprises."],
          ["One workflow, two outputs", "The paper we convert and the ERAs we post become the data that prices your advances."],
        ]}
      />
    </DSection>
    <DSection tone="elev">
      <Head eyebrow="Examples" title="What acceleration frees up." intro="Modeled with the savings calculator." />
      <div className="grid gap-4 lg:grid-cols-3">
        {USE_CASES.map((u) => (
          <UseCaseCard key={u.key} u={u} />
        ))}
      </div>
    </DSection>
    <DentalCtaBand title="Bring a recent claims file." body="We'll run it through the model with you and show what funds, how fast, and at what cost." />
    <SourceList keys={["fl", "tx"]} />
  </DentalLayout>
);
