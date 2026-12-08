"use client";

import Link from "next/link";
import { useState } from "react";
import { sendLoginLink } from "@/app/_lib/auth/api";
import type { Role } from "@/app/_lib/auth/types";
import { validateEduEmail, validateEmail } from "@/app/_lib/auth/validation";
import CheckInboxStep from "./CheckInboxStep";
import FormErrorBanner from "./FormErrorBanner";
import SubmitButton from "./SubmitButton";
import TextField from "./TextField";

export default function LoginForm() {
  const [role, setRole] = useState<Role>("student");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  function validateCurrent(value: string, currentRole: Role): string | undefined {
    return currentRole === "student" ? validateEduEmail(value) : validateEmail(value);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg = validateCurrent(email, role);
    setError(msg);
    if (msg) return;
    setServerError(null);
    setSubmitting(true);
    try {
      // TODO: api call
      await sendLoginLink({ role, email: email.trim() });
      setSubmitted(true);
    } catch {
      setServerError("Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <CheckInboxStep email={email.trim()} onBack={() => setSubmitted(false)} />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {serverError ? <FormErrorBanner message={serverError} /> : null}

      <fieldset>
        <legend className="mb-2 block text-sm font-medium text-stone-900">
          I am a…
        </legend>
        <div
          role="radiogroup"
          aria-label="Role"
          className="grid grid-cols-2 gap-1 rounded-xl bg-stone-100 p-1"
        >
          {(["student", "parent"] as const).map((r) => {
            const selected = role === r;
            return (
              <label
                key={r}
                className={`flex h-12 cursor-pointer items-center justify-center rounded-lg text-base font-semibold transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-blue-dark ${
                  selected
                    ? "bg-white text-stone-900 shadow-sm"
                    : "text-stone-500 hover:text-stone-700"
                }`}
              >
                <input
                  type="radio"
                  name="login-role"
                  value={r}
                  checked={selected}
                  onChange={() => {
                    setRole(r);
                    setError(validateCurrent(email, r) && email ? validateCurrent(email, r) : undefined);
                    // Keep typed input; only re-validate if an error is showing.
                  }}
                  className="sr-only"
                />
                <span className="capitalize">{r}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {role === "student" ? (
        <TextField
          id="login-email"
          label="School email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="you@university.edu"
          helperText="Students sign in with their school email only."
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setError(validateEduEmail(email))}
          error={error}
          disabled={submitting}
        />
      ) : (
        <TextField
          id="login-email"
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="you@example.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setError(validateEmail(email))}
          error={error}
          disabled={submitting}
        />
      )}

      <SubmitButton loading={submitting}>Send me a login link</SubmitButton>

      <p className="text-center text-base text-stone-600">
        New here?{" "}
        <Link
          href="/signup"
          className="font-semibold text-brand-blue-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}
