"use client";

import Link from "next/link";
import { useState } from "react";
import { submitParentSignup } from "@/app/_lib/auth/api";
import type { ParentSignupInput } from "@/app/_lib/auth/types";
import {
  validateEmail,
  validateName,
  validateParentSignup,
  validatePhone,
  validateZipCode,
} from "@/app/_lib/auth/validation";
import CheckInboxStep from "./CheckInboxStep";
import FormErrorBanner from "./FormErrorBanner";
import PhoneField from "./PhoneField";
import PhoneVerifyStep from "./PhoneVerifyStep";
import SubmitButton from "./SubmitButton";
import TextField from "./TextField";

const EMPTY: ParentSignupInput = {
  fullName: "",
  email: "",
  countryCode: "+1",
  phone: "",
  zipCode: "",
};

export default function ParentSignupForm() {
  const [input, setInput] = useState<ParentSignupInput>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof ParentSignupInput, string>>>({});
  const [step, setStep] = useState<"form" | "check-inbox" | "verify-phone" | "done">("form");
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  function set<K extends keyof ParentSignupInput>(key: K, value: ParentSignupInput[K]) {
    setInput((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateParentSignup(input);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setServerError(null);
    setSubmitting(true);
    try {
      // TODO: api call
      await submitParentSignup(input);
      setStep("check-inbox");
    } catch {
      setServerError("Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (step === "check-inbox") {
    return (
      <div className="space-y-5">
        <CheckInboxStep email={input.email.trim()} onBack={() => setStep("form")} />
        <button
          type="button"
          onClick={() => setStep("verify-phone")}
          className="w-full text-center text-sm font-semibold text-stone-500 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark"
        >
          Demo: continue to phone verification →
        </button>
      </div>
    );
  }

  if (step === "verify-phone") {
    return (
      <PhoneVerifyStep
        phoneDisplay={`${input.countryCode} ${input.phone}`}
        onVerified={() => setStep("done")}
        onBack={() => setStep("check-inbox")}
      />
    );
  }

  if (step === "done") {
    return (
      <div className="space-y-4 text-center">
        <h2 className="text-xl font-semibold text-stone-900">You&apos;re verified</h2>
        <p className="text-base leading-7 text-stone-600">
          Your email and phone are confirmed. We&apos;ll be in touch about next steps.
        </p>
        <Link
          href="/login"
          className="flex h-[52px] w-full items-center justify-center rounded-xl bg-brand-blue-dark text-base font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark"
        >
          Continue to log in
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {serverError ? <FormErrorBanner message={serverError} /> : null}

      <TextField
        id="parent-name"
        label="Full name"
        type="text"
        autoComplete="name"
        placeholder="Alex Rivera"
        required
        value={input.fullName}
        onChange={(e) => set("fullName", e.target.value)}
        onBlur={() => {
          const msg = validateName(input.fullName);
          setErrors((p) => ({ ...p, fullName: msg }));
        }}
        error={errors.fullName}
        disabled={submitting}
      />

      <TextField
        id="parent-email"
        label="Email"
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        placeholder="you@example.com"
        helperText="We'll send a verification link."
        required
        value={input.email}
        onChange={(e) => set("email", e.target.value)}
        onBlur={() => {
          const msg = validateEmail(input.email);
          setErrors((p) => ({ ...p, email: msg }));
        }}
        error={errors.email}
        disabled={submitting}
      />

      <PhoneField
        id="parent-phone"
        label="Mobile phone number"
        countryCode={input.countryCode}
        onCountryCodeChange={(c) => set("countryCode", c)}
        phone={input.phone}
        onPhoneChange={(p) => set("phone", p)}
        onBlur={() => {
          const msg = validatePhone(input.phone);
          setErrors((prev) => ({ ...prev, phone: msg }));
        }}
        helperText="For security and booking alerts."
        required
        error={errors.phone}
        disabled={submitting}
      />

      <TextField
        id="parent-zip"
        label="ZIP code"
        type="text"
        inputMode="numeric"
        autoComplete="postal-code"
        placeholder="02139"
        maxLength={10}
        required
        value={input.zipCode}
        onChange={(e) => set("zipCode", e.target.value)}
        onBlur={() => {
          const msg = validateZipCode(input.zipCode);
          setErrors((p) => ({ ...p, zipCode: msg }));
        }}
        error={errors.zipCode}
        disabled={submitting}
      />

      <SubmitButton loading={submitting}>Verify my email</SubmitButton>
    </form>
  );
}
