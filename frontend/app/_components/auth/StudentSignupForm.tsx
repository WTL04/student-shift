"use client";

import Link from "next/link";
import { useState } from "react";
import { submitStudentSignup } from "@/app/_lib/auth/api";
import type { StudentSignupInput } from "@/app/_lib/auth/types";
import {
  validateDateOfBirth,
  validateEduEmail,
  validateName,
  validateStudentSignup,
} from "@/app/_lib/auth/validation";
import CheckInboxStep from "./CheckInboxStep";
import FormErrorBanner from "./FormErrorBanner";
import PhoneField from "./PhoneField";
import PhoneVerifyStep from "./PhoneVerifyStep";
import SubmitButton from "./SubmitButton";
import TextField from "./TextField";

const EMPTY: StudentSignupInput = {
  fullName: "",
  schoolEmail: "",
  dateOfBirth: "",
  countryCode: "+1",
  phone: "",
  over18: false,
};

export default function StudentSignupForm() {
  const [input, setInput] = useState<StudentSignupInput>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof StudentSignupInput, string>>>({});
  const [step, setStep] = useState<"form" | "check-inbox" | "verify-phone" | "done">("form");
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  function set<K extends keyof StudentSignupInput>(key: K, value: StudentSignupInput[K]) {
    setInput((prev) => ({ ...prev, [key]: value }));
  }

  function validateField(key: keyof StudentSignupInput) {
    // Validate on blur without clearing typed input.
    const all = validateStudentSignup(input);
    setErrors((prev) => ({ ...prev, [key]: all[key] }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateStudentSignup(input);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setServerError(null);
    setSubmitting(true);
    try {
      // TODO: api call
      await submitStudentSignup(input);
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
        <CheckInboxStep email={input.schoolEmail.trim()} onBack={() => setStep("form")} />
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
          Your school email and phone are confirmed. We&apos;ll be in touch about next steps.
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
        id="student-name"
        label="Full name"
        type="text"
        autoComplete="name"
        placeholder="Jordan Lee"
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
        id="student-email"
        label="School email"
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        placeholder="you@university.edu"
        helperText="Use your .edu email. We'll send a verification link."
        required
        value={input.schoolEmail}
        onChange={(e) => set("schoolEmail", e.target.value)}
        onBlur={() => {
          const msg = validateEduEmail(input.schoolEmail);
          setErrors((p) => ({ ...p, schoolEmail: msg }));
        }}
        error={errors.schoolEmail}
        disabled={submitting}
      />

      <TextField
        id="student-dob"
        label="Date of birth"
        type="date"
        autoComplete="bday"
        required
        value={input.dateOfBirth}
        onChange={(e) => set("dateOfBirth", e.target.value)}
        onBlur={() => {
          const msg = validateDateOfBirth(input.dateOfBirth);
          setErrors((p) => ({ ...p, dateOfBirth: msg }));
        }}
        error={errors.dateOfBirth}
        disabled={submitting}
      />

      <PhoneField
        id="student-phone"
        label="Mobile phone number"
        countryCode={input.countryCode}
        onCountryCodeChange={(c) => set("countryCode", c)}
        phone={input.phone}
        onPhoneChange={(p) => set("phone", p)}
        onBlur={() => validateField("phone")}
        helperText="For security and booking alerts. Never shown to parents until a gig is confirmed."
        required
        error={errors.phone}
        disabled={submitting}
      />

      <div>
        <label htmlFor="student-over18" className="flex cursor-pointer items-start gap-3">
          <input
            id="student-over18"
            type="checkbox"
            checked={input.over18}
            onChange={(e) => set("over18", e.target.checked)}
            onBlur={() => validateField("over18")}
            disabled={submitting}
            aria-invalid={errors.over18 ? true : undefined}
            aria-describedby={errors.over18 ? "student-over18-error" : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-[#000060]"
          />
          <span className="text-base leading-7 text-stone-700">
            I am 18 or older and agree to the{" "}
            <Link href="/terms" className="font-semibold text-brand-blue-dark underline-offset-4 hover:underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="font-semibold text-brand-blue-dark underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.over18 ? (
          <p id="student-over18-error" role="alert" className="mt-1.5 text-sm text-red-700">
            {errors.over18}
          </p>
        ) : null}
      </div>

      <SubmitButton loading={submitting}>Verify my school email</SubmitButton>

      <p className="text-center text-sm leading-6 text-stone-500">
        We only accept school emails so every student on the platform is verified.
      </p>
    </form>
  );
}
