"use client";

import { useState } from "react";
import { resendEmailLink } from "@/app/_lib/auth/api";
import FormErrorBanner from "./FormErrorBanner";
import ResendButton from "./ResendButton";

interface CheckInboxStepProps {
  email: string;
  onBack: () => void;
}

export default function CheckInboxStep({ email, onBack }: CheckInboxStepProps) {
  const [resendError, setResendError] = useState<string | null>(null);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-stone-900">Check your inbox</h2>
        <p className="mt-2 text-base leading-7 text-stone-600">
          We sent a verification link to{" "}
          <span className="font-semibold text-stone-900">{email}</span>.
        </p>
      </div>
      {resendError ? <FormErrorBanner message={resendError} /> : null}
      <ResendButton
        onResend={async () => {
          setResendError(null);
          try {
            // TODO: api call
            await resendEmailLink(email);
          } catch {
            setResendError("Something went wrong. Try again.");
          }
        }}
      />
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
