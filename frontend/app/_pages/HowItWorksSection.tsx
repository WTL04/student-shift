const STEPS = [
  {
    title: "Tell us what you need",
    body: "Everyday help or a personalized lesson. Describe it in plain words. It takes a minute.",
  },
  {
    title: "Match with a trusted student",
    body: "Get paired with a vetted college student whose skills fit your request.",
  },
  {
    title: "Get help with confidence",
    body: "Clear expectations on timing, scope, and communication before anything starts.",
  },
] as const;

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 border-t border-black/10 bg-brand-blue-soft/50"
    >
      <div className="mx-auto w-full max-w-5xl px-4 py-12">
        <h2 id="how-it-works-heading" className="text-center text-2xl font-semibold tracking-tight">
          How it Works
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
  );
}
