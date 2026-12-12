import { supabaseBrowserClient } from "@/app/_lib/supabase/client";

function toHumanReadableEmailErrorMessage(rawMessage: string): string {
  const normalizedMessage = rawMessage.toLowerCase();
  if (normalizedMessage.includes("rate") || normalizedMessage.includes("too many") || normalizedMessage.includes("throttle")) {
    return "Too many attempts. Wait a minute, then try again.";
  }
  if (normalizedMessage.includes("invalid") || normalizedMessage.includes("incorrect")) {
    return "Check the email address and try again.";
  }
  return "Something went wrong. Try again.";
}

export async function sendEmailLoginLink(
  userEmail: string,
  userMetadata: Record<string, string | boolean> = {},
): Promise<void> {
  const trimmedEmail = userEmail.trim();
  if (!trimmedEmail) {
    throw new Error("Enter your email address.");
  }
  const { error } = await supabaseBrowserClient.auth.signInWithOtp({
    email: trimmedEmail,
    options: {
      emailRedirectTo: `${window.location.origin}/auth/callback`,
      data: userMetadata,
    },
  });
  if (error) {
    throw new Error(toHumanReadableEmailErrorMessage(error.message));
  }
}

export async function sendStudentSignupEmailLink(sentInput: {
  schoolEmail: string;
  fullName: string;
  dateOfBirth: string;
}): Promise<void> {
  await sendEmailLoginLink(sentInput.schoolEmail.trim(), {
    role: "student",
    full_name: sentInput.fullName.trim(),
    date_of_birth: sentInput.dateOfBirth,
  });
}
