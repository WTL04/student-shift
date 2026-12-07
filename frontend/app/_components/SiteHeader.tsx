"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import AuthButtons from "./AuthButtons";
import DesktopNav from "./DesktopNav";
import HamburgerButton from "./HamburgerButton";
import MobileMenu from "./MobileMenu";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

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

        <DesktopNav />
        <AuthButtons variant="desktop" />
        <HamburgerButton open={open} onToggle={() => setOpen((v) => !v)} />
      </div>

      {open && <MobileMenu onNavigate={() => setOpen(false)} />}
    </header>
  );
}
