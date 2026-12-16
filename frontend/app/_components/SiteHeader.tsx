"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Role } from "../_lib/auth/types";
import AuthButtons from "./AuthButtons";
import DesktopNav from "./DesktopNav";
import HamburgerButton from "./HamburgerButton";
import MobileMenu from "./MobileMenu";
import { isWithinRoleArea, resolveNavItems } from "./nav-items";

interface SiteHeaderProps {
  signedInRole: Role | null;
  sessionLoaded: boolean;
}

export default function SiteHeader({ signedInRole, sessionLoaded }: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navItems = resolveNavItems({ pathname, signedInRole, sessionLoaded });
  const showAuthButtons =
    signedInRole === null &&
    (sessionLoaded || !isWithinRoleArea(pathname, "student"));

  return (
    <header className="safe-top sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="relative mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" aria-label="StudentShift home">
          <Image
            src="/studentshift-logo.avif"
            alt="StudentShift logo"
            width={36}
            height={36}
            priority
          />
          <span className="text-lg font-semibold tracking-tight">StudentShift</span>
        </Link>

        <DesktopNav items={navItems} />
        {showAuthButtons ? <AuthButtons variant="desktop" /> : null}
        <HamburgerButton open={open} onToggle={() => setOpen((v) => !v)} />
      </div>

      {open && (
        <MobileMenu
          items={navItems}
          showAuthButtons={showAuthButtons}
          onNavigate={() => setOpen(false)}
        />
      )}
    </header>
  );
}
