import { ReactNode } from "react";
import { Link } from "react-router-dom";
import Logo from "@/components/Logo";
import { compliance, dentalFooter } from "@/config/site";
import DentalNavbar from "./DentalNavbar";

const DentalFooter = () => (
  <footer className="relative border-t border-white/[0.06] bg-[var(--ink-0)]/85 text-white backdrop-blur-xl">
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-px"
      style={{ background: "linear-gradient(90deg, transparent, var(--arc-1), var(--arc-2), var(--arc-3), transparent)", opacity: 0.7 }}
    />
    <div className="shell-wide py-14">
      <div className="grid grid-cols-2 gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <Logo variant="light" kind="horiz" height={40} />
            <span className="rounded-full border border-[var(--arc-1)] px-2 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-[var(--arc-1)]">
              Dental
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--text-lo)]">
            Claim-to-cash conversion, ERA processing and claims acceleration for dental practices, groups and DSOs.
          </p>
        </div>
        {dentalFooter.map((col) => (
          <div key={col.title}>
            <p className="mb-4 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[var(--text-lo)]">{col.title}</p>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.to + l.label}>
                  <Link to={l.to} className="text-sm text-[var(--text-mid)] transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mono mt-12 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-xs text-[var(--text-lo)] md:flex-row md:items-center md:justify-between">
        <span>© 2026 Retrieve Remit, LLC dba ClaimARC. Patent Pending. All rights reserved.</span>
        <span>{compliance.join(" · ")}</span>
      </div>
    </div>
  </footer>
);

const DentalLayout = ({ children }: { children: ReactNode }) => (
  <div className="v-dental relative flex min-h-screen flex-col overflow-x-clip">
    <div aria-hidden="true" className="mesh-bg" />
    <div aria-hidden="true" className="grid-overlay" />
    <DentalNavbar />
    <main className="flex-1">{children}</main>
    <DentalFooter />
  </div>
);

export default DentalLayout;
