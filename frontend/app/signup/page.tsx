import type { Metadata } from "next";
import Link from "next/link";
import AuthShell from "../_components/auth/AuthShell";
import RoleCard from "../_components/auth/RoleCard";

export const metadata: Metadata = {
  title: "Sign up | StudentShift",
  description:
    "Join StudentShift as a student or a parent. Verified school emails and phone confirmation keep the community safe.",
};

export default function SignupRoute() {
  return (
    <AuthShell
      title="Join StudentShift"
      subtitle="A verified community. Parents invite students into their homes, so everyone confirms who they are."
    >
      <div className="space-y-4">
        <RoleCard
          href="/signup/student"
          title="I'm a student"
          description="Find flexible gigs near campus."
        />
        <RoleCard
          href="/signup/parent"
          title="I'm a parent"
          description="Hire verified students you can trust."
        />
        <p className="pt-2 text-center text-base text-stone-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-brand-blue-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark"
          >
            Log in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
