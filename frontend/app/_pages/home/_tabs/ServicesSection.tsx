import ServiceCard from "../../../_components/ServiceCard";

function LaptopIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4.5" width="16" height="10.5" rx="1.5" />
      <path d="M2.5 19h19" />
    </svg>
  );
}

function BallIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M5 8c4 2 6 5 6.5 10" />
      <path d="M19 8c-4 2-6 5-6.5 10" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8L3.5 9.7l5.9-.9L12 3.5Z" />
    </svg>
  );
}

function MusicIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18V6l10-2v12" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 6.5h12V16h-12z" />
      <path d="M14.5 10h4l3 3v3h-7" />
      <circle cx="7" cy="18" r="1.8" />
      <circle cx="17.5" cy="18" r="1.8" />
    </svg>
  );
}

function SproutIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21v-8" />
      <path d="M12 13c0-3.5 2.5-6 6.5-6 0 3.5-2.5 6-6.5 6Z" />
      <path d="M12 13c0-3-2-5-5.5-5 0 3 2 5 5.5 5Z" />
    </svg>
  );
}

function PawIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="15.5" rx="3.5" ry="2.8" />
      <circle cx="7.5" cy="10.5" r="1.4" />
      <circle cx="12" cy="9" r="1.4" />
      <circle cx="16.5" cy="10.5" r="1.4" />
    </svg>
  );
}

function SmileIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.5 10.5h0" />
      <path d="M14.5 10.5h0" />
      <path d="M8.5 14c1 1.5 2.2 2.2 3.5 2.2s2.5-.7 3.5-2.2" />
    </svg>
  );
}

function ChairIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 3v10" />
      <path d="M7 13h10" />
      <path d="M7 13v8" />
      <path d="M17 13v8" />
      <path d="M7 6h6" />
    </svg>
  );
}

const LESSON_SERVICES = [
  {
    title: "Online Tutoring",
    body: "One on one help in school subjects, from homework to test prep.",
    icon: <LaptopIcon />,
  },
  {
    title: "Sports Lessons",
    body: "Learn the fundamentals or sharpen skills with a student athlete.",
    icon: <BallIcon />,
  },
  {
    title: "Dance Lessons",
    body: "Beginner friendly lessons in the styles you want to learn.",
    icon: <StarIcon />,
  },
  {
    title: "Music and Instrument Lessons",
    body: "Guitar, piano, voice, and more, taught at your pace.",
    icon: <MusicIcon />,
  },
] as const;

const HOME_SERVICES = [
  {
    title: "Moving Services",
    body: "Extra hands for heavy lifting and organized packing support.",
    icon: <TruckIcon />,
  },
  {
    title: "Gardening Services",
    body: "Lawn mowing, picking weeds, and simple yard cleanups.",
    icon: <SproutIcon />,
  },
  {
    title: "Dog Walking",
    body: "Reliable walks and drop in visits while you are away.",
    icon: <PawIcon />,
  },
  {
    title: "Babysitting",
    body: "Trusted sitters for date nights, after school, and weekends.",
    icon: <SmileIcon />,
  },
  {
    title: "Furniture Assembly",
    body: "Furniture assembly or installation, done right the first time.",
    icon: <ChairIcon />,
  },
] as const;

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 border-t border-black/10"
    >
      <div className="mx-auto w-full max-w-5xl px-4 py-12">
        <h2 id="services-heading" className="text-center text-2xl font-semibold tracking-tight">
          Services
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-base leading-7 text-ink/70">
          Real help for everyday life, from lessons to lawn care.
        </p>

        <h3 className="mt-10 text-center text-sm font-semibold uppercase tracking-widest text-ink/50">
          Lessons
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {LESSON_SERVICES.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              body={service.body}
              icon={service.icon}
            />
          ))}
        </div>

        <h3 className="mt-10 text-center text-sm font-semibold uppercase tracking-widest text-ink/50">
          Everyday help
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {HOME_SERVICES.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              body={service.body}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
