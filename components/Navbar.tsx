"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const links = [
  { label: "Services", href: "#services" },
  { label: "Properties", href: "#properties" },
  { label: "About", href: "#about" },
  { label: "Why us", href: "#why" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Lock body scroll + close on Escape while the menu is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-b from-cream from-60% to-transparent pt-4">
      <div className="relative mx-auto w-[min(100%-2rem,80rem)]">
        <nav className="relative z-50 flex items-center gap-6 rounded-[28px] bg-white px-3 py-3 pl-6 shadow-[var(--shadow-soft)]">
          <Logo />

          <ul className="mx-auto hidden items-center gap-7 md:flex">
            {links.map((l, i) => (
              <li key={`${l.label}-${i}`}>
                <a
                  href={l.href}
                  className="text-[0.95rem] font-medium text-ink-soft transition-opacity hover:opacity-55"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a href="#contact" className="btn btn-dark hidden px-6 py-2.5 md:inline-flex">
            Contact us
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="ml-auto grid h-11 w-11 place-items-center rounded-full bg-cream transition-colors hover:bg-cream-2 md:hidden"
          >
            <span className="relative h-5 w-5">
              <Menu
                className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${
                  open ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                }`}
              />
              <X
                className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${
                  open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                }`}
              />
            </span>
          </button>
        </nav>

        {/* ---- Mobile overlay panel ---- */}
        <div
          id="mobile-menu"
          className={`absolute left-0 right-0 top-full z-40 mt-2 origin-top rounded-[28px] bg-white p-4 shadow-[var(--shadow-deep)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
            open
              ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-2 scale-[0.97] opacity-0"
          }`}
        >
          <ul className="flex flex-col">
            {links.map((l, i) => (
              <li
                key={`m-${l.label}-${i}`}
                className="transition-all duration-300"
                style={{
                  transitionDelay: open ? `${i * 45 + 80}ms` : "0ms",
                  opacity: open ? 1 : 0,
                  transform: open ? "translateY(0)" : "translateY(6px)",
                }}
              >
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-black/5 px-2 py-3.5 font-display text-[1.05rem] font-semibold text-ink transition-colors hover:text-sage-dark"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="btn btn-dark btn-md mt-4 w-full"
            style={{
              transitionDelay: open ? `${links.length * 45 + 80}ms` : "0ms",
              opacity: open ? 1 : 0,
              transform: open ? "translateY(0)" : "translateY(6px)",
              transitionProperty: "opacity, transform",
              transitionDuration: "300ms",
            }}
          >
            Contact us
          </a>
        </div>
      </div>

      {/* ---- Backdrop ---- */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 top-0 z-30 bg-black/20 backdrop-blur-[2px] transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
    </header>
  );
}
