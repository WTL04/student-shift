"use client";

import Image from "next/image";
import { useState } from "react";

const NAV_ITEMS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Mission", href: "#mission" },
] as const;

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="safe-top sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="relative mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4">
        <a href="#top" className="flex items-center gap-2" aria-label="StudentShift home">
          <Image
            src="/studentshift-logo.avif"
            alt="StudentShift logo"
            width={36}
            height={36}
            priority
          />
          <span className="text-lg font-semibold tracking-tight">StudentShift</span>
        </a>

        {/* Desktop: centered tabs */}
        <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-brand-blue-soft hover:text-brand-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop: auth buttons */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#signup"
            className="flex h-11 items-center rounded-full border border-brand-blue/30 px-5 text-sm font-semibold text-brand-blue-dark transition-colors hover:bg-brand-blue-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            Sign up
          </a>
          <a
            href="#signup"
            className="flex h-11 items-center rounded-full bg-brand-blue px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            Log In
          </a>
        </div>

        {/* Mobile: hamburger */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className="relative block h-4 w-5">
            <span
              className={`absolute left-0 top-0 block h-0.5 w-5 rounded bg-ink transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`absolute left-0 top-[7px] block h-0.5 w-5 rounded bg-ink transition-opacity ${open ? "opacity-0" : "opacity-100"}`}
            />
            <span
              className={`absolute left-0 top-[14px] block h-0.5 w-5 rounded bg-ink transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {/* Mobile panel */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="safe-bottom border-t border-black/10 bg-white px-4 pb-6 pt-2 md:hidden"
        >
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[52px] items-center rounded-xl px-3 text-lg font-medium transition-colors hover:bg-brand-blue-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <a
              href="#signup"
              onClick={() => setOpen(false)}
              className="flex h-12 items-center justify-center rounded-full border border-brand-blue/30 text-base font-semibold text-brand-blue-dark transition-colors hover:bg-brand-blue-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              Sign up
            </a>
            <a
              href="#signup"
              onClick={() => setOpen(false)}
              className="flex h-12 items-center justify-center rounded-full bg-brand-blue text-base font-semibold text-white transition-colors hover:bg-brand-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              Log In
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
