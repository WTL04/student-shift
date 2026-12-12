import type { ReactNode } from "react";

interface AuthShellProps {
  title: string;
  subtitle?: string;
  trustLine?: string;
  titleCentered?: boolean;
  children: ReactNode;
}

/**
 * Narrow, calm, mobile-first shell for all auth screens.
 * Base = full-width on phones; card chrome appears at sm+.
 */
export default function AuthShell({
  title,
  subtitle,
  trustLine,
  titleCentered = false,
  children,
}: AuthShellProps) {
  return (
    <div className="flex flex-1 flex-col bg-stone-50">
      <main className="safe-bottom mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-8 sm:justify-center sm:py-12">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <h1
            className={`text-2xl font-semibold tracking-tight text-stone-900 ${
              titleCentered ? "text-center" : ""
            }`}
          >
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-2 text-base leading-7 text-stone-600">{subtitle}</p>
          ) : null}
          <div className="mt-6">{children}</div>
          {trustLine ? (
            <p className="mt-6 border-t border-stone-100 pt-4 text-sm leading-6 text-stone-500">
              {trustLine}
            </p>
          ) : null}
        </div>
      </main>
    </div>
  );
}
