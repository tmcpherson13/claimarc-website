import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { DENTAL_CONTACT, dentalNav, type NavItem } from "@/config/site";

const linkBase = "whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-semibold transition-colors";
const linkIdle = "text-[#0F1B2D] hover:text-[var(--cyan-dk)]";
const linkOn = "bg-[#F0F6FA] text-[var(--cyan-dk)]";

function Dropdown({ label, items, pathname }: { label: string; items: NavItem[]; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = items.some((i) => pathname === i.to);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={`${linkBase} flex items-center gap-1 ${active ? linkOn : linkIdle}`}
      >
        {label}
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 pt-2">
          <div className="grid min-w-[240px] gap-0.5 rounded-xl border border-[#D6E2EB] bg-white p-1.5 shadow-[0_24px_60px_-30px_rgba(15,27,45,0.35)]">
            {items.map((i) => (
              <Link
                key={i.to}
                to={i.to}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  pathname === i.to ? "bg-[#F0F6FA] text-[var(--cyan-dk)]" : "text-[#0F1B2D] hover:bg-[#F7FAFC] hover:text-[var(--cyan-dk)]"
                }`}
              >
                {i.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const DentalNavbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#D6E2EB] bg-white">
      <div className="shell-wide flex h-16 items-center gap-4">
        <Link to="/dental" aria-label="ClaimARC Dental home" className="flex shrink-0 items-center gap-2.5">
          <Logo variant="color" kind="horiz" height={40} />
          <span className="rounded-full border border-[var(--cyan-dk)] px-2 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-[var(--cyan-dk)]">
            Dental
          </span>
        </Link>

        <nav aria-label="Dental" className="hidden flex-1 items-center gap-0.5 xl:flex">
          {dentalNav.map((n) =>
            n.kind === "menu" ? (
              <Dropdown key={n.label} label={n.label} items={n.items} pathname={pathname} />
            ) : (
              <Link
                key={n.to}
                to={n.to}
                className={`${linkBase} ${
                  pathname === n.to || (n.to !== "/dental" && pathname.startsWith(n.to)) ? linkOn : linkIdle
                }`}
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>

        <div className="ml-auto hidden items-center gap-2 xl:flex">
          <Link
            to="/medical"
            className="whitespace-nowrap rounded-full border border-dashed border-[#A5B4C6] px-3 py-1.5 text-xs font-semibold text-[#3C5067] transition-colors hover:border-solid hover:border-[var(--cyan-dk)] hover:text-[var(--cyan-dk)]"
          >
            Switch to Medical →
          </Link>
          <Link
            to={DENTAL_CONTACT}
            className="whitespace-nowrap rounded-md bg-[var(--cyan-dk)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--navy)]"
          >
            Book a Demo
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 ml-auto rounded p-2 text-[#0F1B2D] xl:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[#D6E2EB] bg-white xl:hidden">
          <div className="shell-wide flex flex-col gap-1 py-4">
            {dentalNav.map((n) =>
              n.kind === "menu" ? (
                <div key={n.label} className="py-1">
                  <p className="px-1 pt-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#6E7E94]">
                    {n.label}
                  </p>
                  {n.items.map((i) => (
                    <Link
                      key={i.to}
                      to={i.to}
                      className={`block rounded-md px-1 py-2 text-base ${pathname === i.to ? "text-[var(--cyan-dk)]" : "text-[#0F1B2D]"}`}
                    >
                      {i.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`rounded-md px-1 py-2 text-base ${pathname === n.to ? "text-[var(--cyan-dk)]" : "text-[#0F1B2D]"}`}
                >
                  {n.label}
                </Link>
              ),
            )}
            <div className="my-2 h-px bg-[#D6E2EB]" />
            <Link to="/medical" className="rounded-md px-1 py-2 text-base text-[#0F1B2D]">
              Switch to Medical →
            </Link>
            <Link
              to={DENTAL_CONTACT}
              className="mt-3 rounded-md bg-[var(--cyan-dk)] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default DentalNavbar;
