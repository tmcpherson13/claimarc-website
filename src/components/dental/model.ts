/**
 * Shared modeling for the dental Savings Calculator, Paper Workload
 * Calculator and the modeled use-case examples.
 *
 * AUTOMATION (0.5) comes from the CAQH Index 2024 (CY2023 data): a manual
 * dental remittance takes ~6 min / $3.70 vs ~3 min / $1.73 electronically.
 * ACCELERATED_DAYS (1) is ClaimARC's Accelerator funding target.
 */
export const AUTOMATION = 0.5;
export const ACCELERATED_DAYS = 1;
export const FTE_HOURS_PER_YEAR = 2080;

export interface SavingsInputs {
  /** Monthly insurance claims. */
  claims: number;
  /** Average insurance payment per claim ($). */
  pay: number;
  /** Staff hours per week on posting. */
  hrs: number;
  /** Hourly cost of posting staff ($). */
  rate: number;
  /** Days to insurance payment today. */
  days: number;
}

export interface SavingsResult {
  postToday: number;
  postWith: number;
  postSave: number;
  daily: number;
  tied: number;
  tiedWith: number;
  freed: number;
}

const safe = (n: number) => (Number.isFinite(n) ? n : 0);

export function model(o: SavingsInputs): SavingsResult {
  const postToday = safe(o.hrs * 52 * o.rate);
  const postWith = postToday * (1 - AUTOMATION);
  const daily = safe((o.claims * o.pay) / 30);
  const tied = daily * safe(o.days);
  const tiedWith = daily * ACCELERATED_DAYS;
  return {
    postToday,
    postWith,
    postSave: postToday - postWith,
    daily,
    tied,
    tiedWith,
    freed: Math.max(0, tied - tiedWith),
  };
}

export interface PaperInputs {
  paper: number;
  paperMin: number;
  letters: number;
  letterMin: number;
  eraEx: number;
  eraExMin: number;
  rate: number;
}

export interface PaperResult {
  hrs: number;
  hrsWith: number;
  hrsBackYear: number;
  cost: number;
  costWith: number;
  save: number;
  fte: number;
}

export function paperModel(g: PaperInputs): PaperResult {
  const hrs = safe((g.paper * g.paperMin + g.letters * g.letterMin + g.eraEx * g.eraExMin) / 60);
  const hrsWith = hrs * (1 - AUTOMATION);
  const cost = safe(hrs * g.rate * 12);
  const costWith = safe(hrsWith * g.rate * 12);
  const hrsBackYear = (hrs - hrsWith) * 12;
  return {
    hrs,
    hrsWith,
    hrsBackYear,
    cost,
    costWith,
    save: cost - costWith,
    fte: hrsBackYear / FTE_HOURS_PER_YEAR,
  };
}

export const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
export const num = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
