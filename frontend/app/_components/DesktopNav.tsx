import Link from "next/link";
import type { NavItem } from "./nav-items";

interface DesktopNavProps {
  items: readonly NavItem[];
}

export default function DesktopNav({ items }: DesktopNavProps) {
  return (
    <nav
      aria-label="Primary"
      className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex"
    >
      {items.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="rounded-full px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-brand-blue-soft hover:text-brand-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
