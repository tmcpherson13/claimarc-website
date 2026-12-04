import { ReactNode, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { DENTAL_CONTACT } from "@/config/site";
import { SRC, type SourceKey, type UseCase, type DentalArticle } from "@/content/dental";
import { model, money, num } from "./model";

/* ------------------------------------------------------------ Typography */

export const Grad = ({ children }: { children: ReactNode }) => (
  <span
    className="bg-clip-text text-transparent"
    style={{ backgroundImage: "linear-gradient(100deg, var(--arc-1) 0%, var(--arc-2) 55%, var(--arc-3) 100%)", WebkitBackgroundClip: "text" }}
  >
    {children}
  </span>
);

export const DEyebrow = ({ children, center = false }: { children: ReactNode; center?: boolean }) => (
  <p className={`eyebrow text-[var(--arc-1)] ${center ? "justify-center" : ""}`}>{children}</p>
);

export function DSection({ children, className = "", tone = "flat" }: { children: ReactNode; className?: string; tone?: "flat" | "elev" }) {
  return (
    <section className={`relative ${tone === "elev" ? "surface-elev" : "surface-flat"} py-14 md:py-20 ${className}`}>
      <div className="shell relative">{children}</div>
    </section>
  );
}

export function Head({ eyebrow, title, intro, center = false }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; center?: boolean }) {
  return (
    <div className={`mb-8 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && <DEyebrow center={center}>{eyebrow}</DEyebrow>}
      <h2 className="display mt-3 text-balance text-[1.7rem] leading-[1.15] md:text-[2.2rem]">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-[var(--text-mid)] md:text-lg">{intro}</p>}
    </div>
  );
}

/* --------------------------------------------------------------- Buttons */

const btn = "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-300";
export const btnPrimary = `${btn} text-white bg-gradient-to-r from-[var(--arc-1)] via-[var(--arc-2)] to-[var(--arc-3)] shadow-[0_10px_30px_-12px_rgba(0,200,230,0.55)] hover:shadow-[0_16px_40px_-12px_rgba(0,200,230,0.7)]`;
export const btnGhost = `${btn} border border-white/15 bg-white/[0.03] text-[var(--text-hi)] hover:border-white/30 hover:bg-white/[0.06]`;

export const PrimaryCta = ({ children = "Book a working session", to = DENTAL_CONTACT }: { children?: ReactNode; to?: string }) => (
  <Link to={to} className={btnPrimary}>
    {children} <ArrowRight size={15} />
  </Link>
);
export const SecondaryCta = ({ children = "Run your numbers", to = "/dental/calculator" }: { children?: ReactNode; to?: string }) => (
  <Link to={to} className={btnGhost}>
    {children}
  </Link>
);

export const MoreLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="text-sm font-bold text-[var(--arc-1)] underline-offset-4 hover:underline">
    {children}
  </Link>
);

export const Trust = () => (
  <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[var(--text-lo)]">
    {["SOC 2 Type II", "HIPAA Compliant", "Patent Pending"].map((t) => (
      <span key={t} className="flex items-center gap-1.5">
        <span className="text-[var(--arc-1)]">●</span>
        {t}
      </span>
    ))}
  </div>
);

/* ----------------------------------------------------------------- Heroes */

const HeroGlow = () => <div aria-hidden="true" className="arc-wash-hero" />;

export function HeroSplit({
  eyebrow,
  title,
  lede,
  side,
  ctas,
}: {
  eyebrow: string;
  title: ReactNode;
  lede: ReactNode;
  side: ReactNode;
  ctas?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden">
      <HeroGlow />
      <div className="shell relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <DEyebrow>{eyebrow}</DEyebrow>
          <h1 className="display mt-4 text-balance text-[2.3rem] leading-[1.05] md:text-[3.3rem]">{title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--text-mid)]">{lede}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {ctas ?? (
              <>
                <PrimaryCta />
                <SecondaryCta />
              </>
            )}
          </div>
          <Trust />
        </div>
        <div className="min-w-0">{side}</div>
      </div>
    </section>
  );
}

export function HeroSimple({ eyebrow, title, lede, center = false, children }: { eyebrow: string; title: ReactNode; lede: ReactNode; center?: boolean; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <HeroGlow />
      <div className={`shell relative py-14 md:py-20 ${center ? "text-center" : ""}`}>
        <div className={`max-w-3xl ${center ? "mx-auto" : ""}`}>
          <DEyebrow center={center}>{eyebrow}</DEyebrow>
          <h1 className="display mt-4 text-balance text-[2.2rem] leading-[1.06] md:text-[3.1rem]">{title}</h1>
          <p className={`mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-mid)] ${center ? "mx-auto" : ""}`}>{lede}</p>
          {children}
        </div>
      </div>
    </section>
  );
}

export function BigStat({ value, cap, note }: { value: ReactNode; cap: string; note: string }) {
  return (
    <div className="glass p-8">
      <p className="display text-[3rem] leading-none md:text-[4rem]">
        <Grad>{value}</Grad>
      </p>
      <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-hi)]">{cap}</p>
      <p className="mt-3 text-sm text-[var(--text-lo)]">{note}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ Stats */

export interface StatItem {
  value: string;
  label: string;
  /** Source key, or a plain-text source line (e.g. "ClaimARC operating data"). */
  source: SourceKey | string;
  compare?: string;
}

const sourceName = (s: string) => (s in SRC ? SRC[s as SourceKey].name : s);

export function StatCards({ items }: { items: StatItem[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s) => (
        <div key={s.value + s.label} className="glass flex flex-col gap-1.5 p-5">
          <p className="display text-[1.9rem] leading-[1.05] tabular-nums md:text-[2.2rem]">{s.value}</p>
          <p className="text-sm text-[var(--text-mid)]">{s.label}</p>
          {s.compare && <p className="text-xs font-bold text-[var(--arc-1)]">{s.compare}</p>}
          <p className="mt-auto border-t border-white/[0.08] pt-2 text-[0.68rem] leading-snug text-[var(--text-lo)]">
            Source: {sourceName(s.source)}
          </p>
        </div>
      ))}
    </div>
  );
}

export function SourceList({ keys }: { keys: SourceKey[] }) {
  return (
    <section className="surface-flat border-t border-white/[0.06] py-8">
      <div className="shell">
        <h2 className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[var(--text-lo)]">Sources</h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-xs text-[var(--text-lo)]">
          {keys.map((k) => (
            <li key={k}>
              {SRC[k].name}.{" "}
              <a href={SRC[k].url} target="_blank" rel="noopener noreferrer" className="break-all text-[var(--text-mid)] underline-offset-2 hover:underline">
                {SRC[k].url.replace("https://", "")}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- Lists & grids */

export function Steps({ items }: { items: [string, string][] }) {
  return (
    <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([h, p], i) => (
        <div key={h} className="glass p-5">
          <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-[var(--arc-1)] text-sm font-extrabold">{i + 1}</div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.04em]">{h}</h3>
          <p className="mt-1.5 text-sm text-[var(--text-mid)]">{p}</p>
        </div>
      ))}
    </div>
  );
}

export function DiffGrid({ items }: { items: [string, string][] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {items.map(([h, p]) => (
        <div key={h} className="glass px-5 py-4">
          <h3 className="text-base font-extrabold">{h}</h3>
          <p className="mt-1.5 text-sm text-[var(--text-mid)]">{p}</p>
        </div>
      ))}
    </div>
  );
}

export function Disclosure({ summary, children, className = "" }: { summary: ReactNode; children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <details
      className={`dental-details rounded-xl border border-white/[0.08] bg-white/[0.015] px-4 py-3 ${className}`}
      onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}
    >
      <summary className="flex justify-between gap-4 font-bold">
        <span>{summary}</span>
        <span aria-hidden="true" className="text-[var(--text-lo)]">
          {open ? "–" : "+"}
        </span>
      </summary>
      <div className="mt-2 leading-relaxed text-[var(--text-mid)]">{children}</div>
    </details>
  );
}

export function FaqList({ items }: { items: [string, string][] }) {
  return (
    <div className="grid gap-2.5">
      {items.map(([q, a]) => (
        <Disclosure key={q} summary={q} className="text-[0.95rem]">
          {a}
        </Disclosure>
      ))}
    </div>
  );
}

export interface CompareRow {
  label: string;
  them: string;
  us: string;
  /** Whether "them" is a positive (shown as a check). */
  themYes?: boolean;
}

export function CompareTable({ them, us, rows, firstCol = "" }: { them: string; us: string; rows: CompareRow[]; firstCol?: string }) {
  return (
    <>
    <div className="grid gap-2.5 md:hidden">
      {rows.map((r) => (
        <div key={r.label} className="glass p-4 text-sm">
          <p className="font-semibold text-[var(--text-hi)]">{r.label}</p>
          <dl className="mt-2.5 grid gap-2">
            <div className="rounded-lg bg-[rgba(0,200,230,0.06)] px-3 py-2">
              <dt className="text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-[var(--text-lo)]">{us}</dt>
              <dd className="mt-0.5 font-bold text-[var(--arc-3)]">{r.us}</dd>
            </div>
            <div className="px-3">
              <dt className="text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-[var(--text-lo)]">{them}</dt>
              <dd className={`mt-0.5 ${r.themYes ? "font-bold text-[var(--arc-3)]" : "text-[var(--text-lo)]"}`}>{r.them}</dd>
            </div>
          </dl>
        </div>
      ))}
    </div>
    <div className="glass hidden overflow-x-auto md:block">
      <table className="w-full min-w-[520px] border-collapse text-sm">
        <thead>
          <tr className="text-left text-[0.66rem] font-extrabold uppercase tracking-[0.12em] text-[var(--text-lo)]">
            <th className="px-4 py-3">{firstCol}</th>
            <th className="px-4 py-3">{them}</th>
            <th className="bg-[rgba(0,200,230,0.06)] px-4 py-3">{us}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-t border-white/[0.08]">
              <td className="px-4 py-3 font-semibold text-[var(--text-hi)]">{r.label}</td>
              <td className={`px-4 py-3 ${r.themYes ? "font-bold text-[var(--arc-3)]" : "text-[var(--text-lo)]"}`}>{r.them}</td>
              <td className="bg-[rgba(0,200,230,0.06)] px-4 py-3 font-bold text-[var(--arc-3)]">{r.us}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

export function LinkCard({ to, tag, title, body, more = "Explore →", badge }: { to: string; tag?: string; title: string; body: string; more?: string; badge?: string }) {
  return (
    <Link to={to} className="glass flex flex-col gap-2.5 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20 motion-reduce:transform-none">
      {badge ? (
        <span className="self-start rounded-full border border-[rgba(0,200,230,0.4)] bg-[rgba(0,200,230,0.15)] px-2 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-[var(--arc-1)]">
          {badge}
        </span>
      ) : (
        <span className="text-[0.64rem] font-extrabold uppercase tracking-[0.14em] text-[var(--text-lo)]">{tag}</span>
      )}
      <h3 className="text-lg font-extrabold">{title}</h3>
      <p className="text-sm text-[var(--text-mid)]">{body}</p>
      <span className="mt-auto pt-1 text-sm font-bold text-[var(--arc-1)]">{more}</span>
    </Link>
  );
}

export const ArticleCard = ({ a }: { a: DentalArticle }) => (
  <LinkCard to={`/dental/insights/${a.slug}`} tag={a.tag} title={a.title} body={a.dek} more="Read →" />
);

/* -------------------------------------------------------- Closing CTA band */

export function DentalCtaBand({ title, body }: { title: string; body: string }) {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.06]">
      <div aria-hidden="true" className="arc-wash" />
      <div className="shell relative py-16 text-center md:py-20">
        <h2 className="display mx-auto max-w-3xl text-balance text-[1.7rem] leading-[1.15] md:text-[2.3rem]">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-[var(--text-mid)]">{body}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <PrimaryCta />
          <SecondaryCta />
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Visuals */

function Chip({ label, small, tone }: { label: string; small: string; tone: "paper" | "elec" | "out" | "fund" }) {
  const styles = {
    paper: "border-[rgba(255,143,102,0.35)] [&_small]:text-[var(--cost)]",
    elec: "border-white/[0.08] [&_small]:text-[var(--arc-1)]",
    out: "border-[rgba(126,217,87,0.35)] [&_small]:text-[var(--arc-3)]",
    fund: "border-[rgba(0,200,230,0.45)] bg-[rgba(0,200,230,0.07)] [&_small]:text-[var(--arc-1)]",
  }[tone];
  return (
    <div className={`flex justify-between gap-2 rounded-lg border bg-white/[0.03] px-3 py-2 text-[0.8rem] font-bold ${styles}`}>
      {label}
      <small className="text-[0.64rem] font-semibold uppercase tracking-[0.06em]">{small}</small>
    </div>
  );
}

export function FlowDiagram() {
  return (
    <div
      className="glass grid items-center gap-4 p-5 sm:grid-cols-[1fr_auto_1fr]"
      role="img"
      aria-label="Paper and electronic remittance flow into ClaimARC, which posts them to your practice management system and funds claims in 1 business day (target)"
    >
      <div className="grid gap-2">
        <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-[var(--text-lo)]">What arrives</span>
        <Chip label="Paper EOB" small="paper" tone="paper" />
        <Chip label="Check + letters" small="paper" tone="paper" />
        <Chip label="EFT / ACH" small="electronic" tone="elec" />
        <Chip label="ERA 835" small="electronic" tone="elec" />
      </div>
      <div
        className="mx-auto flex h-24 w-24 flex-col items-center justify-center rounded-full border-[1.5px] border-[var(--arc-1)] text-center text-[0.64rem] font-extrabold tracking-[0.06em]"
        style={{ background: "radial-gradient(circle, rgba(0,200,230,0.25), rgba(57,147,213,0.12) 60%, transparent 72%)" }}
      >
        CLAIMARC
        <b className="text-[0.95rem] tracking-tight">All of it</b>
      </div>
      <div className="grid gap-2">
        <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-[var(--text-lo)]">What you get</span>
        <Chip label="Auto-posted to your PMS" small="done" tone="out" />
        <Chip label="Reconciled to deposits" small="done" tone="out" />
        <Chip label="Claims funded" small="1 business day (target)" tone="fund" />
      </div>
    </div>
  );
}

export function Benchmark() {
  const rows: [string, string, string, string, number][] = [
    ["Paper claims, by law in Florida", "Up to 40 days to pay a clean paper claim", "40 days", "#555d78", 100],
    ["Electronic claims, by law in Florida", "Up to 20 days to pay a clean electronic claim", "20 days", "#7a6d8a", 50],
    ["Typical insurer payment", "Industry estimate", "30+ days", "var(--cost)", 75],
    ["With ClaimARC Accelerator", "Funding target", "1 day", "var(--arc-1)", 3],
  ];
  return (
    <div className="glass grid gap-4 p-6">
      {rows.map(([lbl, sub, d, color, w]) => (
        <div key={lbl} className="grid grid-cols-[1fr_auto] items-center gap-x-3.5 gap-y-1.5 md:grid-cols-[220px_1fr_70px]">
          <div className="col-span-2 text-sm font-semibold md:col-span-1">
            {lbl}
            <small className="block text-xs font-medium text-[var(--text-lo)]">{sub}</small>
          </div>
          <div className="h-3 overflow-hidden rounded-md bg-white/[0.05]">
            <i className="block h-full rounded-md" style={{ width: `${w}%`, background: color }} />
          </div>
          <div className="whitespace-nowrap text-right font-extrabold tabular-nums">{d}</div>
        </div>
      ))}
      <p className="text-xs text-[var(--text-lo)]">
        Statutory deadlines from Florida Statutes §627.6131, which applies to dental-only contracts. "30+ days" is an industry
        estimate: most dental claim payments still aren't electronic (33% are, per the CAQH Index 2025), and paper claims get the
        longest legal windows.
      </p>
    </div>
  );
}

export function PaperGap() {
  const rows: [string, number, number][] = [
    ["Claim payments made electronically (EFT)", 33, 78],
    ["Remittance advice sent electronically (ERA)", 39, 87],
  ];
  return (
    <div className="glass grid gap-5 p-6">
      {rows.map(([label, d, m]) => (
        <div key={label} className="grid items-center gap-3 md:grid-cols-[240px_1fr]">
          <span className="text-sm font-semibold">{label}</span>
          <div className="grid gap-2">
            {(
              [
                ["Dental", d, "var(--arc-1)"],
                ["Medical", m, "var(--arc-1)"],
              ] as [string, number, string][]
            ).map(([k, v, c]) => (
              <div key={k} className="grid grid-cols-[64px_1fr_44px] items-center gap-2.5 text-[0.8rem]">
                <span>{k}</span>
                <div className="h-3 overflow-hidden rounded-md bg-white/[0.05]">
                  <i className="block h-full rounded-md" style={{ width: `${v}%`, background: c }} />
                </div>
                <b className="text-right tabular-nums">{v}%</b>
              </div>
            ))}
          </div>
        </div>
      ))}
      <p className="text-xs text-[var(--text-lo)]">Health plan adoption of fully electronic transactions. Source: {SRC.caqh.name}.</p>
    </div>
  );
}

export function CompleteSolution() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {(
          [
            ["Paper", "var(--cost)", ["Paper EOBs from every dental payer", "Checks and lockbox deposits", "Correspondence and denial letters, indexed and categorized"]],
            ["Electronic", "var(--arc-1)", ["ERA 835 files, normalized across payers", "EFT and ACH matched to deposits", "Posted to your practice management system"]],
          ] as [string, string, string[]][]
        ).map(([h, c, items]) => (
          <div key={h} className="glass p-6">
            <h3 className="flex items-center gap-2.5 text-lg font-extrabold">
              <span style={{ color: c }}>●</span> {h}
            </h3>
            <ul className="mt-3.5 grid gap-2">
              {items.map((i) => (
                <li key={i} className="flex gap-2.5 text-sm text-[var(--text-mid)]">
                  <Check size={16} className="mt-0.5 shrink-0 text-[var(--arc-3)]" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <CompareTable
          them="EFT-only posting tools"
          us="ClaimARC"
          rows={[
            { label: "ERA / EFT / ACH posting", them: "✓", us: "✓", themYes: true },
            { label: "Paper EOBs, checks and letters", them: "Left to your staff", us: "✓ Converted and posted" },
            { label: "Posts into your PMS", them: "Often a short list", us: "✓ Your rules shape every 835" },
            { label: "Cash before the payer pays", them: "—", us: "✓ 1 business day (target)" },
            { label: "Free parallel test before you commit", them: "Varies", us: "✓ Up to 3 rounds of conversion testing" },
          ]}
        />
      </div>
    </>
  );
}

/* --------------------------------------------------------------- Use cases */

export function UseCaseCard({ u, full = false }: { u: UseCase; full?: boolean }) {
  const r = model(u.m);
  return (
    <div className="glass flex flex-col gap-3 p-6">
      <div>
        <span className="inline-block rounded-full border border-[rgba(255,143,102,0.35)] bg-[rgba(255,143,102,0.12)] px-2 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-[0.14em] text-[var(--cost)]">
          Example
        </span>
        <h3 className="mt-2 text-lg font-extrabold">{u.title}</h3>
        <p className="text-sm text-[var(--text-lo)]">{u.profile}</p>
      </div>
      {full ? (
        <>
          <p className="text-sm text-[var(--text-mid)]">
            {u.who} {u.problem}
          </p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--text-mid)]">
            {u.doing.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </>
      ) : (
        <p className="text-sm text-[var(--text-mid)]">{u.problem}</p>
      )}
      <div className="mt-auto grid grid-cols-2 gap-2.5">
        <div className="grid gap-0.5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
          <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.1em] text-[var(--text-lo)]">Posting cost saved</span>
          <b className="text-lg tabular-nums text-[var(--arc-3)]">{money.format(r.postSave)}</b>
          <small className="text-[0.7rem] text-[var(--text-lo)]">per year (modeled)</small>
        </div>
        <div className="grid gap-0.5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
          <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.1em] text-[var(--text-lo)]">Cash freed up</span>
          <b className="text-lg tabular-nums text-[var(--arc-1)]">{money.format(r.freed)}</b>
          <small className="text-[0.7rem] text-[var(--text-lo)]">available now (modeled)</small>
        </div>
      </div>
      {full ? (
        <p className="text-xs text-[var(--text-lo)]">
          Modeled with the savings calculator: {num.format(u.m.claims)} claims/month at {money.format(u.m.pay)}, {u.m.hrs} posting
          hours/week at ${u.m.rate}/hr, {u.m.days} days to payment today.
        </p>
      ) : (
        <MoreLink to="/dental/use-cases">Read the example →</MoreLink>
      )}
    </div>
  );
}
