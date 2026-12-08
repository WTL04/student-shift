"use client";

import { useRef } from "react";

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
  length?: number;
}

function onlyDigits(s: string): string {
  return s.replace(/\D/g, "");
}

/**
 * Six single-digit boxes: auto-advance, backspace nav,
 * arrow keys, and full-code paste support.
 */
export default function OtpInput({
  value,
  onChange,
  error,
  disabled,
  length = 6,
}: OtpInputProps) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = onlyDigits(value).slice(0, length).padEnd(length, "");

  function setFromString(next: string, focusIndex?: number) {
    onChange(onlyDigits(next).slice(0, length));
    if (focusIndex !== undefined) refs.current[focusIndex]?.focus();
  }

  return (
    <div>
      <div
        role="group"
        aria-label="6-digit verification code"
        aria-describedby={error ? "otp-error" : undefined}
        className="flex gap-2"
        onPaste={(e) => {
          e.preventDefault();
          const pasted = e.clipboardData.getData("text");
          if (!pasted) return;
          setFromString(pasted, Math.min(onlyDigits(pasted).length, length - 1));
        }}
      >
        {Array.from({ length }, (_, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            aria-label={`Digit ${i + 1}`}
            maxLength={1}
            value={digits[i] ?? ""}
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            onChange={(e) => {
              const d = onlyDigits(e.target.value);
              if (!d) {
                const next = digits.split("");
                next[i] = "";
                onChange(next.join("").trim());
                return;
              }
              const next = digits.split("");
              // Typing into a filled box replaces it and advances.
              next[i] = d[d.length - 1] ?? "";
              onChange(next.join("").replace(/\s/g, ""));
              if (i < length - 1) refs.current[i + 1]?.focus();
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !digits[i] && i > 0) {
                e.preventDefault();
                const next = digits.split("");
                next[i - 1] = "";
                onChange(next.join("").trim());
                refs.current[i - 1]?.focus();
              }
              if (e.key === "ArrowLeft" && i > 0) {
                e.preventDefault();
                refs.current[i - 1]?.focus();
              }
              if (e.key === "ArrowRight" && i < length - 1) {
                e.preventDefault();
                refs.current[i + 1]?.focus();
              }
            }}
            className={`h-[52px] w-full min-w-0 rounded-xl border bg-white text-center text-xl font-semibold text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-blue-dark/20 disabled:opacity-60 ${
              error
                ? "border-red-600 focus:border-red-600"
                : "border-stone-300 focus:border-brand-blue-dark"
            }`}
          />
        ))}
      </div>
      {error ? (
        <p id="otp-error" role="alert" className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
