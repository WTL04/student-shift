import type { Metadata } from "next";
import Link from "next/link";
import AuthShell from "../../_components/auth/AuthShell";
import SchoolSignInButton from "../../_components/auth/SchoolSignInButton";

export const metadata: Metadata = {
  title: "Student sign up | StudentShift",
  description:
    "Students join StudentShift with their school account.",
};

export default function StudentSignupRoute() {
  return (
    <AuthShell
      title="Sign up as a student"
      subtitle="One way in: your school account."
      trustLine="We only accept school accounts so every student on the platform is verified."
    >
      <SchoolSignInButton
        label="Continue with your school account"
        nextPath="/student"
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
