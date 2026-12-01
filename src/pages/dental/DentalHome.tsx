import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SeoHead from "@/components/SeoHead";
import DentalLayout from "@/components/dental/DentalLayout";
import {
  ArticleCard,
  Benchmark,
  CompleteSolution,
  DentalCtaBand,
  DEyebrow,
  DSection,
  FaqList,
  FlowDiagram,
  Grad,
  Head,
  HeroSplit,
  LinkCard,
  MoreLink,
  SecondaryCta,
  PrimaryCta,
  SourceList,
  StatCards,
  Steps,
  UseCaseCard,
  btnGhost,
  btnPrimary,
} from "@/components/dental/blocks";
import { ACCELERATED_DAYS, money } from "@/components/dental/model";
import { ARTICLES, FAQ, USE_CASES } from "@/content/dental";
import { DENTAL_CONTACT } from "@/config/site";

function Teaser() {
  const [monthly, setMonthly] = useState(52200);
  const daily = monthly / 30;
  return (
    <div className="glass grid items-center gap-7 p-7 md:grid-cols-2">
      <div>
        <DEyebrow>Savings calculator</DEyebrow>
        <h2 className="display mt-3 text-[1.6rem] leading-[1.15]">How much is sitting in your AR right now?</h2>
        <p className="mt-2.5 text-[var(--text-mid)]">
          Move the slider. The full calculator adds staff time, your labor cost and your own days to payment.
        </p>
        <div className="mt-5">
          <label htmlFor="teaser-pay" className="text-sm font-semibold text-[var(--text-lo)]">
            Insurance payments per month: <b className="text-[var(--text-hi)]">{money.format(monthly)}</b>
          </label>
          <input
            id="teaser-pay"
            type="range"
            min={10000}
            max={500000}
            step={5000}
            value={monthly}
            onChange={(e) => setMonthly(Number(e.target.value) || 10000)}
            className="mt-2 w-full"
          />
        </div>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link to="/dental/calculator" className={btnPrimary}>
            Savings calculator <ArrowRight size={15} />
          </Link>
          <Link to="/dental/paper-calculator" className={btnGhost}>
            Paper workload calculator
          </Link>
        </div>
      </div>
      <div className="grid gap-2.5">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
          <div className="text-[0.64rem] font-extrabold uppercase tracking-[0.12em] text-[var(--text-lo)]">Tied up at 30 days</div>
          <div className="mt-1 text-[1.9rem] font-extrabold tabular-nums text-[var(--cost)]" aria-live="polite">
            {money.format(daily * 30)}
          </div>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
          <div className="text-[0.64rem] font-extrabold uppercase tracking-[0.12em] text-[var(--text-lo)]">Freed up with ClaimARC</div>
          <div className="mt-1 text-[1.9rem] font-extrabold tabular-nums text-[var(--arc-3)]" aria-live="polite">
            {money.format(daily * (30 - ACCELERATED_DAYS))}
          </div>
        </div>
      </div>
    </div>
  );
}

const DentalHome = () => (
  <DentalLayout>
    <SeoHead
      title="Dental Claims Acceleration — Get Paid in 1 Business Day | ClaimARC"
      description="ClaimARC converts paper EOBs, checks and letters, posts every dental ERA, and advances insurance cash in 1 business day (target) instead of 30+ days. For practices, groups and DSOs."
      path="/dental"
    />

    <HeroSplit
      eyebrow="Dental revenue cycle · Practices, groups & DSOs"
      title={
        <>
          Get paid in 1 business day.
          <br />
          <Grad>Not 30+.</Grad>
        </>
      }
      lede="ClaimARC's AI scores every dental claim and advances the cash in 1 business day (target) instead of the 30+ days you wait on payers now. Claim-to-cash conversion and ERA processing feed it, covering every paper EOB, check, letter, EFT, ACH and ERA your practice receives."
      ctas={
        <>
          <PrimaryCta to="/dental/calculator">Run your numbers</PrimaryCta>
          <SecondaryCta to={DENTAL_CONTACT}>Book a working session</SecondaryCta>
        </>
      }
      side={<FlowDiagram />}
    />

    <DSection tone="elev">
      <Head
        eyebrow="Dental by the numbers"
        title={
          <>
            Dental is a <Grad>$189 billion</Grad> business still running on paper.
          </>
        }
        intro="Dental insurers lag the rest of healthcare on electronic payment, and the gap lands on your front desk."
      />
      <StatCards
        items={[
          { value: "33%", label: "of dental claim payments are electronic", source: "caqh", compare: "Medical: 78%" },
          { value: "39%", label: "of dental remittance advice arrives as an ERA", source: "caqh", compare: "Medical: 87%" },
          { value: "$6.6B", label: "spent on dental administrative transactions a year", source: "caqh", compare: "5.2 billion transactions" },
          { value: "$1.9B", label: "in savings still available from automating dental transactions", source: "caqh" },
        ]}
      />
    </DSection>

    <DSection>
      <Head
        eyebrow="The wait"
        title="Your money is earned at the chair. Then it waits."
        intro="State law gives dental insurers weeks to pay a clean claim, longer on paper. ClaimARC's funding target is one business day."
      />
      <Benchmark />
    </DSection>

    <DSection tone="elev">
      <Head
        eyebrow="The complete solution"
        title={
          <>
            Paper and electronic. <Grad>One vendor.</Grad>
          </>
        }
        intro="Most posting tools assume your payers have already switched to EFT and leave the rest to your front desk. With two-thirds of dental claim payments still not electronic, we help bridge the gap and streamline the process for you."
      />
      <CompleteSolution />
    </DSection>

    <DSection>
      <Head
        eyebrow="What we do for dental"
        title="Three services. One data layer."
        intro="Converting your paper and posting your ERAs produces two things: clean 835s for your team, and the remittance data our AI uses to price acceleration. Same workflow, two outputs."
      />
      <div className="grid gap-4 md:grid-cols-3">
        <LinkCard to="/dental/eob-conversion" tag="Paper → posted" title="Claim to Cash Conversion" body="Paper EOBs, checks and correspondence become clean, auto-postable 835s with your rules applied. 99.7% accuracy (ClaimARC data)." />
        <LinkCard to="/dental/era-processing" tag="Electronic → posted" title="ERA Processing" body="Every dental payer's 835s normalized, reconciled to deposits and posted to your PMS." />
        <LinkCard to="/dental/accelerator" badge="Powered by your data" title="Claims Accelerator" body="Get paid in 1 business day (target), priced by AI per claim from your own remittance history." />
      </div>
    </DSection>

    <DSection tone="elev">
      <Head
        eyebrow="Who it's for"
        title="From one chair to forty-five locations."
        intro="Three examples, modeled with our savings calculator. Your numbers will differ; the calculator uses yours."
      />
      <div className="grid gap-4 lg:grid-cols-3">
        {USE_CASES.map((u) => (
          <UseCaseCard key={u.key} u={u} />
        ))}
      </div>
    </DSection>

    <DSection>
      <div className="glass grid items-start gap-8 p-7 md:p-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <DEyebrow>An operating business first</DEyebrow>
          <h2 className="display mt-3 text-[1.6rem] leading-[1.15] md:text-[1.9rem]">AI on top of a process that already works.</h2>
          <p className="mt-3 text-[var(--text-mid)]">
            ClaimARC was built by people with careers inside healthcare revenue cycle, and it grew out of a partnership with a leading
            EHR platform. Machine learning handles a real share of the work. Where the models reach their limit, our claims specialists
            close the gap, so every anomaly gets a real answer.
          </p>
          <p className="mt-4">
            <MoreLink to="/dental/why-claimarc">Why ClaimARC for dental →</MoreLink>
          </p>
        </div>
        <div className="grid gap-2.5">
          {(
            [
              ["AI layer", "var(--arc-2)", "border-[rgba(57,147,213,0.45)] bg-[rgba(57,147,213,0.07)]", "ML data lifting, propensity-to-pay scoring and auto-posting. Every remittance processed makes it sharper."],
              ["Specialists", "var(--arc-3)", "border-white/[0.08]", "Trained claims specialists handle what the models can't, under a 98.5% contracted accuracy SLA (ClaimARC data)."],
              ["Foundation", "var(--text-lo)", "border-white/[0.08]", "SOC 2 Type II and HIPAA compliant handling of PHI and payment data."],
            ] as [string, string, string, string][]
          ).map(([lv, c, cls, p]) => (
            <div key={lv} className={`grid items-center gap-3.5 rounded-xl border px-4 py-3.5 sm:grid-cols-[110px_1fr] ${cls}`}>
              <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.12em]" style={{ color: c }}>
                {lv}
              </span>
              <p className="text-sm text-[var(--text-mid)]">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </DSection>

    <DSection tone="elev">
      <Teaser />
    </DSection>

    <DSection>
      <Head eyebrow="Getting started" title="No disruption. No commitment until the numbers prove out." />
      <Steps
        items={[
          ["Send sample files", "A few weeks of EOBs, checks and ERAs."],
          ["We encode your rules", "Posting logic, payer mappings, adjustment codes."],
          ["Free parallel run", "At no cost, with up to 3 rounds of conversion testing. Most clients need 1 or 2."],
          ["Go live", "Commit only when output meets your bar."],
        ]}
      />
      <p className="mt-5">
        <MoreLink to="/dental/onboarding">How onboarding works →</MoreLink>
      </p>
    </DSection>

    <DSection tone="elev">
      <Head eyebrow="FAQ" title="Questions dental teams ask." />
      <FaqList items={FAQ.slice(0, 4)} />
      <p className="mt-5">
        <MoreLink to="/dental/faq">All questions →</MoreLink>
      </p>
    </DSection>

    <DSection>
      <Head eyebrow="Insights" title="Dental revenue cycle, by the numbers." />
      <div className="grid gap-4 md:grid-cols-3">
        {ARTICLES.map((a) => (
          <ArticleCard key={a.slug} a={a} />
        ))}
      </div>
    </DSection>

    <DentalCtaBand
      title="Dental gets paid differently. Your revenue cycle partner should know that."
      body="Bring a recent remittance file. We'll show you what posting and payment timing look like with ClaimARC."
    />
    <SourceList keys={["caqh", "cms", "fl"]} />
  </DentalLayout>
);

export default DentalHome;
