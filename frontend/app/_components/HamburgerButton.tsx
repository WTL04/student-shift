"use client";

type HamburgerButtonProps = {
  open: boolean;
  onToggle: () => void;
};

export default function HamburgerButton({ open, onToggle }: HamburgerButtonProps) {
  return (
    <button
      type="button"
      className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue md:hidden"
      aria-expanded={open}
      aria-controls="mobile-nav"
      aria-label={open ? "Close menu" : "Open menu"}
      onClick={onToggle}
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
  );
}
