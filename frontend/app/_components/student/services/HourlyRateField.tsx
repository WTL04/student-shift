"use client";

import TextField from "@/app/_components/auth/TextField";
import {
  STUDENT_SERVICE_HOURLY_RATE_MAX,
  STUDENT_SERVICE_HOURLY_RATE_MIN,
} from "@/app/_lib/studentServices/validation";
import HourlyRateRangeSlider from "./HourlyRateRangeSlider";

interface HourlyRateFieldProps {
  hourlyRate: string;
  isPriceFlexible: boolean;
  minimumHourlyRate: number;
  maximumHourlyRate: number;
  error?: string;
  onHourlyRateChange: (hourlyRate: string) => void;
  onFlexibleHourlyRateRangeChange: (
    minimumHourlyRate: number,
    maximumHourlyRate: number,
  ) => void;
}

export default function HourlyRateField({
  hourlyRate,
  isPriceFlexible,
  minimumHourlyRate,
  maximumHourlyRate,
  error,
  onHourlyRateChange,
  onFlexibleHourlyRateRangeChange,
}: HourlyRateFieldProps) {
  if (!isPriceFlexible) {
    return (
      <TextField
        id="student-service-hourly-rate"
        label="Hourly rate"
        type="number"
        inputMode="decimal"
        min={STUDENT_SERVICE_HOURLY_RATE_MIN}
        step="1"
        placeholder="25"
        helperText="USD per hour."
        value={hourlyRate}
        onChange={(event) => onHourlyRateChange(event.target.value)}
        error={error}
      />
    );
  }

  return (
    <fieldset>
      <legend className="mb-1.5 block text-sm font-medium text-stone-900">
        Hourly rate range
      </legend>
      <div className="rounded-xl border border-stone-300 bg-white p-4">
        <p className="text-center text-2xl font-semibold tracking-tight text-stone-900">
          ${minimumHourlyRate}
          <span className="mx-1 font-normal text-stone-400">–</span>
          ${maximumHourlyRate}
          <span className="text-sm font-normal text-stone-500">/hr</span>
        </p>
        <div className="mt-4">
          <HourlyRateRangeSlider
            minimumHourlyRate={minimumHourlyRate}
            maximumHourlyRate={maximumHourlyRate}
            onChange={onFlexibleHourlyRateRangeChange}
          />
        </div>
        <div className="mt-1 flex justify-between text-xs text-stone-500">
          <span>${STUDENT_SERVICE_HOURLY_RATE_MIN}</span>
          <span>${STUDENT_SERVICE_HOURLY_RATE_MAX}</span>
        </div>
      </div>
      <p className="mt-1.5 text-sm leading-6 text-stone-500">
        Drag the two ends to set the lowest and highest rate you are comfortable with.
      </p>
      {error ? (
        <p role="alert" className="mt-1.5 text-sm leading-6 text-red-700">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
