import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { PrimaryCta, Disclosure } from "./blocks";
import SliderInput from "./SliderInput";
import { Out } from "./SavingsCalculator";
import { money, num, paperModel } from "./model";

const PaperCalculator = () => {
  const [paper, setPaper] = useState(150);
  const [paperMin, setPaperMin] = useState(10);
  const [letters, setLetters] = useState(40);
  const [letterMin, setLetterMin] = useState(6);
  const [eraEx, setEraEx] = useState(80);
  const [eraExMin, setEraExMin] = useState(4);
  const [rate, setRate] = useState(21);

  const r = useMemo(
    () => paperModel({ paper, paperMin, letters, letterMin, eraEx, eraExMin, rate }),
    [paper, paperMin, letters, letterMin, eraEx, eraExMin, rate],
  );
  const fteText = r.fte >= 1 ? `about ${r.fte.toFixed(1)} full-time positions` : `about ${Math.round(r.fte * 100)}% of a full-time position`;

  return (
    <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
      <div className="glass grid gap-5 self-start p-6">
        <SliderInput id="p-paper" label="Paper EOBs and checks a month" min={0} max={5000} step={10} value={paper} onChange={setPaper} display={num.format(paper)} caption="Everything that arrives in the mail or a lockbox." />
        <SliderInput id="p-paper-min" label="Minutes to handle each one" min={1} max={20} step={1} value={paperMin} onChange={setPaperMin} display={`${paperMin} min`} caption="CAQH Index 2024: dental providers spend about 6 minutes on a manual remittance and 4 on a manual payment." />
        <SliderInput id="p-letters" label="Letters and correspondence a month" min={0} max={2000} step={10} value={letters} onChange={setLetters} display={num.format(letters)} caption="Denials, requests for records, overpayment notices." />
        <SliderInput id="p-letter-min" label="Minutes to handle each letter" min={1} max={30} step={1} value={letterMin} onChange={setLetterMin} display={`${letterMin} min`} caption="Your estimate." />
        <SliderInput id="p-era" label="ERAs needing a manual touch a month" min={0} max={5000} step={10} value={eraEx} onChange={setEraEx} display={num.format(eraEx)} caption="Mismatches, splits, unposted lines." />
        <SliderInput id="p-era-min" label="Minutes per ERA exception" min={1} max={20} step={1} value={eraExMin} onChange={setEraExMin} display={`${eraExMin} min`} caption="Your estimate." />
        <SliderInput id="p-rate" label="Hourly cost of posting staff" min={15} max={60} step={1} value={rate} onChange={setRate} display={`$${rate}/hr`} caption="PayScale average for dental insurance billers is $21.41 (2026), before taxes and benefits. Set it to yours." />
      </div>

      <div className="grid content-start gap-3.5">
        <div className="glass p-4">
          <div className="grid gap-2.5 sm:grid-cols-3">
            <Out k="Manual hours today" v={num.format(Math.round(r.hrs))} s="per month" tone="warm" />
            <Out k="With ClaimARC" v={num.format(Math.round(r.hrsWith))} s="hours a month left" />
            <Out k="Hours back" v={num.format(Math.round(r.hrsBackYear))} s="per year" tone="good" />
          </div>
          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
            <Out k="Cost today" v={money.format(r.cost)} s="per year" tone="warm" />
            <Out k="Cost with ClaimARC" v={money.format(r.costWith)} s="per year" />
            <Out k="You save" v={money.format(r.save)} s="per year" tone="good" />
          </div>
          <p className="mt-3 text-center text-sm font-bold">That's {fteText} you don't have to hire for.</p>
          <p className="mt-1 text-center text-xs text-[var(--text-mid)]">
            About 6 in 10 dentists recruiting administrative staff call it very or extremely challenging (ADA Health Policy Institute,
            Q4 2025).
          </p>
          <Disclosure summary="How we calculated this" className="mt-3 text-[0.82rem]">
            Each volume × its minutes, summed and converted to hours, × your hourly cost × 12. ClaimARC is assumed to remove half of
            that time, based on the CAQH Index 2024: a manual dental remittance takes about 6 minutes, an electronic one about 3. A
            full-time position is 2,080 hours a year. The paper default of 10 minutes is CAQH's manual remittance plus manual payment
            time; the letter and ERA-exception minutes are your estimates.
          </Disclosure>
        </div>
        <div className="glass flex flex-wrap items-center justify-center gap-4 p-5">
          <PrimaryCta />
          <Link to="/dental/calculator" className="text-sm font-bold text-[var(--dental)] underline underline-offset-4">
            Now see the cash you'd free up →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaperCalculator;
