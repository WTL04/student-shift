"use client";

import { useState } from "react";
import { resendPhoneCode, verifyPhoneCode } from "@/app/_lib/auth/api";
import FormErrorBanner from "./FormErrorBanner";
import OtpInput from "./OtpInput";
import SubmitButton from "./SubmitButton";

interface PhoneVerifyStepProps {
  phoneDisplay: string;
  onVerified: () => void;
  onBack: () => void;
}

export default function PhoneVerifyStep({
  phoneDisplay,
  onVerified,
  onBack,
}: PhoneVerifyStepProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    if (code.replace(/\D/g, "").length !== 6) {
      setError("Enter the 6-digit code we sent you.");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      // TODO: api call
      await verifyPhoneCode(phoneDisplay, code);
      onVerified();
    } catch {
      setServerError("Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResend() {
    setServerError(null);
    setResending(true);
    try {
      // TODO: api call
      await resendPhoneCode(phoneDisplay);
    } catch {
      setServerError("Something went wrong. Try again.");
    } finally {
      setResending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-stone-900">
          Verify your phone
        </h2>
        <p className="mt-2 text-base leading-7 text-stone-600">
          Enter the 6-digit code sent to{" "}
          <span className="font-semibold text-stone-900">{phoneDisplay}</span>.
        </p>
      </div>
      {serverError ? <FormErrorBanner message={serverError} /> : null}
      <OtpInput
        value={code}
        onChange={(v) => {
          setCode(v);
          if (error && v.replace(/\D/g, "").length === 6) setError(null);
        }}
        error={error ?? undefined}
        disabled={submitting}
      />
      <SubmitButton loading={submitting}>Verify phone</SubmitButton>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="text-base font-semibold text-brand-blue-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark"
        >
          Go back
        </button>
        <button
          type="button"
          onClick={handleResend}
          disabled={resending}
          className="text-base font-semibold text-brand-blue-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark disabled:opacity-60"
        >
          {resending ? "Sending…" : "Resend code"}
        </button>
      </div>
    </form>
  );
}
