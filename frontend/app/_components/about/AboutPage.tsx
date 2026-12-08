import Link from "next/link";
import FounderCard, { type Founder } from "./FounderCard";

const FOUNDERS: readonly Founder[] = [
  { name: "Noah Martinez", initials: "NM" },
  { name: "Naomi Rosales", initials: "NR" },
];

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col">
      <section aria-labelledby="about-heading" className="bg-brand-blue-soft/50">
        <div className="mx-auto w-full max-w-5xl px-4 py-10 text-center sm:py-14">
          <h1 id="about-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            About Us
          </h1>
        </div>
      </section>

      <section aria-label="Our story">
        <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-12">
          <p className="text-base leading-8 text-ink/70">
            StudentShift was created to make finding dependable help simple,
            affordable, and stress free. Whether you need a tutor, a babysitter,
            pet care, help with household tasks, or someone to lend a hand,
            finding trustworthy support should not be difficult.
          </p>
          <p className="mt-4 text-base leading-8 text-ink/70">
            We connect individuals and families with motivated college students
            who are looking to earn income while gaining valuable real world
            experience. Every connection is built around trust, flexibility,
            and convenience, making it easier to find the help you need while
            supporting students as they work toward their future.
          </p>
          <p className="mt-4 text-base leading-8 text-ink/70">
            At StudentShift, we believe everyone benefits when communities
            support one another. By creating meaningful opportunities for
            students and providing reliable help for everyday needs, we are
            building a platform that makes life a little easier for everyone
            involved.
          </p>
        </div>
      </section>

      <section aria-labelledby="founders-heading" className="border-t border-black/10">
        <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:py-12">
          <h2 id="founders-heading" className="text-center text-2xl font-semibold tracking-tight">
            Meet the Founders
          </h2>
          <div className="mt-6 grid grid-cols-2 divide-x divide-ink/70">
            {FOUNDERS.map((founder) => (
              <FounderCard key={founder.name} {...founder} />
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link
              href="/#signup"
              className="flex h-12 items-center justify-center whitespace-nowrap rounded-full bg-brand-blue px-8 text-base font-semibold text-white transition-colors hover:bg-brand-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              Get started
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
