"use client";

import { useState } from "react";
import FormErrorBanner from "./FormErrorBanner";

interface CheckInboxStepProps {
  userEmail: string;
  onBack: () => void;
  onResend: () => Promise<void>;
}

export default function CheckInboxStep({ userEmail, onBack, onResend }: CheckInboxStepProps) {
  const [resendError, setResendError] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);

  async function handleResend() {
    setResendError(null);
    setResent(false);
    setResending(true);
    try {
      await onResend();
      setResent(true);
    } catch (resendError) {
      setResendError(
        resendError instanceof Error
          ? resendError.message
          : "Something went wrong. Try again.",
      );
    } finally {
      setResending(false);
    }
  }

  return (
    <div className="space-y-5 text-center">
      <p className="text-base leading-7 text-stone-600">
        We sent a verification link to{" "}
        <span className="font-semibold text-stone-900">{userEmail}</span>.
      </p>
      {resendError ? <FormErrorBanner message={resendError} /> : null}
      {resent ? (
        <p role="status" className="text-sm text-stone-600">
          Sent again. Check your inbox.
        </p>
      ) : null}
      <button
        type="button"
        onClick={handleResend}
        disabled={resending}
        className="w-full text-center text-base font-semibold text-brand-blue-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark disabled:opacity-60"
      >
        {resending ? "Sending…" : "Resend link"}
      </button>
      <button
        type="button"
        onClick={onBack}
        className="w-full text-center text-base font-semibold text-brand-blue-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark"
      >
        Wrong email? Go back
      </button>
    </div>
  );
}
