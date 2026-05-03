"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#more", label: "More" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "glass border-[var(--stroke)]"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Primary"
      >
        <Link
          href="/"
          className="font-display text-lg tracking-tight text-[var(--text-primary)] transition hover:text-[var(--accent-strong)]"
        >
          Nitin Jha<span className="text-[var(--accent)]">.</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-full px-3 py-1.5 text-sm text-[var(--text-muted)] transition hover:bg-white/5 hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="/resume.pdf"
            download
            className="rounded-full bg-[var(--accent-dim)] px-4 py-2 text-sm font-medium text-[var(--accent-strong)] ring-1 ring-[color-mix(in_oklab,var(--accent)_40%,transparent)] transition hover:bg-[color-mix(in_oklab,var(--accent)_28%,transparent)]"
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          className="inline-flex rounded-lg p-2 text-[var(--text-primary)] hover:bg-white/5 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Toggle menu</span>
          <span className="flex h-5 w-5 flex-col justify-center gap-1.5">
            <span
              className={`h-0.5 w-full origin-center rounded-full bg-current transition ${open ? "translate-y-[5px] rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-full rounded-full bg-current transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-full origin-center rounded-full bg-current transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-[var(--stroke)] bg-[color-mix(in_oklab,var(--surface-bg)_92%,white)] backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1 px-4 py-4 sm:px-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block rounded-lg px-3 py-3 text-base text-[var(--text-muted)] hover:bg-white/5 hover:text-[var(--text-primary)]"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="/resume.pdf"
                download
                className="block rounded-xl bg-[var(--accent-dim)] px-3 py-3 text-center text-sm font-medium text-[var(--accent-strong)]"
                onClick={() => setOpen(false)}
              >
                Download resume
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
