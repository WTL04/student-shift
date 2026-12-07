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
            <article className="rounded-3xl bg-brand-blue p-6 text-white">
              <h3 className="text-lg font-semibold">For individuals &amp; families</h3>
              <p className="mt-1 leading-7 text-white/85">
                Reliable help with everyday tasks and one-on-one lessons,
                explained in plain language with timing, scope, and what to
                expect up front.
              </p>
            </article>
            <article className="rounded-3xl border-2 border-brand-yellow bg-brand-yellow-soft p-6">
              <h3 className="text-lg font-semibold">For college students</h3>
              <p className="mt-1 leading-7 text-ink/80">
                Flexible, meaningful work that fits around classes. Help your
                community, share what you know, and earn with confidence.
              </p>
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
          <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href="#top"
              className="flex h-12 flex-1 items-center justify-center rounded-full bg-brand-yellow px-6 text-base font-semibold text-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex-none sm:px-8"
            >
              Sign up
            </a>
            <a
              href="#top"
              className="flex h-12 flex-1 items-center justify-center rounded-full border border-white/40 px-6 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex-none sm:px-8"
            >
              Log In
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
