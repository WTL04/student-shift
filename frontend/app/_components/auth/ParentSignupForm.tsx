"use client";

import { useState } from "react";
import { sendEmailLoginLink } from "@/app/_lib/auth/emailAuth";
import type { ParentSignupInput } from "@/app/_lib/auth/types";
import {
  validateEmail,
  validateName,
  validateParentSignup,
  validateZipCode,
} from "@/app/_lib/auth/validation";
import CheckInboxStep from "./CheckInboxStep";
import FormErrorBanner from "./FormErrorBanner";
import SubmitButton from "./SubmitButton";
import TextField from "./TextField";

const EMPTY: ParentSignupInput = {
  fullName: "",
  email: "",
  zipCode: "",
};

export default function ParentSignupForm() {
  const [input, setInput] = useState<ParentSignupInput>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof ParentSignupInput, string>>>({});
  const [step, setStep] = useState<"form" | "check-inbox">("form");
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  function set<K extends keyof ParentSignupInput>(key: K, value: ParentSignupInput[K]) {
    setInput((prev) => ({ ...prev, [key]: value }));
  }

  async function sendCurrentEmailLink() {
    await sendEmailLoginLink(input.email.trim(), {
      role: "parent",
      full_name: input.fullName.trim(),
      zip_code: input.zipCode.trim(),
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateParentSignup(input);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setServerError(null);
    setSubmitting(true);
    try {
      await sendCurrentEmailLink();
      setStep("check-inbox");
    } catch (submitError) {
      setServerError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (step === "check-inbox") {
    return (
      <CheckInboxStep
        userEmail={input.email.trim()}
        onBack={() => setStep("form")}
        onResend={sendCurrentEmailLink}
      />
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
