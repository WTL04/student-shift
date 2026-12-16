"use client";

import Link from "next/link";
import AuthButtons from "./AuthButtons";
import type { NavItem } from "./nav-items";

type MobileMenuProps = {
  items: readonly NavItem[];
  showAuthButtons: boolean;
  onNavigate: () => void;
};

export default function MobileMenu({
  items,
  showAuthButtons,
  onNavigate,
}: MobileMenuProps) {
  return (
    <nav
      id="mobile-nav"
      aria-label="Mobile"
      className="safe-bottom border-t border-black/10 bg-white px-4 pb-6 pt-2 md:hidden"
    >
      <ul className="flex flex-col">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              onClick={onNavigate}
              className="flex min-h-[52px] items-center rounded-xl px-3 text-lg font-medium transition-colors hover:bg-brand-blue-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      {showAuthButtons ? (
        <AuthButtons variant="mobile" onNavigate={onNavigate} />
      ) : null}
    </nav>
  );
}
