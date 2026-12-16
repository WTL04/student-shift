import type { TextareaHTMLAttributes } from "react";

interface TextAreaFieldProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {
  id: string;
  label: string;
  error?: string;
  helperText?: string;
}

export default function TextAreaField({
  id,
  label,
  error,
  helperText,
  required,
  ...textareaProps
}: TextAreaFieldProps) {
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
      <textarea
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        {...textareaProps}
        className={`min-h-28 w-full resize-y rounded-xl border bg-white px-4 py-3 text-[16px] leading-7 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-blue-dark/20 disabled:opacity-60 ${
          error
            ? "border-red-600 focus:border-red-600"
            : "border-stone-300 focus:border-brand-blue-dark"
        } ${textareaProps.className ?? ""}`}
      />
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
