import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/SeoHead";
import Reveal from "@/components/marketing/Reveal";
import CtaBand from "@/components/marketing/CtaBand";
import DsoCalculator from "@/components/marketing/DsoCalculator";
import { Eyebrow, Section, SectionHeading } from "@/components/marketing/primitives";
import { FaqList } from "@/components/dental/blocks";
import {
  MED_ARTICLES,
  MED_FAQ,
  MED_SRC,
  MED_USE_CASES,
  PARALLEL_RUN,
  cashUnlocked,
  type MedArticle,
  type MedSourceKey,
  type MedUseCase,
} from "@/content/medical";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("en-US");

/* ------------------------------------------------------------ Shared blocks */

function PageHero({ eyebrow, title, lede, children }: { eyebrow: string; title: ReactNode; lede: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <div className="arc-wash-hero" aria-hidden="true" />
      <div className="shell relative py-20 md:py-28">
        <Reveal>
          <Eyebrow tone="arc" className="mb-5">
            {eyebrow}
          </Eyebrow>
          <h1 className="display max-w-4xl text-balance text-4xl leading-[1.06] md:text-[3.4rem]">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-mid)]">{lede}</p>
          {children}
        </Reveal>
      </div>
    </section>
  );
}

export function MedSources({ keys }: { keys: MedSourceKey[] }) {
  if (!keys.length) return null;
  return (
    <section className="surface-flat border-t border-white/[0.06] py-8">
      <div className="shell">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[var(--text-lo)]">Sources</p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--text-lo)]">
          {keys.map((k) => (
            <li key={k}>
              {MED_SRC[k].name}.
              {MED_SRC[k].url && (
                <>
                  {" "}
                  <a href={MED_SRC[k].url} target="_blank" rel="noopener noreferrer" className="break-all text-[var(--text-mid)] underline-offset-2 hover:underline">
                    {MED_SRC[k].url!.replace("https://", "")}
                  </a>
                </>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export const MedArticleCard = ({ a }: { a: MedArticle }) => (
  <Link
    to={`/insights/${a.slug}`}
    className="glass group flex flex-col gap-2.5 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20 motion-reduce:transform-none"
  >
    <span className="text-[0.64rem] font-extrabold uppercase tracking-[0.14em] text-[var(--text-lo)]">{a.tag}</span>
    <h3 className="display text-xl leading-snug text-[var(--text-hi)] group-hover:text-[var(--arc-1)]">{a.title}</h3>
    <p className="text-sm text-[var(--text-mid)]">{a.dek}</p>
    <span className="mt-auto pt-1 text-sm font-bold text-[var(--arc-1)]">Read →</span>
  </Link>
);

/* -------------------------------------------------------------- Article page */

export const MedArticleView = ({ a }: { a: MedArticle }) => (
  <Layout>
    <SeoHead title={`${a.title} | ClaimARC Insights`} description={a.dek} path={`/insights/${a.slug}`} ogType="article" />
    <PageHero eyebrow={`Insights · ${a.tag}`} title={a.title} lede={a.dek} />
    <section className="surface-flat pb-16">
      <div className="shell">
        <article className="max-w-[720px]">
          {a.body.map((b, i) => (
            <div key={i}>
              {b.h && <h2 className="display mt-9 text-[1.45rem] text-[var(--text-hi)]">{b.h}</h2>}
              <p className="mt-4 text-[1.05rem] leading-[1.75] text-[var(--text-mid)]">{b.p}</p>
            </div>
          ))}
          <p className="mt-10">
            <Link to="/insights" className="text-sm font-bold text-[var(--arc-1)] underline-offset-4 hover:underline">
              ← All insights
            </Link>
          </p>
        </article>
      </div>
    </section>
    <MedSources keys={a.src} />
    <CtaBand headline="See what this means for" highlight="your organization." subhead="Bring a recent remittance file to a working session." />
  </Layout>
);

/* ---------------------------------------------------------------- Use cases */

function UseCaseCard({ u }: { u: MedUseCase }) {
  const q = `?claims=${u.m.claims}&avg=${u.m.avg}&dso=${u.m.dso}`;
  return (
    <div className="glass flex flex-col gap-4 p-7">
      <div>
        <span className="inline-block rounded-full border border-white/15 bg-white/[0.04] px-2 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-[0.14em] text-[var(--text-mid)]">
          Illustrative example
        </span>
        <h2 className="display mt-3 text-2xl text-[var(--text-hi)]">{u.title}</h2>
        <p className="mt-1 text-sm text-[var(--text-lo)]">{u.profile}</p>
      </div>
      <p className="text-sm leading-relaxed text-[var(--text-mid)]">
        {u.who} {u.problem}
      </p>
      <div>
        <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-[var(--text-lo)]">What ClaimARC does</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-mid)]">
          {u.doing.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
      <div className="mt-auto grid grid-cols-2 gap-2.5">
        <div className="grid gap-0.5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
          <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.1em] text-[var(--text-lo)]">Days to cash</span>
          <b className="text-lg tabular-nums text-[var(--text-hi)]">
            {u.m.dso} → <span className="text-[var(--arc-3)]">1</span>
          </b>
          <small className="text-[0.7rem] text-[var(--text-lo)]">funding target</small>
        </div>
        <div className="grid gap-0.5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
          <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.1em] text-[var(--text-lo)]">Cash unlocked</span>
          <b className="text-lg tabular-nums text-[var(--arc-1)]">{money.format(cashUnlocked(u.m))}</b>
          <small className="text-[0.7rem] text-[var(--text-lo)]">modeled</small>
        </div>
      </div>
      <p className="text-xs text-[var(--text-lo)]">
        Modeled with the cash calculator: {num.format(u.m.claims)} claims a month at {money.format(u.m.avg)} average, {u.m.dso} days to
        payment today.
      </p>
      <Link to={`/calculator${q}`} className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--arc-1)] hover:underline">
        Run these numbers <ArrowRight size={14} />
      </Link>
    </div>
  );
}

export const MedUseCasesPage = () => (
  <Layout>
    <SeoHead
      title="Use Cases — Physician Groups, Specialty Practices and Health Systems | ClaimARC"
      description="Illustrative examples of how a physician group, a specialty practice or surgery center, and a health system use ClaimARC for paper conversion, ERA processing and claim payment acceleration."
      path="/use-cases"
    />
    <PageHero
      eyebrow="Use cases"
      title={
        <>
          From one group practice <span className="arc-text">to a health system.</span>
        </>
      }
      lede="Three illustrative examples of how medical organizations use ClaimARC, modeled with the same math as our cash calculator. They are illustrations, not client results. Run the calculator with your own numbers."
    />
    <Section tone="elev" className="!pt-6 md:!pt-10">
      <div className="grid gap-5 lg:grid-cols-3">
        {MED_USE_CASES.map((u) => (
          <UseCaseCard key={u.key} u={u} />
        ))}
      </div>
    </Section>
    <CtaBand headline="Which one looks like" highlight="your organization?" subhead="We'll model yours in a working session, with your files and your numbers." />
    <MedSources keys={["kodiak"]} />
  </Layout>
);

/* ---------------------------------------------------------------- Calculator */

export const MedCalculatorPage = () => (
  <Layout>
    <SeoHead
      title="Cash Calculator — What Faster Claim Payment Unlocks | ClaimARC"
      description="Enter your monthly claims, average payment and days to payment, and see how much cash a 1-business-day funding target frees up. Instant, no email required."
      path="/calculator"
    />
    <PageHero
      eyebrow="Cash calculator"
      title={
        <>
          How much of your cash is <span className="arc-text">waiting on payers?</span>
        </>
      }
      lede="Pick a preset or drag the sliders to your numbers. See the cash a 1-business-day funding target unlocks. Instant, no email required."
    />
    <Section tone="light" className="!pt-4 md:!pt-6">
      <DsoCalculator />
      <p className="mt-6 text-center text-xs text-[var(--text-lo)]">
        Estimates for planning, not a quote. Results depend on payer mix and claim quality.
      </p>
    </Section>
    <CtaBand headline="Want this with" highlight="your real remittance?" subhead="Bring a month of remittance to a working session and we'll model it." />
  </Layout>
);

/* ---------------------------------------------------------------------- FAQ */

export const MedFaqPage = () => (
  <Layout>
    <SeoHead
      title="FAQ — Systems, Paper, Acceleration and Compliance | ClaimARC"
      description="Straight answers on practice management and patient accounting systems, paper EOBs and correspondence, the Claims Accelerator and true-up, HIPAA compliance and onboarding."
      path="/faq"
    />
    <PageHero eyebrow="FAQ" title="Questions revenue cycle teams ask." lede="Straight answers on systems, paper, acceleration, compliance and onboarding." />
    <Section tone="elev" className="!pt-6 md:!pt-10">
      <div className="max-w-3xl">
        <FaqList items={MED_FAQ} />
      </div>
    </Section>
    <CtaBand headline="Have a question" highlight="that isn't here?" subhead="Ask it in a working session. Bring a remittance file and we'll answer with your data." />
  </Layout>
);

/* ------------------------------------------------------------------ Pricing */

const pricingRows: [string, string, string, boolean][] = [
  ["Claim to Cash Conversion", "On your monthly paper and correspondence volume", "Indexing and categorization, 835 output with your rules, 24/48-hour turnaround, 98.5% contracted SLA, 7-year archive", false],
  ["ERA Processing", "On your monthly ERA volume", "Normalization across payers, deposit reconciliation, exception queue, posting, archive", false],
  ["Claims Accelerator", "AI-priced fee per claim you fund", "1 business day funding target, bi-directional true-up, no new debt or covenants", true],
  ["Contract Intelligence", "Scoped to the payer contracts you benchmark", "Contracts benchmarked against nationwide market rates, underpayment surfaced claim by claim", false],
];

export const MedPricingPage = () => (
  <Layout>
    <SeoHead
      title="Pricing — Priced on Your Volume, Acceleration Priced per Claim | ClaimARC"
      description="ClaimARC pricing is built on your monthly paper, correspondence and ERA volume, with acceleration priced by AI per claim you choose to fund. Free parallel run before you commit."
      path="/pricing"
    />
    <PageHero
      eyebrow="Pricing"
      title={
        <>
          Priced on your volume. <span className="arc-text">Acceleration priced by AI, per claim.</span>
        </>
      }
      lede="No setup surprises and no commitment until a free parallel run proves the output. Acceleration fees apply only to the claims you choose to fund, and you see the fee before you choose."
    />
    <Section tone="elev" className="!pt-6 md:!pt-10">
      <SectionHeading eyebrow="How it's priced" title="Four services. Each priced on what drives its cost." />
      <div className="mt-10 grid gap-3 md:hidden">
        {pricingRows.map(([s, how, inc, hl]) => (
          <div key={s} className={`glass p-4 text-sm ${hl ? "bg-[rgba(0,200,230,0.06)]" : ""}`}>
            <h3 className="font-semibold text-[var(--text-hi)]">{s}</h3>
            <p className="mt-2 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-[var(--text-lo)]">How it's priced</p>
            <p className="mt-0.5 text-[var(--text-mid)]">{how}</p>
            <p className="mt-2 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-[var(--text-lo)]">What's included</p>
            <p className="mt-0.5 text-[var(--text-mid)]">{inc}</p>
          </div>
        ))}
      </div>
      <div className="glass mt-10 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-[0.66rem] font-extrabold uppercase tracking-[0.12em] text-[var(--text-lo)]">
              <th className="px-5 py-3.5">Service</th>
              <th className="px-5 py-3.5">How it's priced</th>
              <th className="px-5 py-3.5">What's included</th>
            </tr>
          </thead>
          <tbody className="text-[var(--text-mid)]">
            {pricingRows.map(([s, how, inc, hl]) => (
              <tr key={s} className={`border-t border-white/[0.08] ${hl ? "bg-[rgba(0,200,230,0.06)]" : ""}`}>
                <td className="px-5 py-4 font-semibold text-[var(--text-hi)]">{s}</td>
                <td className="px-5 py-4">{how}</td>
                <td className="px-5 py-4">{inc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
    <Section tone="light">
      <div className="grid gap-5 md:grid-cols-3">
        {(
          [
            ["Free parallel run", PARALLEL_RUN],
            ["You choose what to fund", "Acceleration is optional and claim by claim. Conversion and ERA Processing work on their own."],
            ["Cleaner data, lower cost", "AI scores each claim for propensity to pay. Lower-risk claims cost less, and the fee is shown before you fund."],
          ] as [string, string][]
        ).map(([h, p]) => (
          <div key={h} className="glass p-6">
            <h3 className="text-lg font-extrabold text-[var(--text-hi)]">{h}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-mid)]">{p}</p>
          </div>
        ))}
      </div>
    </Section>
    <Section tone="elev">
      <SectionHeading eyebrow="FAQ" title="Pricing questions." />
      <div className="mt-8 max-w-3xl">
        <FaqList
          items={[
            ["Do we pay anything during the parallel run?", `No. ${PARALLEL_RUN}`],
            ["How is the acceleration fee set?", "AI scores each claim for propensity to pay. Lower-risk claims cost less, and the cleaner your data, the lower your cost. You see the fee before you choose to fund."],
            ["Do we have to accelerate every claim?", "No. You choose which claims to fund, if any. Conversion and ERA Processing work on their own."],
            ["Is there a long-term contract?", "We'll cover terms in your working session."],
          ]}
        />
      </div>
    </Section>
    <CtaBand headline="Get pricing on" highlight="your volume." subhead="Send a month of remittance and we'll come back with pricing built on your actual mix." />
  </Layout>
);
