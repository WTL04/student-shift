"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import FormErrorBanner from "@/app/_components/auth/FormErrorBanner";
import SubmitButton from "@/app/_components/auth/SubmitButton";
import type { FieldErrors } from "@/app/_lib/auth/types";
import type {
  NewStudentService,
  StudentService,
  StudentServiceInput,
} from "@/app/_lib/studentServices/types";
import {
  readFlexibleHourlyRateRange,
  STUDENT_SERVICE_DEFAULT_HOURLY_RATE,
  STUDENT_SERVICE_DEFAULT_MAXIMUM_HOURLY_RATE,
  validateStudentServiceInput,
} from "@/app/_lib/studentServices/validation";
import HourlyRateField from "./HourlyRateField";
import StudentServicePresetSelector from "./StudentServicePresetSelector";
import { useStudentServices } from "./StudentServicesProvider";

interface StudentServiceFormProps {
  studentService?: StudentService;
}

function buildInitialStudentServiceInput(
  studentService?: StudentService,
): StudentServiceInput {
  if (!studentService) {
    return {
      presetSlug: "",
      hourlyRate: "",
      isPriceFlexible: false,
      minimumHourlyRate: STUDENT_SERVICE_DEFAULT_HOURLY_RATE,
      maximumHourlyRate: STUDENT_SERVICE_DEFAULT_MAXIMUM_HOURLY_RATE,
    };
  }

  if (studentService.isPriceFlexible) {
    return {
      presetSlug: studentService.presetSlug,
      hourlyRate: "",
      isPriceFlexible: true,
      minimumHourlyRate: studentService.minimumHourlyRate,
      maximumHourlyRate: studentService.maximumHourlyRate,
    };
  }

  return {
    presetSlug: studentService.presetSlug,
    hourlyRate: String(studentService.hourlyRate),
    isPriceFlexible: false,
    minimumHourlyRate: STUDENT_SERVICE_DEFAULT_HOURLY_RATE,
    maximumHourlyRate: STUDENT_SERVICE_DEFAULT_MAXIMUM_HOURLY_RATE,
  };
}

export default function StudentServiceForm({ studentService }: StudentServiceFormProps) {
  const router = useRouter();
  const { createService, updateService, presets } = useStudentServices();
  const isEditing = Boolean(studentService);
  const [studentServiceInput, setStudentServiceInput] = useState<StudentServiceInput>(
    () => buildInitialStudentServiceInput(studentService),
  );
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<StudentServiceInput>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  function handlePresetChange(selectedPresetSlug: string) {
    setStudentServiceInput((currentInput) => ({
      ...currentInput,
      presetSlug: selectedPresetSlug,
    }));
    setFieldErrors((currentErrors) => ({ ...currentErrors, presetSlug: undefined }));
  }

  function handleHourlyRateChange(hourlyRate: string) {
    setStudentServiceInput((currentInput) => ({
      ...currentInput,
      hourlyRate,
    }));
    setFieldErrors((currentErrors) => ({ ...currentErrors, hourlyRate: undefined }));
  }

  function handleFlexibleHourlyRateRangeChange(
    minimumHourlyRate: number,
    maximumHourlyRate: number,
  ) {
    setStudentServiceInput((currentInput) => ({
      ...currentInput,
      minimumHourlyRate,
      maximumHourlyRate,
    }));
    setFieldErrors((currentErrors) => ({
      ...currentErrors,
      minimumHourlyRate: undefined,
      maximumHourlyRate: undefined,
    }));
  }

  function handlePriceFlexibleChange(nextIsPriceFlexible: boolean) {
    setStudentServiceInput((currentInput) => {
      if (!nextIsPriceFlexible) {
        return { ...currentInput, isPriceFlexible: false };
      }
      return {
        ...currentInput,
        isPriceFlexible: true,
        ...readFlexibleHourlyRateRange(currentInput.hourlyRate),
      };
    });
    setFieldErrors((currentErrors) => ({
      ...currentErrors,
      hourlyRate: undefined,
      minimumHourlyRate: undefined,
      maximumHourlyRate: undefined,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextFieldErrors = validateStudentServiceInput(studentServiceInput);
    setFieldErrors(nextFieldErrors);
    if (Object.keys(nextFieldErrors).length > 0) return;

    const savedStudentServiceFields: NewStudentService = studentServiceInput.isPriceFlexible
      ? {
          presetSlug: studentServiceInput.presetSlug,
          isPriceFlexible: true,
          minimumHourlyRate: studentServiceInput.minimumHourlyRate,
          maximumHourlyRate: studentServiceInput.maximumHourlyRate,
        }
      : {
          presetSlug: studentServiceInput.presetSlug,
          isPriceFlexible: false,
          hourlyRate: Number(studentServiceInput.hourlyRate),
        };

    setIsSaving(true);
    setSaveError(null);
    try {
      if (studentService) {
        await updateService({ id: studentService.id, ...savedStudentServiceFields });
      } else {
        await createService(savedStudentServiceFields);
      }
      router.push("/student/services");
    } catch {
      setSaveError("Could not save the service. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col bg-stone-50">
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-8 sm:py-12">
        <div className="flex items-center gap-3">
          <Link
            href="/student/services"
            aria-label="Back to services"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-stone-700 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark"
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
          <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
            {isEditing ? "Edit the service" : "Create a service"}
          </h1>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-6">
          <StudentServicePresetSelector
            presets={presets}
            selectedPresetSlug={studentServiceInput.presetSlug}
            onChange={handlePresetChange}
            error={fieldErrors.presetSlug}
          />

          <HourlyRateField
            hourlyRate={studentServiceInput.hourlyRate}
            isPriceFlexible={studentServiceInput.isPriceFlexible}
            minimumHourlyRate={studentServiceInput.minimumHourlyRate}
            maximumHourlyRate={studentServiceInput.maximumHourlyRate}
            onHourlyRateChange={handleHourlyRateChange}
            onFlexibleHourlyRateRangeChange={handleFlexibleHourlyRateRangeChange}
            error={fieldErrors.hourlyRate ?? fieldErrors.maximumHourlyRate}
          />

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-stone-300 bg-white p-4">
            <input
              type="checkbox"
              checked={studentServiceInput.isPriceFlexible}
              onChange={(event) => handlePriceFlexibleChange(event.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-brand-blue-dark"
            />
            <span>
              <span className="block text-sm font-medium text-stone-900">
                Price is flexible
              </span>
              <span className="mt-0.5 block text-sm leading-6 text-stone-500">
                Switch to a slider and choose a rate within a flexible range.
              </span>
            </span>
          </label>

          {saveError ? <FormErrorBanner message={saveError} /> : null}

          <SubmitButton loading={isSaving}>
            {isEditing ? "Save changes" : "Create service"}
          </SubmitButton>
        </form>
      </main>
    </div>
  );
}
