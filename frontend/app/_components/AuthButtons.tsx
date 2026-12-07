import Link from "next/link";

type AuthButtonsProps = {
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
};

export default function AuthButtons({ variant, onNavigate }: AuthButtonsProps) {
  if (variant === "mobile") {
    return (
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Link
          href="/#signup"
          onClick={onNavigate}
          className="flex h-12 items-center justify-center rounded-full border border-brand-blue/30 text-base font-semibold text-brand-blue-dark transition-colors hover:bg-brand-blue-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          Sign up
        </Link>
        <Link
          href="/#signup"
          onClick={onNavigate}
          className="flex h-12 items-center justify-center rounded-full bg-brand-blue text-base font-semibold text-white transition-colors hover:bg-brand-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          Log In
        </Link>
      </div>
    );
  }

  return (
    <div className="hidden items-center gap-2 md:flex">
      <Link
        href="/#signup"
        className="flex h-11 items-center rounded-full border border-brand-blue/30 px-5 text-sm font-semibold text-brand-blue-dark transition-colors hover:bg-brand-blue-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
      >
        Sign up
      </Link>
      <Link
        href="/#signup"
        className="flex h-11 items-center rounded-full bg-brand-blue px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
      >
        Log In
      </Link>
    </div>
  );
}
