import type { Metadata } from "next";
import Link from "next/link";
import AuthShell from "../../_components/auth/AuthShell";
import ParentSignupForm from "../../_components/auth/ParentSignupForm";

export const metadata: Metadata = {
  title: "Parent sign up | StudentShift",
  description:
    "Parents join StudentShift with email and phone verification. Home and family details come later, at booking.",
};

export default function ParentSignupRoute() {
  return (
    <AuthShell
      title="Sign up as a parent"
      subtitle="Email and phone verification only. Home and family details come later, at booking."
    >
      <ParentSignupForm />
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
