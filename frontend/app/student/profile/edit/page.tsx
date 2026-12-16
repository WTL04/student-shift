import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import CompleteStudentProfileForm from "../../../_components/auth/CompleteStudentProfileForm";
import { requireStudentSession } from "../../../_lib/auth/studentSession";
import { latestAllowedDateOfBirth } from "../../../_lib/auth/validation";
import {
  loadStudentProfileRows,
  readStudentProfileInputFromDatabaseRows,
} from "../../../_lib/profile/studentProfile";

export const instant = false;

export const metadata: Metadata = {
  title: "Edit your profile | StudentShift",
  description: "Update the profile parents see when you take a gig.",
};

export default async function EditStudentProfileRoute() {
  const { supabaseServerClient, user } = await requireStudentSession();
  const { profileRow, studentProfileRow } = await loadStudentProfileRows(
    supabaseServerClient,
    user.id,
  );
  if (!profileRow) redirect("/student");

  const studentProfileInput = readStudentProfileInputFromDatabaseRows(
    profileRow,
    studentProfileRow,
  );
  const fullName = `${profileRow.first_name} ${profileRow.last_name}`.trim();

  return (
    <div className="flex flex-1 flex-col bg-stone-50">
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-8 sm:py-12">
        <Link
          href="/student/profile"
          className="text-sm font-semibold text-brand-blue-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark"
        >
          Back to profile
        </Link>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-stone-900">
          Edit your profile
        </h1>
        <div className="mt-6">
          <CompleteStudentProfileForm
            fullName={fullName}
            schoolEmail={user.email ?? ""}
            initialProfile={studentProfileInput}
            maximumDateOfBirth={latestAllowedDateOfBirth()}
            saveSuccessRedirectPath="/student/profile"
          />
        </div>
      </main>
    </div>
  );
}
