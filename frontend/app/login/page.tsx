import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthShell from "../_components/auth/AuthShell";
import LoginForm from "../_components/auth/LoginForm";
import { createSupabaseServerClient } from "../_lib/supabase/server";

export const instant = false;

export const metadata: Metadata = {
  title: "Log in | StudentShift",
  description:
    "Log in to StudentShift with your school account. Students use their school (.edu) account.",
};

const allowedAuthErrors = new Set([
  "Sign-in was cancelled before completing. Try again.",
  "School sign-in could not be completed. Try again.",
  "Sign-in session could not be established. Try again.",
  "Sign-in completed but no session was found. Try again.",
  "We could not save your account type. Try again.",
  "We could not tell whether this is a student or parent account. Choose one to continue.",
  "Choose whether you are signing in as a student or a parent.",
]);

const fallbackAuthError = "Something went wrong. Try again.";

export default async function LoginRoute({
  searchParams,
}: {
  searchParams: Promise<{ auth_error?: string }>;
}) {
  const supabaseServerClient = await createSupabaseServerClient();
  const { data } = await supabaseServerClient.auth.getUser();
  const signedInRole = data.user?.user_metadata?.role;
  if (signedInRole === "student") redirect("/student");
  if (signedInRole === "parent") redirect("/parent");

  const resolvedSearchParams = await searchParams;
  const rawAuthError = resolvedSearchParams.auth_error;
  const authError = rawAuthError
    ? allowedAuthErrors.has(rawAuthError)
      ? rawAuthError
      : fallbackAuthError
    : undefined;
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in with your school account."
    >
      <LoginForm authError={authError} />
    </AuthShell>
  );
}
