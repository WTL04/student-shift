export type NavItem = {
  label: string;
  href: string;
};

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "How it Works", href: "/#how-it-works" },
  { label: "Services", href: "/#services" },
  { label: "Mission", href: "/#mission" },
  { label: "About", href: "/about" },
] as const;
