"use client";

interface PhoneFieldProps {
  id: string;
  label: string;
  countryCode: string;
  onCountryCodeChange: (code: string) => void;
  phone: string;
  onPhoneChange: (phone: string) => void;
  onBlur?: () => void;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export const COUNTRY_CODES = [
  { code: "+1", label: "US +1" },
  { code: "+1", label: "CA +1" },
  { code: "+44", label: "UK +44" },
  { code: "+52", label: "MX +52" },
  { code: "+91", label: "IN +91" },
  { code: "+86", label: "CN +86" },
  { code: "+234", label: "NG +234" },
] as const;

export default function PhoneField({
  id,
  label,
  countryCode,
  onCountryCodeChange,
  phone,
  onPhoneChange,
  onBlur,
  helperText,
  error,
  disabled,
  required,
}: PhoneFieldProps) {
  const describedBy = [
    helperText ? `${id}-helper` : null,
    error ? `${id}-error` : null,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-stone-900"
      >
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      <div className="flex gap-2">
        <label htmlFor={`${id}-country`} className="sr-only">
          Country code
        </label>
        <select
          id={`${id}-country`}
          value={countryCode}
          onChange={(e) => onCountryCodeChange(e.target.value)}
          disabled={disabled}
          className="h-[52px] w-28 shrink-0 rounded-xl border border-stone-300 bg-white px-2 text-[16px] text-stone-900 focus:border-brand-blue-dark focus:outline-none focus:ring-2 focus:ring-brand-blue-dark/20 disabled:opacity-60"
        >
          {COUNTRY_CODES.map((c, i) => (
            <option key={`${c.code}-${c.label}-${i}`} value={c.code}>
              {c.label}
            </option>
          ))}
        </select>
        <input
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="(555) 123-4567"
          value={phone}
          onChange={(e) => onPhoneChange(e.target.value)}
          onBlur={onBlur}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className={`h-[52px] min-w-0 flex-1 rounded-xl border bg-white px-4 text-[16px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-blue-dark/20 disabled:opacity-60 ${
            error
              ? "border-red-600 focus:border-red-600"
              : "border-stone-300 focus:border-brand-blue-dark"
          }`}
        />
      </div>
      {helperText && !error ? (
        <p id={`${id}-helper`} className="mt-1.5 text-sm leading-6 text-stone-500">
          {helperText}
        </p>
      ) : null}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-sm leading-6 text-red-700"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
