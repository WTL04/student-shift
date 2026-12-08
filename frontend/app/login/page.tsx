import type { Metadata } from "next";
import AuthShell from "../_components/auth/AuthShell";
import LoginForm from "../_components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log in | StudentShift",
  description:
    "Log in to StudentShift with a secure email link. Students use their school (.edu) email.",
};

export default function LoginRoute() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Passwordless sign-in. We'll email you a secure login link."
    >
      <LoginForm />
    </AuthShell>
  );
}
