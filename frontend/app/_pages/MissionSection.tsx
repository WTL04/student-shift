function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.5 12.5l5 5 10-11" />
    </svg>
  );
}

const FAMILY_PROS = [
  "Verified student profiles confirmed with school email and ID checks",
  "Background checks add an extra layer of safety before anyone joins",
  "Ratings and reviews from every completed service",
  "Direct messaging to align on timing, scope, and expectations",
  "Secure payments handled through StudentShift",
  "Human support whenever you need it",
] as const;

const STUDENT_PROS = [
  "Flexible gigs that fit around classes and exams",
  "Clear requests with timing and scope spelled out up front",
  "Direct messaging so there are never surprises",
  "Secure and reliable payouts through the platform",
  "Ratings that build your reputation for future gigs",
  "Support whenever you need a hand",
] as const;

export default function MissionSection() {
  return (
    <>
      <section
        id="mission"
        aria-labelledby="mission-heading"
        className="scroll-mt-20 border-t border-black/10"
      >
        <div className="mx-auto w-full max-w-5xl px-4 py-12">
          <h2 id="mission-heading" className="text-center text-2xl font-semibold tracking-tight">
            Mission
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-base leading-7 text-ink/70">
            Everyday support from people you can trust, plus meaningful work for students.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <article className="rounded-3xl bg-brand-blue p-6 text-white sm:p-7">
              <h3 className="text-lg font-semibold">For individuals and families</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {FAMILY_PROS.map((pro) => (
                  <li key={pro} className="flex items-start gap-3">
                    <CheckIcon className="mt-1 shrink-0 text-brand-yellow" />
                    <span className="leading-7 text-white/90">{pro}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="rounded-3xl border-2 border-brand-yellow bg-brand-yellow-soft p-6 sm:p-7">
              <h3 className="text-lg font-semibold">For college students</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {STUDENT_PROS.map((pro) => (
                  <li key={pro} className="flex items-start gap-3">
                    <CheckIcon className="mt-1 shrink-0 text-brand-blue" />
                    <span className="leading-7 text-ink/80">{pro}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="signup" aria-labelledby="signup-heading" className="scroll-mt-20 border-t border-black/10 bg-brand-blue">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-4 px-4 py-12 text-center">
          <h2 id="signup-heading" className="max-w-xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Making Life Easier,{" "}
            <span className="bg-brand-yellow px-2 text-ink">One Student at a Time.</span>
          </h2>
          <p className="max-w-xl text-base leading-7 text-white/85">
            Tell us what you need, from everyday help to personalized lessons,
            and get matched with a trusted college student.
          </p>
          <div className="flex w-full max-w-md flex-row justify-center gap-3">
            <a
              href="#top"
              className="flex h-12 flex-1 items-center justify-center rounded-full bg-brand-yellow whitespace-nowrap px-4 text-base font-semibold text-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex-none sm:px-8"
            >
              Sign up
            </a>
            <a
              href="#top"
              className="flex h-12 flex-1 items-center justify-center rounded-full border border-white/40 whitespace-nowrap px-4 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex-none sm:px-8"
            >
              Log In
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
