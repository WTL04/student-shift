import Image from "next/image";

export default function HeroSection() {
  return (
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
  );
}
