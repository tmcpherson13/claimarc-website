import { Link, useParams } from "react-router-dom";
import SeoHead from "@/components/SeoHead";
import DentalLayout from "@/components/dental/DentalLayout";
import SavingsCalculator from "@/components/dental/SavingsCalculator";
import PaperCalculator from "@/components/dental/PaperCalculator";
import NotFound from "@/pages/NotFound";
import {
  ArticleCard,
  Benchmark,
  DentalCtaBand,
  DiffGrid,
  DSection,
  FaqList,
  Grad,
  Head,
  HeroSimple,
  MoreLink,
  PaperGap,
  SourceList,
  StatCards,
  UseCaseCard,
} from "@/components/dental/blocks";
import { ARTICLES, FAQ, USE_CASES } from "@/content/dental";
import { DENTAL_CONTACT, PARALLEL_RUN } from "@/config/site";

/* -------------------------------------------------------------- Why ClaimARC */

export const DentalWhyPage = () => (
  <DentalLayout>
    <SeoHead
      title="Why ClaimARC for Dental | ClaimARC"
      description="Dental has its own codes, payers, economics and buyers. ClaimARC handles paper and electronic remittance together and turns that data into payment in 1 business day (target)."
      path="/dental/why-claimarc"
    />
    <HeroSimple
      eyebrow="Why ClaimARC for dental"
      title={
        <>
          Dental is its own business.
          <br />
          <Grad>We run it that way.</Grad>
        </>
      }
      lede="Different codes, different payers, different economics, and a different person signing the contract. Here's how ClaimARC is built around all four."
    />
    <DSection tone="elev">
      <DiffGrid
        items={[
          ["CDT codes and dental payers", "Our extraction and posting rules are built around dental procedure codes and dental payer layouts, not adapted from medical."],
          ["Still a lot of paper", "Dental plans pay 33% of claims electronically, against 78% in medical. We handle paper and electronic together."],
          ["Consolidation is real", "17% of U.S. dentists were affiliated with a DSO in 2025, up from 12.7% in 2022, and 27% of dentists in their first ten years."],
          ["Staff are hard to find", "About 6 in 10 dentists recruiting administrative staff in late 2025 called it very or extremely challenging."],
        ]}
      />
    </DSection>
    <DSection>
      <Head eyebrow="The market" title="Who we built this for." />
      <StatCards
        items={[
          { value: "$189.2B", label: "U.S. dental spending in 2024, up 6.6%", source: "cms" },
          { value: "205,088", label: "professionally active U.S. dentists", source: "hpiWork" },
          { value: "17%", label: "of dentists affiliated with a DSO", source: "hpiDso", compare: "27.1% of early-career dentists" },
          { value: "41%", label: "of dentists participate in Medicaid/CHIP", source: "hpiMcd" },
        ]}
      />
    </DSection>
    <DSection tone="elev">
      <Head
        eyebrow="The platform"
        title="Paper → structured data → AI scoring → accelerated payment → searchable archive."
        intro="Each service stands on its own. Together they compound: every document processed feeds the AI that prices the next claim, so the longer you run ClaimARC, the less it costs you."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {(
          [
            ["Complete", "Paper and electronic, one vendor", "EOBs, checks, correspondence, EFT, ACH and ERA, all posted. No half of your remittance left for the front desk.", false],
            ["Proven", "An operating business, not an experiment", "Built by revenue cycle people. Machine learning does a real share of the work and claims specialists close the gap.", false],
            ["The combination", "Processing that powers payment", "The paper we convert and the ERAs we post become the data our AI uses to price your advances. Clean 835s for your team, and cash in 1 business day (target).", true],
          ] as [string, string, string, boolean][]
        ).map(([tag, h, p, hi]) => (
          <div key={h} className="glass flex flex-col gap-2.5 p-6">
            {hi ? (
              <span className="self-start rounded-full border border-[rgba(0,200,230,0.4)] bg-[rgba(0,200,230,0.15)] px-2 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-[var(--arc-1)]">
                {tag}
              </span>
            ) : (
              <span className="text-[0.64rem] font-extrabold uppercase tracking-[0.14em] text-[var(--text-lo)]">{tag}</span>
            )}
            <h3 className="text-lg font-extrabold">{h}</h3>
            <p className="text-sm text-[var(--text-mid)]">{p}</p>
          </div>
        ))}
      </div>
    </DSection>
    <DSection>
      <Head eyebrow="Trust and compliance" title="Built for protected health information from the first byte." />
      <DiffGrid
        items={[
          ["SOC 2 Type II", "Independently audited security, availability and confidentiality controls."],
          ["HIPAA compliant", "BAA-backed handling of PHI across every surface of the platform."],
          ["7-year archive", "Compliant remittance archive, 10-year option, instantly retrievable."],
          ["Patent pending", "Proprietary propensity-to-pay scoring and bi-directional true-up."],
        ]}
      />
    </DSection>
    <DSection tone="elev">
      <Benchmark />
    </DSection>
    <DentalCtaBand
      title="Most dental groups have a posting vendor or a financing option. Few have both."
      body="ClaimARC brings posting, paper conversion and payment acceleration under one contract."
    />
    <SourceList keys={["caqh", "cms", "hpiDso", "hpiWork", "hpiMcd", "hpiEcon", "fl"]} />
  </DentalLayout>
);

/* -------------------------------------------------------------- Calculators */

const CalcSwitch = ({ active }: { active: "s" | "p" }) => (
  <div className="mt-6 inline-flex flex-wrap justify-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1">
    {(
      [
        ["s", "/dental/calculator", "Savings calculator"],
        ["p", "/dental/paper-calculator", "Paper workload calculator"],
      ] as const
    ).map(([k, to, label]) => (
      <Link
        key={k}
        to={to}
        aria-current={active === k ? "page" : undefined}
        className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${active === k ? "bg-[rgba(0,200,230,0.16)] text-white" : "text-[var(--text-mid)] hover:text-white"}`}
      >
        {label}
      </Link>
    ))}
  </div>
);

export const DentalCalculatorPage = () => (
  <DentalLayout>
    <SeoHead
      title="Dental Savings Calculator — Posting Cost and Cash Freed | ClaimARC"
      description="See what manual posting costs your dental practice and how much insurance cash ClaimARC frees up at a 1 business day funding target. Instant, no email required."
      path="/dental/calculator"
    />
    <HeroSimple
      center
      eyebrow="Dental savings calculator"
      title={
        <>
          What is your practice losing to <Grad>manual posting and slow payers?</Grad>
        </>
      }
      lede="Drag the sliders to your numbers. See what posting costs today, what you'd keep, and how much cash ClaimARC frees up. Instant, no email required."
    >
      <CalcSwitch active="s" />
    </HeroSimple>
    <section className="shell pb-10">
      <SavingsCalculator />
      <p className="mt-4 text-center text-xs text-[var(--text-lo)]">
        Estimates for planning, not a quote. Your results depend on payer mix and claim quality.
      </p>
    </section>
    <SourceList keys={["caqh24", "payscale"]} />
  </DentalLayout>
);

export const DentalPaperCalculatorPage = () => (
  <DentalLayout>
    <SeoHead
      title="Dental Paper Workload Calculator — Hours and Cost of Paper | ClaimARC"
      description="Count the paper EOBs, checks, letters and ERA exceptions your dental team handles, and see the hours, dollars and staffing ClaimARC takes off your desk."
      path="/dental/paper-calculator"
    />
    <HeroSimple
      center
      eyebrow="Paper workload calculator"
      title={
        <>
          How many hours does <Grad>paper</Grad> cost your team?
        </>
      }
      lede="Two-thirds of dental claim payments still aren't electronic. Count what arrives on paper, how long each piece takes, and see the hours and dollars, and how much of a hire, ClaimARC takes off your desk."
    >
      <CalcSwitch active="p" />
    </HeroSimple>
    <section className="shell pb-6">
      <PaperCalculator />
    </section>
    <DSection>
      <Head eyebrow="The paper gap" title="Why dental still has this much paper." />
      <PaperGap />
    </DSection>
    <SourceList keys={["caqh", "caqh24", "hpiEcon", "payscale"]} />
  </DentalLayout>
);

/* ----------------------------------------------------------------- Use cases */

export const DentalUseCasesPage = () => (
  <DentalLayout>
    <SeoHead
      title="Dental Use Cases — Solo, Group and DSO Examples | ClaimARC"
      description="Modeled examples of how a solo practice, a multi-location group and a DSO use ClaimARC for paper conversion, ERA processing and claims acceleration."
      path="/dental/use-cases"
    />
    <HeroSimple
      eyebrow="Use cases"
      title="From one chair to forty-five locations."
      lede="Three examples of how dental organizations use ClaimARC. Each is modeled with the same math as our savings calculator. They are illustrations, not client results; run the calculator with your own numbers."
    />
    <DSection tone="elev">
      <div className="grid gap-4 lg:grid-cols-3">
        {USE_CASES.map((u) => (
          <UseCaseCard key={u.key} u={u} full />
        ))}
      </div>
    </DSection>
    <DSection>
      <Head eyebrow="The context" title="Why these problems are getting bigger." />
      <StatCards
        items={[
          { value: "17%", label: "of dentists affiliated with a DSO in 2025", source: "hpiDso", compare: "12.7% in 2022" },
          { value: "31.4%", label: "of dentists 0–5 years out of school are DSO-affiliated", source: "hpiDso" },
          { value: "24.7%", label: "of dentists recruited administrative staff in a single quarter", source: "hpiEcon", compare: "Q4 2025" },
          { value: "3 in 5", label: "dentists worried about recruiting and retaining staff", source: "hpiStaff" },
        ]}
      />
    </DSection>
    <DentalCtaBand title="Which one looks like you?" body="We'll model your practice in a working session, with your files and your numbers." />
    <SourceList keys={["caqh24", "payscale", "hpiDso", "hpiEcon", "hpiStaff"]} />
  </DentalLayout>
);

/* ------------------------------------------------------------------- Pricing */

const dentalPricingRows: [string, string, string, boolean][] = [
  ["Claim to Cash Conversion", "On your monthly paper volume", "Indexing and categorization, 835 output with your rules, 24/48-hr turnaround, 98.5% SLA, 7-year archive", false],
  ["ERA Processing", "On your monthly ERA volume", "Normalization across payers, deposit reconciliation, exception queue, posting, archive", false],
  ["Claims Accelerator", "AI-priced fee per claim you fund", "1 business day funding target, bi-directional true-up, no new debt or covenants", true],
];

const tiers: [string, string, string[]][] = [
  ["Solo practice", "1 office · hundreds of claims a month", ["Claim to Cash Conversion", "ERA Processing", "Accelerator on the claims you choose"]],
  ["Multi-location group", "2–15 offices · thousands of claims a month", ["Everything in Solo", "One pipeline across offices", "Consolidated reporting"]],
  ["DSO", "15+ locations · tens of thousands of claims a month", ["Everything in Group", "Central billing team workflows", "Accelerator sized to DSO cash needs"]],
];

export const DentalPricingPage = () => (
  <DentalLayout>
    <SeoHead
      title="Dental Pricing — Priced on Your Volume | ClaimARC"
      description="ClaimARC dental pricing is built on your monthly paper and ERA volume, with acceleration priced by AI per claim you choose to fund. Free parallel run before you commit."
      path="/dental/pricing"
    />
    <HeroSimple
      eyebrow="Dental pricing"
      title={
        <>
          Priced on your volume. <Grad>Acceleration priced by AI, per claim.</Grad>
        </>
      }
      lede="No setup surprises and no commitment until a free parallel run proves the output. Acceleration fees apply only to the claims you choose to fund, typically a fraction of the cost of factoring or a line of credit."
    />
    <DSection tone="elev">
      <div className="grid gap-3 md:hidden">
        {dentalPricingRows.map(([s, how, inc, us]) => (
          <div key={s} className={`glass p-4 text-sm ${us ? "bg-[rgba(0,200,230,0.06)]" : ""}`}>
            <h3 className="font-semibold text-[var(--text-hi)]">{s}</h3>
            <p className="mt-2 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-[var(--text-lo)]">How it's priced</p>
            <p className="mt-0.5 text-[var(--text-mid)]">{how}</p>
            <p className="mt-2 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-[var(--text-lo)]">What's included</p>
            <p className="mt-0.5 text-[var(--text-mid)]">{inc}</p>
          </div>
        ))}
      </div>
      <div className="glass hidden overflow-x-auto md:block">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-[0.66rem] font-extrabold uppercase tracking-[0.12em] text-[var(--text-lo)]">
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">How it's priced</th>
              <th className="px-4 py-3">What's included</th>
            </tr>
          </thead>
          <tbody className="text-[var(--text-mid)]">
            {dentalPricingRows.map(([s, how, inc, us]) => (
              <tr key={s} className={`border-t border-white/[0.08] ${us ? "bg-[rgba(0,200,230,0.06)]" : ""}`}>
                <td className="px-4 py-3 font-semibold text-[var(--text-hi)]">{s}</td>
                <td className="px-4 py-3">{how}</td>
                <td className="px-4 py-3">{inc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DSection>
    <DSection>
      <Head eyebrow="Typical dental setups" title="Pick the one that looks like you." />
      <div className="grid gap-4 md:grid-cols-3">
        {tiers.map(([name, size, items]) => (
          <div key={name} className="glass flex flex-col gap-2.5 p-6">
            <span className="text-[0.64rem] font-extrabold uppercase tracking-[0.14em] text-[var(--text-lo)]">{size}</span>
            <h3 className="text-lg font-extrabold">{name}</h3>
            <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--text-mid)]">
              {items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <span className="mt-auto pt-1">
              <MoreLink to={`${DENTAL_CONTACT}&service=pricing`}>Get pricing →</MoreLink>
            </span>
          </div>
        ))}
      </div>
    </DSection>
    <DSection tone="elev">
      <Head eyebrow="FAQ" title="Pricing questions." />
      <FaqList
        items={[
          ["Do we pay anything during the parallel run?", `No. ${PARALLEL_RUN}`],
          ["How is the acceleration fee set?", "AI scores each claim for propensity to pay. Lower-risk claims cost less, and the cleaner your data, the lower your cost. You see the fee before you choose to fund."],
          ["Do we have to accelerate every claim?", "No. You choose which claims to fund, if any. Conversion and ERA Processing work on their own."],
          ["Is there a long-term contract?", "We'll cover terms in your working session."],
        ]}
      />
    </DSection>
    <DentalCtaBand title="Get pricing on your volume." body="Send a month of remittance and we'll come back with pricing built on your actual mix." />
  </DentalLayout>
);

/* ---------------------------------------------------------------- Onboarding */

export const DentalOnboardingPage = () => (
  <DentalLayout>
    <SeoHead
      title="How Dental Onboarding Works | ClaimARC"
      description="A documented playbook, your posting rules encoded, and a free parallel run until the numbers prove themselves. How dental practices, groups and DSOs get started with ClaimARC."
      path="/dental/onboarding"
    />
    <HeroSimple
      eyebrow="How onboarding works"
      title={
        <>
          Drops into your workflow. <Grad>Doesn't replace it.</Grad>
        </>
      }
      lede="A documented playbook, your rules encoded, and a free parallel run until the numbers prove themselves. Nothing about how your front desk works has to change on day one."
    />
    <DSection tone="elev">
      <Head eyebrow="The playbook" title="Six steps from first call to accelerated cash." />
      <ol className="grid gap-2.5">
        {(
          [
            ["Working session", "We review a sample of your EOBs, checks, letters and ERAs, and your payer mix."],
            ["Implementation playbook", "Connectivity, security, SLAs and escalation paths documented end to end before a single file moves."],
            ["Your rules, encoded", "Posting logic, payer mappings, exception handling and adjustment codes set to your specifications."],
            ["Connectivity", "SFTP from your lockbox, bank or scanner; ERA feeds from your clearinghouse. Bank, clearinghouse and lockbox agnostic."],
            ["Free parallel run", PARALLEL_RUN],
            ["Go live, then accelerate", "Switch posting over, then turn on the Accelerator for the claims you choose."],
          ] as [string, string][]
        ).map(([h, p], i) => (
          <li key={h} className="glass grid grid-cols-[40px_1fr] items-start gap-3.5 px-5 py-4">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-[var(--arc-1)] text-sm font-extrabold">{i + 1}</span>
            <div>
              <h3 className="font-extrabold">{h}</h3>
              <p className="mt-1 text-sm text-[var(--text-mid)]">{p}</p>
            </div>
          </li>
        ))}
      </ol>
    </DSection>
    <DSection>
      <Head eyebrow="What your team does" title="Less than you'd expect." />
      <DiffGrid
        items={[
          ["Your office manager", "Shares sample files and signs off on the posting rules."],
          ["Your IT or PMS admin", "Confirms where 835s should land."],
          ["Your billing lead", "Reviews parallel-run output against current posting."],
          ["ClaimARC", "Everything else, with a named contact and documented escalation paths."],
        ]}
      />
    </DSection>
    <DentalCtaBand title="Start with a working session." body="Thirty minutes, a recent remittance file, and a clear plan." />
  </DentalLayout>
);

/* ----------------------------------------------------------------------- FAQ */

export const DentalFaqPage = () => (
  <DentalLayout>
    <SeoHead
      title="Dental FAQ — Systems, Paper, Acceleration, Compliance | ClaimARC"
      description="Straight answers on practice management systems, paper EOBs, the Claims Accelerator and true-up, HIPAA compliance, Medicaid dental remittance and onboarding."
      path="/dental/faq"
    />
    <HeroSimple eyebrow="Dental FAQ" title="Questions dental teams ask." lede="Straight answers on systems, paper, acceleration, compliance and onboarding." />
    <DSection tone="elev">
      <FaqList items={FAQ} />
    </DSection>
    <DentalCtaBand title="Have a question that isn't here?" body="Ask it in a working session. Bring a remittance file and we'll answer with your data." />
    <SourceList keys={["hpiMcd"]} />
  </DentalLayout>
);

/* ------------------------------------------------------------------ Insights */

export const DentalInsightsPage = () => (
  <DentalLayout>
    <SeoHead
      title="Dental Insights — Revenue Cycle by the Numbers | ClaimARC"
      description="Short reads on dental remittance, payment timing and DSO back offices, built on the CAQH Index, CMS, the ADA Health Policy Institute and state law."
      path="/dental/insights"
    />
    <HeroSimple
      eyebrow="Dental insights"
      title="Dental revenue cycle, by the numbers."
      lede="Short reads built on neutral sources: the CAQH Index, CMS, the ADA Health Policy Institute and state law."
    />
    <DSection tone="elev">
      <div className="grid gap-4 md:grid-cols-3">
        {ARTICLES.map((a) => (
          <ArticleCard key={a.slug} a={a} />
        ))}
      </div>
    </DSection>
    <DentalCtaBand title="Want these numbers for your practice?" body="Run the calculators, or bring a remittance file to a working session." />
  </DentalLayout>
);

export const DentalArticlePage = () => {
  const { slug } = useParams();
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return <NotFound />;
  return (
    <DentalLayout>
      <SeoHead title={`${a.title} | ClaimARC Dental`} description={a.dek} path={`/dental/insights/${a.slug}`} ogType="article" />
      <HeroSimple eyebrow={`Insights · ${a.tag}`} title={a.title} lede={a.dek} />
      <section className="surface-flat pb-14">
        <div className="shell">
          <article className="max-w-[720px]">
            {a.body.map((b, i) => (
              <div key={i}>
                {b.h && <h2 className="display mt-8 text-[1.35rem] text-[var(--text-hi)]">{b.h}</h2>}
                <p className="mt-4 text-[1.02rem] leading-[1.75] text-[var(--text-mid)]">{b.p}</p>
              </div>
            ))}
            <p className="mt-8">
              <MoreLink to="/dental/insights">← All insights</MoreLink>
            </p>
          </article>
        </div>
      </section>
      <SourceList keys={a.src} />
      <DentalCtaBand title="See what this means for your practice." body="Bring a recent remittance file to a working session." />
    </DentalLayout>
  );
};
