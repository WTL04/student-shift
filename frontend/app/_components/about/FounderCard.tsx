import Image from "next/image";

export type Founder = {
  name: string;
  initials: string;
  photoSrc?: string;
};

export default function FounderCard({ name, initials, photoSrc }: Founder) {
  return (
    <article className="flex flex-col items-center px-4 py-8 text-center sm:py-10">
      <div className="relative aspect-[3/4] w-full max-w-[240px] overflow-hidden rounded-2xl bg-brand-blue-soft/60">
        {photoSrc ? (
          <Image
            src={photoSrc}
            alt={name}
            fill
            sizes="(max-width: 640px) 50vw, 240px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-5xl font-semibold tracking-tight text-brand-blue">
              {initials}
            </span>
          </div>
        )}
      </div>
      <h3 className="mt-4 text-lg font-medium sm:text-xl">{name}</h3>
    </article>
  );
}
