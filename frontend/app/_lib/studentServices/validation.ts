import type { FieldErrors } from "@/app/_lib/auth/types";
import type { StudentServiceInput } from "./types";

export const STUDENT_SERVICE_HOURLY_RATE_MIN = 1;
export const STUDENT_SERVICE_HOURLY_RATE_MAX = 150;
export const STUDENT_SERVICE_HOURLY_RATE_STEP = 1;
export const STUDENT_SERVICE_DEFAULT_HOURLY_RATE = 25;
export const STUDENT_SERVICE_DEFAULT_MAXIMUM_HOURLY_RATE = 50;

export function clampHourlyRateForSlider(hourlyRate: number): number {
  if (!Number.isFinite(hourlyRate)) {
    return STUDENT_SERVICE_DEFAULT_HOURLY_RATE;
  }
  return Math.min(
    STUDENT_SERVICE_HOURLY_RATE_MAX,
    Math.max(STUDENT_SERVICE_HOURLY_RATE_MIN, hourlyRate),
  );
}

export function readFlexibleHourlyRateRange(hourlyRateInput: string): {
  minimumHourlyRate: number;
  maximumHourlyRate: number;
} {
  const parsedHourlyRate = Number(hourlyRateInput);
  if (!hourlyRateInput.trim() || !Number.isFinite(parsedHourlyRate) || parsedHourlyRate <= 0) {
    return {
      minimumHourlyRate: STUDENT_SERVICE_DEFAULT_HOURLY_RATE,
      maximumHourlyRate: STUDENT_SERVICE_DEFAULT_MAXIMUM_HOURLY_RATE,
    };
  }
  const minimumHourlyRate = clampHourlyRateForSlider(parsedHourlyRate);
  return {
    minimumHourlyRate,
    maximumHourlyRate: Math.max(
      minimumHourlyRate,
      STUDENT_SERVICE_DEFAULT_MAXIMUM_HOURLY_RATE,
    ),
  };
}

export function validateStudentServiceInput(
  studentServiceInput: StudentServiceInput,
): FieldErrors<StudentServiceInput> {
  const fieldErrors: FieldErrors<StudentServiceInput> = {};

  if (!studentServiceInput.presetSlug) {
    fieldErrors.presetSlug = "Choose a service.";
  }

  if (!studentServiceInput.isPriceFlexible) {
    const hourlyRate = Number(studentServiceInput.hourlyRate);
    if (!studentServiceInput.hourlyRate.trim()) {
      fieldErrors.hourlyRate = "Enter your hourly rate.";
    } else if (!Number.isFinite(hourlyRate) || hourlyRate <= 0) {
      fieldErrors.hourlyRate = "Enter a rate greater than $0.";
    }
  } else if (
    studentServiceInput.minimumHourlyRate > studentServiceInput.maximumHourlyRate
  ) {
    fieldErrors.maximumHourlyRate = "Maximum rate must be at least the minimum rate.";
  }

  return fieldErrors;
}
