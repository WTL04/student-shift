"use client";

import Link from "next/link";
import type { StudentServicePresetAccent } from "@/app/_lib/studentServices/types";
import { useStudentServices } from "./StudentServicesProvider";

const PRESET_ACCENT_CLASS_NAMES: Record<StudentServicePresetAccent, string> = {
  yellow: "bg-brand-yellow",
  blue: "bg-brand-blue",
  violet: "bg-violet-500",
};

const UNKNOWN_PRESET_ACCENT_CLASS_NAME = "bg-stone-300";

export default function StudentServicesDashboard() {
  const { services, presets, isLoading, loadError } = useStudentServices();

  return (
    <div className="flex flex-1 flex-col bg-stone-50">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-8 sm:py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
              Student services
            </h1>
            <p className="mt-1 text-base leading-7 text-stone-600">
              Services families can book with you.
            </p>
          </div>
          <Link
            href="/student/services/new"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-brand-blue px-4 text-base font-semibold text-white transition-colors hover:bg-brand-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            Create service
          </Link>
        </div>

        {isLoading ? (
          <p className="mt-8 text-sm leading-6 text-stone-500">Loading services...</p>
        ) : loadError ? (
          <div
            role="alert"
            className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm leading-6 text-red-800"
          >
            {loadError}
          </div>
        ) : services.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center">
            <p className="text-base font-semibold text-stone-900">No services yet</p>
            <p className="mt-1 text-sm leading-6 text-stone-600">
              Create your first service so families can book you.
            </p>
            <Link
              href="/student/services/new"
              className="mt-5 inline-flex h-11 items-center justify-center rounded-xl bg-brand-blue px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              Create a service
            </Link>
          </div>
        ) : (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((studentService) => {
              const preset = presets.find(
                (candidatePreset) => candidatePreset.slug === studentService.presetSlug,
              );
              const presetLabel = preset?.label ?? "Service";
              const presetDescription =
                preset?.description ?? "This service is not in the current catalog.";
              const accentClassName = preset
                ? PRESET_ACCENT_CLASS_NAMES[preset.accent]
                : UNKNOWN_PRESET_ACCENT_CLASS_NAME;
              return (
                <li
                  key={studentService.id}
                  className="flex min-h-44 flex-col rounded-2xl border border-stone-200 bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h2 className="text-lg font-semibold tracking-tight text-stone-900">
                          {presetLabel}
                        </h2>
                        <Link
                          href={`/student/services/${studentService.id}/edit`}
                          aria-label={`Edit ${presetLabel} service`}
                          title="Edit service"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={1.8}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-4 w-4"
                          >
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                          </svg>
                        </Link>
                      </div>
                      <p className="mt-1 text-sm leading-6 text-stone-500">
                        {presetDescription}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`mt-1 h-3.5 w-3.5 shrink-0 rounded-full ${accentClassName}`}
                    />
                  </div>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-6">
                    <p className="text-lg font-semibold tracking-tight text-stone-900">
                      {studentService.isPriceFlexible
                        ? `$${studentService.minimumHourlyRate}-${studentService.maximumHourlyRate}`
                        : `$${studentService.hourlyRate}`}
                      <span className="text-sm font-normal text-stone-500">/hr</span>
                    </p>
                    {studentService.isPriceFlexible ? (
                      <span className="rounded-full bg-brand-blue-soft px-3 py-1 text-xs font-semibold text-brand-blue-dark">
                        Flexible pricing
                      </span>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
