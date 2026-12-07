import Image from "next/image";
import SiteHeader from "./_components/SiteHeader";

const STEPS = [
  {
    title: "Tell us what you need",
    body: "Everyday help or a personalized lesson — describe it in plain words. It takes a minute.",
  },
  {
    title: "Match with a trusted student",
    body: "Get paired with a vetted college student whose skills fit your request.",
  },
  {
    title: "Get help with confidence",
    body: "Clear expectations on timing, scope, and communication — before anything starts.",
  },
] as const;

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-white">
      <SiteHeader />

      <main className="flex flex-1 flex-col">
        {/* Hero — student-first, parent reassurance second */}
        <section aria-labelledby="hero-heading" className="mx-auto w-full max-w-5xl px-4 pb-12 pt-10 sm:pt-14">
          <div className="flex flex-col items-center gap-6 text-center">
            <Image
              src="/studentshift-logo.avif"
              alt="StudentShift logo"
              width={88}
              height={88}
              priority
            />
            <p className="rounded-full bg-brand-yellow-soft px-4 py-1.5 text-sm font-semibold text-ink">
              Student Services
            </p>
            <h1
              id="hero-heading"
              className="max-w-xl text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl"
            >
              Making Life Easier, One Student at a Time!
            </h1>
            <p className="max-w-xl text-lg leading-8 text-ink/70">
              Connecting individuals and families with trusted college students
              for everyday help and personalized lessons.
            </p>
            <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href="#signup"
                className="flex h-12 flex-1 items-center justify-center rounded-full bg-brand-blue px-6 text-base font-semibold text-white transition-colors hover:bg-brand-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:flex-none sm:px-8"
              >
                Get started
              </a>
              <a
                href="#about"
                className="flex h-12 flex-1 items-center justify-center rounded-full border border-brand-blue/30 px-6 text-base font-semibold text-brand-blue-dark transition-colors hover:bg-brand-blue-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:flex-none sm:px-8"
              >
                How it works
              </a>
            </div>
            <p className="text-sm text-ink/60">
              Everyday help · Personalized lessons · Trusted college students
            </p>
          </div>
        </section>

        {/* About — how it works */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="scroll-mt-20 border-t border-black/10 bg-brand-blue-soft/50"
        >
          <div className="mx-auto w-full max-w-5xl px-4 py-12">
            <h2 id="about-heading" className="text-center text-2xl font-semibold tracking-tight">
              About
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-center text-base leading-7 text-ink/70">
              Three simple steps. Clear for families, straightforward for students.
            </p>
            <ol className="mt-8 grid gap-4 sm:grid-cols-3">
              {STEPS.map((step, i) => (
                <li
                  key={step.title}
                  className="rounded-3xl border border-black/10 bg-white p-6 text-left"
                >
                  <p className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue text-base font-semibold text-white">
                    {i + 1}
                  </p>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 text-base leading-7 text-ink/70">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Mission */}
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
              Everyday support from people you can trust — and meaningful work for students.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <article className="rounded-3xl bg-brand-blue p-6 text-white">
                <h3 className="text-lg font-semibold">For individuals &amp; families</h3>
                <p className="mt-1 leading-7 text-white/85">
                  Reliable help with everyday tasks and one-on-one lessons,
                  explained in plain language — timing, scope, and what to
                  expect, all up front.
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

        {/* Final CTA */}
        <section id="signup" aria-labelledby="signup-heading" className="scroll-mt-20 border-t border-black/10 bg-brand-blue">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-4 px-4 py-12 text-center">
            <h2 id="signup-heading" className="max-w-xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Making Life Easier,{" "}
              <span className="bg-brand-yellow px-2 text-ink">One Student at a Time.</span>
            </h2>
            <p className="max-w-xl text-base leading-7 text-white/85">
              Tell us what you need — everyday help or a personalized lesson —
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
      </main>

      <footer className="safe-bottom border-t border-black/10 bg-white">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-2 px-4 py-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm font-semibold">StudentShift</p>
          <p className="text-sm text-ink/60">
            Student services for individuals and families. Light mode, mobile first.
          </p>
        </div>
      </footer>
    </div>
  );
}
