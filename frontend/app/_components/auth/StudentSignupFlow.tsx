"use client";

import Link from "next/link";
import { useState } from "react";
import { sendStudentSignupEmailLink } from "@/app/_lib/auth/emailAuth";
import type { StudentSignupInput } from "@/app/_lib/auth/types";
import AuthShell from "./AuthShell";
import CheckInboxStep from "./CheckInboxStep";
import StudentSignupForm from "./StudentSignupForm";

export default function StudentSignupFlow() {
  const [sentInput, setSentInput] = useState<StudentSignupInput | null>(null);

  async function resendSignupEmailLink() {
    if (!sentInput) return;
    await sendStudentSignupEmailLink(sentInput);
  }

  if (sentInput) {
    return (
      <AuthShell title="Check your inbox" titleCentered>
        <CheckInboxStep
          userEmail={sentInput.schoolEmail.trim()}
          onBack={() => setSentInput(null)}
          onResend={resendSignupEmailLink}
        />
        <p className="mt-6 text-center text-base text-stone-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-brand-blue-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark"
          >
            Log in
          </Link>
        </p>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Sign up as a student"
      subtitle="One way in: your school email."
      trustLine="We only accept school emails so every student on the platform is verified."
    >
      <StudentSignupForm onSent={setSentInput} />
      <p className="mt-6 text-center text-base text-stone-600">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-brand-blue-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark"
        >
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
