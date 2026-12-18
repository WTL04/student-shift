import type { Role } from "@/app/_lib/auth/types";

export type NavItem = {
  label: string;
  href: string;
};

export const PUBLIC_NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "How it Works", href: "/#how-it-works" },
  { label: "Services", href: "/#services" },
  { label: "Mission", href: "/#mission" },
  { label: "About", href: "/about" },
] as const;

export const STUDENT_NAV_ITEMS: readonly NavItem[] = [
  { label: "My Services", href: "/student/services" },
  { label: "Bookings", href: "/student" },
  { label: "Stats", href: "/student" },
  { label: "Messages", href: "/student" },
  { label: "Profile", href: "/student/profile" },
] as const;

const ROLE_AREA_PREFIXES: Record<Role, string> = {
  student: "/student",
  parent: "/parent",
};

const SIGNED_IN_NAV_ITEMS: Partial<Record<Role, readonly NavItem[]>> = {
  student: STUDENT_NAV_ITEMS,
};

export function isWithinRoleArea(pathname: string, role: Role): boolean {
  const roleAreaPrefix = ROLE_AREA_PREFIXES[role];
  return pathname === roleAreaPrefix || pathname.startsWith(`${roleAreaPrefix}/`);
}

export function resolveNavItems({
  pathname,
  signedInRole,
  sessionLoaded,
}: {
  pathname: string;
  signedInRole: Role | null;
  sessionLoaded: boolean;
}): readonly NavItem[] {
  if (!sessionLoaded) {
    return isWithinRoleArea(pathname, "student") ? [] : PUBLIC_NAV_ITEMS;
  }
  if (signedInRole && isWithinRoleArea(pathname, signedInRole)) {
    return SIGNED_IN_NAV_ITEMS[signedInRole] ?? PUBLIC_NAV_ITEMS;
  }
  return PUBLIC_NAV_ITEMS;
}
