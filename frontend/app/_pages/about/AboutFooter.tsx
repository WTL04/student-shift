function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const SOCIALS = [
  {
    label: "StudentShift on Instagram",
    href: "https://www.instagram.com/studentshiftofficial",
    Icon: InstagramIcon,
  },
  {
    label: "StudentShift on LinkedIn",
    href: "https://www.linkedin.com/company/studentshiftofficiallinkedin",
    Icon: LinkedInIcon,
  },
] as const;

export default function AboutFooter() {
  return (
    <footer className="safe-bottom bg-brand-blue-dark text-white">
      <div className="mx-auto w-full max-w-5xl px-4 py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div>
            <p className="text-xl font-semibold tracking-tight">StudentShift</p>
            <p className="mt-1 max-w-xs text-sm leading-6 text-white/70">
              Dependable help and personalized lessons from trusted college students.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-white/60">
              Inquire
            </p>
            <a
              href="mailto:info@studentshiftofficial.com"
              className="mt-2 inline-block text-base text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
            >
              info@studentshiftofficial.com
            </a>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-white/60">
              Follow
            </p>
            <div className="mt-3 flex gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-5">
            <a href="#" className="hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow">
              Accessibility Statement
            </a>
          </div>
          <p>© 2026 by StudentShiftOfficial.</p>
        </div>
      </div>
    </footer>
  );
}
