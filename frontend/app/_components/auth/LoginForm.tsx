"use client";

import { useState } from "react";
import type { Role } from "@/app/_lib/auth/types";
import FormErrorBanner from "./FormErrorBanner";
import SchoolSignInButton from "./SchoolSignInButton";

interface LoginFormProps {
  authError?: string;
}

export default function LoginForm({ authError }: LoginFormProps) {
  const [role, setRole] = useState<Role>("student");
  const [dismissedError, setDismissedError] = useState<string | undefined>(undefined);
  const visibleAuthError = authError && dismissedError !== authError ? authError : undefined;

  return (
    <div className="space-y-5">
      {visibleAuthError ? (
        <FormErrorBanner message={visibleAuthError} onDismiss={() => setDismissedError(authError)} />
      ) : null}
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
                className={`flex h-12 cursor-pointer items-center justify-center rounded-lg text-base font-semibold transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-visible:outline-brand-blue-dark ${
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
                  onChange={() => setRole(r)}
                  className="sr-only"
                />
                <span className="capitalize">{r}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <SchoolSignInButton
        label="Continue with your school account"
        nextPath={role === "student" ? "/student" : "/parent"}
        onAttemptStart={() => setDismissedError(authError)}
      />
    </div>
  );
}