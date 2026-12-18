import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="bg-white">
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-5xl flex-col justify-center px-4 py-12">
        <div className="flex flex-col items-center gap-5 text-center sm:gap-6">
          <Image
            src="/studentshift-logo.avif"
            alt="StudentShift logo"
            width={88}
            height={88}
            className="h-16 w-16 sm:h-[88px] sm:w-[88px]"
          />
          <h1
            id="hero-heading"
            className="max-w-2xl text-balance text-[clamp(2rem,8vw,2.75rem)] font-semibold leading-tight tracking-tight text-brand-blue sm:text-5xl"
          >
            Making Life Easier,{" "}
            <span className="box-decoration-clone rounded-md bg-brand-yellow px-2 text-ink">
              One Student at a Time.
            </span>
          </h1>
          <p className="max-w-xl text-pretty text-base leading-7 text-ink/70 sm:text-lg sm:leading-8">
            Connecting individuals and families with trusted college students for everyday help and personalized lessons
          </p>
          <div className="flex w-full max-w-md flex-row justify-center gap-3">
            <Link
              href="/signup"
              className="flex h-12 flex-1 items-center justify-center rounded-full bg-brand-blue whitespace-nowrap px-4 text-base font-semibold text-white transition-colors hover:bg-brand-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:flex-none sm:px-8"
            >
              Get started
            </Link>
            <Link
              href="#how-it-works"
              className="flex h-12 flex-1 items-center justify-center rounded-full border border-brand-blue/30 whitespace-nowrap px-4 text-base font-semibold text-brand-blue-dark transition-colors hover:bg-brand-blue-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:flex-none sm:px-8"
            >
              How it works
            </Link>
          </div>
          <p className="text-sm text-ink/60">
            Everyday help · Personalized lessons · Trusted college students
          </p>
        </div>
      </div>
    </section>
  );
}
