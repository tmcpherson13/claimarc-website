import { useMemo, useState } from "react";
import { DENTAL_CONTACT } from "@/config/site";
import { PrimaryCta, Disclosure } from "./blocks";
import SliderInput from "./SliderInput";
import { model, money, num } from "./model";

function Out({ k, v, s, tone }: { k: string; v: string; s: string; tone?: "warm" | "good" }) {
  const cls =
    tone === "warm"
      ? "border-[rgba(255,143,102,0.35)] bg-[rgba(255,143,102,0.06)] [&_.v]:text-[var(--cost)]"
      : tone === "good"
        ? "border-[rgba(126,217,87,0.35)] bg-[rgba(126,217,87,0.06)] [&_.v]:text-[var(--arc-3)]"
        : "border-white/[0.08] bg-white/[0.02]";
  return (
    <div className={`flex flex-col rounded-xl border p-3.5 ${cls}`}>
      <div className="text-[0.62rem] font-extrabold uppercase tracking-[0.08em] text-[var(--text-lo)]">{k}</div>
      <div className="v mt-auto pt-1.5 text-[1.4rem] font-extrabold leading-tight tabular-nums" aria-live="polite">
        {v}
      </div>
      <div className="mt-1 text-[0.7rem] text-[var(--text-lo)]">{s}</div>
    </div>
  );
}

export { Out };

const PanelLabel = ({ n, title, accent }: { n: number; title: string; accent: string }) => (
  <div className="flex items-center gap-2.5">
    <span className="flex h-6 w-6 items-center justify-center rounded-full border-[1.5px] text-xs font-extrabold" style={{ borderColor: accent }}>
      {n}
    </span>
    <h2 className="text-lg font-extrabold">{title}</h2>
  </div>
);

const SavingsCalculator = () => {
  const [claims, setClaims] = useState(360);
  const [pay, setPay] = useState(145);
  const [hrs, setHrs] = useState(6);
  const [rate, setRate] = useState(21);
  const [days, setDays] = useState(30);

  const r = useMemo(() => model({ claims, pay, hrs, rate, days }), [claims, pay, hrs, rate, days]);
  const pct = r.postToday > 0 ? Math.round((r.postSave / r.postToday) * 100) : 0;

  return (
    <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
      <div className="glass grid gap-5 self-start p-6">
        <SliderInput id="calc-claims" label="Monthly insurance claims" min={50} max={20000} step={50} value={claims} onChange={setClaims} display={num.format(claims)} caption={`About ${num.format(Math.round(claims / 30))} claims a day.`} />
        <SliderInput id="calc-pay" label="Avg payment per claim" min={50} max={500} step={5} value={pay} onChange={setPay} display={money.format(pay)} />
        <SliderInput id="calc-hrs" label="Staff hours a week on posting" min={0} max={500} step={1} value={hrs} onChange={setHrs} display={num.format(hrs)} caption="Paper and electronic combined, across all locations." />
        <SliderInput id="calc-rate" label="Hourly cost of posting staff" min={15} max={60} step={1} value={rate} onChange={setRate} display={`$${rate}/hr`} caption="PayScale average for dental insurance billers is $21.41 (2026), before taxes and benefits. Set it to yours." />
        <SliderInput id="calc-days" label="Days to insurance payment today" min={5} max={60} step={1} value={days} onChange={setDays} display={num.format(days)} caption="Industry typical is 30 days or more. Set it to yours." />
      </div>

      <div className="grid content-start gap-3.5">
        <PanelLabel n={1} title="Processing savings" accent="var(--arc-1)" />
        <div className="glass p-4">
          <div className="grid gap-2.5 sm:grid-cols-3">
            <Out k="You spend today" v={money.format(r.postToday)} s="posting labor / year" tone="warm" />
            <Out k="With ClaimARC" v={money.format(r.postWith)} s="paper + electronic" />
            <Out k="You save" v={money.format(r.postSave)} s="per year" tone="good" />
          </div>
          <p className="mt-3 text-center text-sm font-bold">That's {pct}% of your posting cost back.</p>
          <p className="mt-1 text-center text-xs text-[var(--text-mid)]">Includes your paper EOBs, checks and letters, not just the electronic half.</p>
          <Disclosure summary="What's in this number" className="mt-3 text-[0.82rem]">
            Your posting hours × 52 weeks × your hourly cost, cut by half. The 50% comes from the CAQH Index 2024: dental providers
            spend about 6 minutes and $3.70 handling a manual remittance, against 3 minutes and $1.73 electronically. CAQH counts only
            the labor of the transaction itself, so this is a conservative estimate of what ClaimARC removes.
          </Disclosure>
        </div>

        <p className="text-sm font-bold text-[var(--arc-1)]">And here's what the same data makes possible:</p>

        <PanelLabel n={2} title="Cash accelerated" accent="var(--arc-1)" />
        <div className="glass p-4" style={{ borderColor: "rgba(0,200,230,0.28)" }}>
          <div className="grid gap-2.5 sm:grid-cols-3">
            <Out k="Waiting on payers today" v={money.format(r.tied)} s={`at ${num.format(days)} days`} tone="warm" />
            <Out k="With ClaimARC" v={money.format(r.tiedWith)} s="at 1 business day (target)" />
            <Out k="Cash freed up" v={money.format(r.freed)} s="available now" tone="good" />
          </div>
          <p className="mt-3 text-center text-sm font-bold text-[var(--arc-1)]">
            {r.freed > 0 ? `Every month you wait, about ${money.format(r.freed)} stays with your payers.` : "You're already at Accelerator speed."}
          </p>
          <Disclosure summary="How we calculated this" className="mt-3 text-[0.82rem]">
            Your monthly insurance payments divided into a daily amount, held for your current days to payment versus 1 business day,
            ClaimARC's Accelerator funding target. Most claims fund same- or next-day; some get extra review depending on payer and
            score.
          </Disclosure>
        </div>

        <div className="glass flex flex-wrap items-center justify-center gap-3 p-5">
          <PrimaryCta to={DENTAL_CONTACT} />
        </div>
      </div>
    </div>
  );
};

export default SavingsCalculator;
