import type { ButtonHTMLAttributes, ReactNode } from "react";

interface SubmitButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  children: ReactNode;
}

export default function SubmitButton({
  loading,
  children,
  disabled,
  ...rest
}: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={disabled ?? loading}
      aria-busy={loading ? true : undefined}
      {...rest}
      className={`flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-brand-blue-dark text-base font-semibold text-white transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-60 ${
        rest.className ?? ""
      }`}
    >
      {loading ? (
        <>
          <span
            aria-hidden="true"
            className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white"
          />
          <span>{typeof children === "string" ? children : "Submitting…"}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
