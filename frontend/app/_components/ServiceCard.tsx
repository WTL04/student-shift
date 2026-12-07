import Image from "next/image";
import type { ReactNode } from "react";

type ServiceCardProps = {
  title: string;
  body: string;
  imageSrc?: string;
  imageAlt?: string;
  icon?: ReactNode;
};

export default function ServiceCard({ title, body, imageSrc, imageAlt, icon }: ServiceCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-black/10 bg-white">
      <div className="relative aspect-[4/3] bg-brand-blue-soft/60">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt ?? title}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-brand-blue" aria-hidden="true">
            {icon}
          </div>
        )}
      </div>
      <div className="px-6 pb-7 pt-5 text-center">
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 text-base leading-7 text-ink/70">{body}</p>
      </div>
    </article>
  );
}
