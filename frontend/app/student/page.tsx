import type { Metadata } from "next";
import { redirect } from "next/navigation";
import CompleteStudentProfileForm from "../_components/auth/CompleteStudentProfileForm";
import { validateStudentProfile } from "../_lib/auth/validation";
import { createSupabaseServerClient } from "../_lib/supabase/server";

export const instant = false;

export const metadata: Metadata = {
  title: "Student dashboard | StudentShift",
  description: "Browse available gigs near campus.",
};

export default async function StudentDashboardRoute() {
  const supabaseServerClient = await createSupabaseServerClient();
  const { data } = await supabaseServerClient.auth.getUser();
  if (!data.user) redirect("/login");

  const userMetadata = data.user.user_metadata ?? {};
  if (userMetadata.role === "parent") redirect("/parent");
  if (userMetadata.role !== "student") {
    redirect(
      "/login?auth_error=" +
        encodeURIComponent("Choose whether you are signing in as a student or a parent."),
    );
  }
  const fullName =
    typeof userMetadata.full_name === "string" ? userMetadata.full_name : "";
  const schoolEmail = data.user.email ?? "";
  const profileErrors = validateStudentProfile({
    dateOfBirth: typeof userMetadata.date_of_birth === "string" ? userMetadata.date_of_birth : "",
  });
  if (profileErrors.dateOfBirth) {
    return (
      <div className="flex flex-1 flex-col bg-stone-50">
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-8 sm:py-12">
          <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
            Finish your profile
          </h1>
          <div className="mt-6">
            <CompleteStudentProfileForm fullName={fullName} schoolEmail={schoolEmail} />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col bg-stone-50">
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-8 sm:py-12">
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
          Student dashboard
        </h1>
        <p className="mt-2 text-base leading-7 text-stone-600">
          Available gigs will appear here.
        </p>
      </main>
    </div>
  );
}
