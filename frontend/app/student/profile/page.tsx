import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import VehicleIcon from "../../_components/student/VehicleIcon";
import { requireStudentSession } from "../../_lib/auth/studentSession";
import { STUDENT_VEHICLE_TYPE_OPTIONS } from "../../_lib/auth/types";
import { validateStudentProfile } from "../../_lib/auth/validation";
import {
  loadStudentProfileRows,
  readStudentProfileInputFromDatabaseRows,
} from "../../_lib/profile/studentProfile";

export const instant = false;

export const metadata: Metadata = {
  title: "Your profile | StudentShift",
  description: "See how parents will see your StudentShift profile.",
};

function ToolsIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
    >
      <path d="M14.5 6.5a4 4 0 0 0-5.4 5.4L4 17l3 3 5.1-5.1a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
    >
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}

export default async function StudentProfileRoute() {
  const { supabaseServerClient, user, userMetadata } = await requireStudentSession();
  const { profileRow, studentProfileRow } = await loadStudentProfileRows(
    supabaseServerClient,
    user.id,
  );
  if (!profileRow) redirect("/student");

  const studentProfileInput = readStudentProfileInputFromDatabaseRows(
    profileRow,
    studentProfileRow,
  );
  if (Object.keys(validateStudentProfile(studentProfileInput)).length > 0) {
    redirect("/student");
  }

  const fullName = `${profileRow.first_name} ${profileRow.last_name}`.trim();
  const initials =
    `${profileRow.first_name.charAt(0)}${profileRow.last_name.charAt(0)}`.toUpperCase();
  const avatarUrl =
    typeof userMetadata.avatar_url === "string" ? userMetadata.avatar_url : "";
  const major = studentProfileRow?.major?.trim() ?? "";
  const graduationYear = studentProfileRow?.grad_year ?? null;
  const bio = studentProfileRow?.bio?.trim() ?? "";
  const selectedVehicleOptions = STUDENT_VEHICLE_TYPE_OPTIONS.filter(
    (vehicleTypeOption) => studentProfileRow?.vehicles?.includes(vehicleTypeOption.value),
  );
  const tools = studentProfileRow?.tools?.trim() ?? "";
  const taskerSinceYear =
    studentProfileRow?.tasker_since && /^\d{4}/.test(studentProfileRow.tasker_since)
      ? studentProfileRow.tasker_since.slice(0, 4)
      : null;

  return (
    <div className="flex flex-1 flex-col bg-stone-50">
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-8 sm:py-12">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/student"
            aria-label="Back to dashboard"
            className="flex h-10 w-10 items-center justify-center rounded-full text-stone-700 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <path d="m14.5 5-7 7 7 7" />
            </svg>
          </Link>
          <h1 className="text-base font-semibold text-stone-900">Tasker profile</h1>
          <span aria-hidden="true" className="h-10 w-10" />
        </div>

        <section className="mt-6 rounded-2xl border border-stone-200 bg-white p-5">
          <div className="flex items-start gap-4">
            {avatarUrl ? (
              <Image
                src={avatarUrl}
                alt=""
                width={80}
                height={80}
                unoptimized
                className="h-20 w-20 shrink-0 rounded-full object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-brand-blue-soft text-xl font-semibold text-brand-blue-dark"
              >
                {initials}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="break-words text-xl font-semibold tracking-tight text-stone-900">
                {fullName}
              </p>
              {major || graduationYear ? (
                <p className="mt-1 break-words text-sm leading-6 text-stone-600">
                  {[
                    major,
                    graduationYear ? `Class of ${graduationYear}` : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              ) : null}
            </div>
            <Link
              href="/student/profile/edit"
              aria-label="Edit profile"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17z" />
                <path d="m14.5 5.5 4 4" />
              </svg>
            </Link>
          </div>

          {bio ? (
            <p className="mt-4 whitespace-pre-line break-words text-sm leading-6 text-stone-700">
              {bio}
            </p>
          ) : null}

          {selectedVehicleOptions.length > 0 || tools || taskerSinceYear ? (
            <dl className="mt-5 space-y-4 border-t border-stone-100 pt-4">
              {selectedVehicleOptions.length > 0 ? (
                <div className="flex items-start gap-3">
                  <dt className="flex w-32 shrink-0 items-center gap-2 text-sm font-medium leading-6 text-stone-500">
                    <VehicleIcon
                      vehicleType={selectedVehicleOptions[0].value}
                      className="h-5 w-5 shrink-0"
                    />
                    Vehicles
                  </dt>
                  <dd className="flex min-w-0 flex-1 flex-wrap gap-x-3 gap-y-1 text-sm leading-6 text-stone-900">
                    {selectedVehicleOptions.map((vehicleTypeOption) => (
                      <span key={vehicleTypeOption.value}>{vehicleTypeOption.label}</span>
                    ))}
                  </dd>
                </div>
              ) : null}

              {tools ? (
                <div className="flex items-start gap-3">
                  <dt className="flex w-32 shrink-0 items-center gap-2 text-sm font-medium leading-6 text-stone-500">
                    <ToolsIcon />
                    Tools
                  </dt>
                  <dd className="min-w-0 flex-1 break-words text-sm leading-6 text-stone-900">
                    {tools}
                  </dd>
                </div>
              ) : null}

              {taskerSinceYear ? (
                <div className="flex items-start gap-3">
                  <dt className="flex w-32 shrink-0 items-center gap-2 text-sm font-medium leading-6 text-stone-500">
                    <CalendarIcon />
                    Tasker since
                  </dt>
                  <dd className="min-w-0 flex-1 text-sm leading-6 text-stone-900">
                    {taskerSinceYear}
                  </dd>
                </div>
              ) : null}
            </dl>
          ) : null}
        </section>
      </main>
    </div>
  );
}
