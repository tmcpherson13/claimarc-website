import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";
import Logo from "@/components/Logo";
import SeoHead from "@/components/SeoHead";
import { ToothIcon } from "@/components/dental/ToothIcon";
import { VERTICAL_STORAGE_KEY } from "@/config/site";

type Vertical = "medical" | "dental";

const readChoice = (): Vertical | null => {
  try {
    const v = window.localStorage.getItem(VERTICAL_STORAGE_KEY);
    return v === "medical" || v === "dental" ? v : null;
  } catch {
    return null;
  }
};

const storeChoice = (v: Vertical) => {
  try {
    window.localStorage.setItem(VERTICAL_STORAGE_KEY, v);
  } catch {
    /* storage unavailable — ignore */
  }
};

/** Landing fork at "/": choose Medical or Dental. Never auto-redirects. */
const VerticalFork = () => {
  const [last, setLast] = useState<Vertical | null>(null);
  useEffect(() => setLast(readChoice()), []);

  return (
    <div className="relative flex min-h-screen flex-col">
      <SeoHead
        title="ClaimARC — Medical and Dental Claims Acceleration"
        description="One platform, two claims worlds. Choose medical (hospitals, health systems, physician groups) or dental (practices, groups and DSOs) and get paid in 1 business day (target)."
        path="/"
      />
      <div aria-hidden="true" className="mesh-bg" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(40% 45% at 20% 25%, rgba(0,200,255,0.15), transparent 70%), radial-gradient(40% 45% at 80% 75%, rgba(255,79,163,0.14), transparent 70%)",
        }}
      />

      <header className="relative z-10 border-b border-white/[0.06]">
        <div className="shell-wide flex h-16 items-center">
          <Logo variant="light" kind="horiz" height={36} />
        </div>
      </header>

      <main className="relative z-10 flex flex-1 items-center py-14">
        <div className="shell max-w-4xl text-center">
          <p className="eyebrow justify-center text-[var(--arc-1)]">ClaimARC</p>
          <h1 className="display mt-4 text-balance text-4xl leading-[1.08] md:text-[3.1rem]">
            One platform.
            <br />
            <span className="arc-text">Two completely different claims worlds.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-[var(--text-mid)]">
            Medical and dental don't run on the same codes, payers, or buyers, so we don't
            pretend they do. Pick the one you run.
          </p>

          <div className="mt-10 grid gap-5 text-left sm:grid-cols-2">
            <Link
              to="/medical"
              onClick={() => storeChoice("medical")}
              className="glass group flex flex-col gap-3 p-7 transition-all duration-200 hover:-translate-y-1 hover:border-white/25 motion-reduce:transform-none"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00c8ff]/40 bg-[#00c8ff]/10 text-[#00c8ff]">
                <Plus size={22} />
              </span>
              <h2 className="display text-2xl">Medical</h2>
              <p className="text-sm text-[var(--text-mid)]">Hospitals, health systems and physician groups.</p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--text-mid)]">
                <li>CPT / ICD-10 remittance</li>
                <li>Claim-to-cash conversion &amp; ERA processing</li>
                <li>Claims acceleration and contract intelligence</li>
              </ul>
              <span className="mt-auto flex items-center gap-1.5 pt-2 text-sm font-semibold text-[#00c8ff]">
                Enter medical <ArrowRight size={15} />
              </span>
            </Link>

            <Link
              to="/dental"
              onClick={() => storeChoice("dental")}
              className="glass group flex flex-col gap-3 p-7 transition-all duration-200 hover:-translate-y-1 hover:border-white/25 motion-reduce:transform-none"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#ff4fa3]/40 bg-[#ff4fa3]/10 text-[#ff4fa3]">
                <ToothIcon size={22} />
              </span>
              <h2 className="display text-2xl">Dental</h2>
              <p className="text-sm text-[var(--text-mid)]">Practices, groups and DSOs.</p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--text-mid)]">
                <li>CDT remittance, every dental payer</li>
                <li>Paper EOBs, checks, EFT, ACH and ERA</li>
                <li>Paid in 1 business day (target), not 30+ days</li>
              </ul>
              <span className="mt-auto flex items-center gap-1.5 pt-2 text-sm font-semibold text-[#ff4fa3]">
                Enter dental <ArrowRight size={15} />
              </span>
            </Link>
          </div>

          {last && (
            <p className="mt-6 text-sm text-[var(--text-lo)]">
              Welcome back.{" "}
              <Link
                to={last === "dental" ? "/dental" : "/medical"}
                className="font-semibold text-[var(--text-hi)] underline underline-offset-4"
              >
                Continue to {last === "dental" ? "Dental" : "Medical"} →
              </Link>
            </p>
          )}
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/[0.06] py-5 text-center text-xs text-[var(--text-lo)]">
        © 2026 Retrieve Remit, LLC dba ClaimARC. Patent Pending. SOC 2 Type II · HIPAA Compliant.
      </footer>
    </div>
  );
};

export default VerticalFork;
