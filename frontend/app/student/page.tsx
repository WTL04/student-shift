import type { Metadata } from "next";
import Link from "next/link";
import CompleteStudentProfileForm from "../_components/auth/CompleteStudentProfileForm";
import { requireStudentSession } from "../_lib/auth/studentSession";
import {
  latestAllowedDateOfBirth,
  validateStudentProfile,
} from "../_lib/auth/validation";
import {
  loadStudentProfileRows,
  readStudentProfileInputFromDatabaseRows,
} from "../_lib/profile/studentProfile";

export const instant = false;

export const metadata: Metadata = {
  title: "Student dashboard | StudentShift",
  description: "Browse available gigs near campus.",
};

export default async function StudentDashboardRoute() {
  const { supabaseServerClient, user, userMetadata } = await requireStudentSession();

  const fullName =
    typeof userMetadata.full_name === "string" ? userMetadata.full_name : "";
  const schoolEmail = user.email ?? "";

  const { profileRow, studentProfileRow } = await loadStudentProfileRows(
    supabaseServerClient,
    user.id,
  );
  const studentProfileInput = readStudentProfileInputFromDatabaseRows(
    profileRow,
    studentProfileRow,
  );
  const studentProfileErrors = validateStudentProfile(studentProfileInput);
  const studentProfileIsComplete = Object.keys(studentProfileErrors).length === 0;
  const maximumDateOfBirth = latestAllowedDateOfBirth();
  if (!studentProfileIsComplete) {
    return (
      <div className="flex flex-1 flex-col bg-stone-50">
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-8 sm:py-12">
          <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
            Finish your profile
          </h1>
          <div className="mt-6">
            <CompleteStudentProfileForm
              fullName={fullName}
              schoolEmail={schoolEmail}
              initialProfile={studentProfileInput}
              maximumDateOfBirth={maximumDateOfBirth}
            />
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
        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/student/services"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-brand-blue px-4 text-base font-semibold text-white transition-colors hover:bg-brand-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            Manage services
          </Link>
          <Link
            href="/student/profile"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-stone-300 bg-white px-4 text-base font-semibold text-stone-900 transition-colors hover:border-stone-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark"
          >
            View profile
          </Link>
        </div>
      </main>
    </div>
  );
}
