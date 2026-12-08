import Link from "next/link";

interface RoleCardProps {
  href: string;
  title: string;
  description: string;
}

export default function RoleCard({ href, title, description }: RoleCardProps) {
  return (
    <Link
      href={href}
      className="block rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-colors hover:border-brand-blue-dark/40 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark"
    >
      <span className="text-lg font-semibold text-stone-900">{title}</span>
      <span className="mt-1 block text-base leading-7 text-stone-600">
        {description}
      </span>
      <span aria-hidden="true" className="mt-3 block text-base font-semibold text-brand-blue-dark">
        Continue →
      </span>
    </Link>
  );
}
