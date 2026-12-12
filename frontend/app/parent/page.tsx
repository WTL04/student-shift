import type { Metadata } from "next";
import { redirect } from "next/navigation";
import CompleteParentProfileForm from "../_components/auth/CompleteParentProfileForm";
import { validateParentProfile } from "../_lib/auth/validation";
import { createSupabaseServerClient } from "../_lib/supabase/server";

export const instant = false;

export const metadata: Metadata = {
  title: "Parent dashboard | StudentShift",
  description: "View your bookings and upcoming gigs.",
};

export default async function ParentDashboardRoute() {
  const supabaseServerClient = await createSupabaseServerClient();
  const { data } = await supabaseServerClient.auth.getUser();
  if (!data.user) redirect("/login");

  const userMetadata = data.user.user_metadata ?? {};
  if (userMetadata.role === "student") redirect("/student");
  if (userMetadata.role !== "parent") {
    redirect(
      "/login?auth_error=" +
        encodeURIComponent("Choose whether you are signing in as a student or a parent."),
    );
  }
  const fullName =
    typeof userMetadata.full_name === "string" ? userMetadata.full_name : "";
  const userEmail = data.user.email ?? "";
  const profileErrors = validateParentProfile({
    zipCode: typeof userMetadata.zip_code === "string" ? userMetadata.zip_code : "",
  });
  if (profileErrors.zipCode) {
    return (
      <div className="flex flex-1 flex-col bg-stone-50">
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-8 sm:py-12">
          <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
            Finish your profile
          </h1>
          <div className="mt-6">
            <CompleteParentProfileForm fullName={fullName} userEmail={userEmail} />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col bg-stone-50">
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-8 sm:py-12">
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
          Parent dashboard
        </h1>
        <p className="mt-2 text-base leading-7 text-stone-600">
          Your bookings will appear here.
        </p>
      </main>
    </div>
  );
}
