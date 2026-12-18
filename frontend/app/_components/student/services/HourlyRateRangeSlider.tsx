"use client";

import { useState } from "react";
import {
  STUDENT_SERVICE_HOURLY_RATE_MAX,
  STUDENT_SERVICE_HOURLY_RATE_MIN,
  STUDENT_SERVICE_HOURLY_RATE_STEP,
} from "@/app/_lib/studentServices/validation";

interface HourlyRateRangeSliderProps {
  minimumHourlyRate: number;
  maximumHourlyRate: number;
  onChange: (minimumHourlyRate: number, maximumHourlyRate: number) => void;
}

const HOURLY_RATE_SPAN =
  STUDENT_SERVICE_HOURLY_RATE_MAX - STUDENT_SERVICE_HOURLY_RATE_MIN;

function toPercentOffset(hourlyRate: number): number {
  return ((hourlyRate - STUDENT_SERVICE_HOURLY_RATE_MIN) / HOURLY_RATE_SPAN) * 100;
}

const RANGE_INPUT_CLASS_NAME =
  "pointer-events-none absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent " +
  "[&::-webkit-slider-runnable-track]:bg-transparent " +
  "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 " +
  "[&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full " +
  "[&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-brand-blue-dark [&::-webkit-slider-thumb]:bg-white " +
  "[&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:active:cursor-grabbing " +
  "[&::-moz-range-track]:bg-transparent " +
  "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 " +
  "[&::-moz-range-thumb]:cursor-grab [&::-moz-range-thumb]:rounded-full " +
  "[&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-brand-blue-dark [&::-moz-range-thumb]:bg-white " +
  "[&::-moz-range-thumb]:shadow-sm [&::-moz-range-thumb]:active:cursor-grabbing";

export default function HourlyRateRangeSlider({
  minimumHourlyRate,
  maximumHourlyRate,
  onChange,
}: HourlyRateRangeSliderProps) {
  const [activeThumb, setActiveThumb] = useState<"minimum" | "maximum" | null>(null);
  const minimumPercent = toPercentOffset(minimumHourlyRate);
  const maximumPercent = toPercentOffset(maximumHourlyRate);

  return (
    <div className="relative h-6 [--range-thumb-size:1.25rem]">
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-[calc(var(--range-thumb-size)/2)] left-[calc(var(--range-thumb-size)/2)] h-1.5 -translate-y-1/2 rounded-full bg-stone-200"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-brand-blue-dark"
        style={{
          left: `calc(var(--range-thumb-size) / 2 + (100% - var(--range-thumb-size)) * ${minimumPercent / 100})`,
          width: `calc((100% - var(--range-thumb-size)) * ${(maximumPercent - minimumPercent) / 100})`,
        }}
      />
      <input
        id="student-service-minimum-hourly-rate"
        type="range"
        min={STUDENT_SERVICE_HOURLY_RATE_MIN}
        max={STUDENT_SERVICE_HOURLY_RATE_MAX}
        step={STUDENT_SERVICE_HOURLY_RATE_STEP}
        value={minimumHourlyRate}
        aria-label="Minimum hourly rate"
        onChange={(event) => {
          const nextMinimumHourlyRate = Math.min(
            Number(event.target.value),
            maximumHourlyRate,
          );
          onChange(nextMinimumHourlyRate, maximumHourlyRate);
        }}
        onPointerDown={() => setActiveThumb("minimum")}
        onFocus={() => setActiveThumb("minimum")}
        className={`${RANGE_INPUT_CLASS_NAME} ${
          activeThumb === "minimum" ? "z-30" : "z-20"
        }`}
      />
      <input
        id="student-service-maximum-hourly-rate"
        type="range"
        min={STUDENT_SERVICE_HOURLY_RATE_MIN}
        max={STUDENT_SERVICE_HOURLY_RATE_MAX}
        step={STUDENT_SERVICE_HOURLY_RATE_STEP}
        value={maximumHourlyRate}
        aria-label="Maximum hourly rate"
        onChange={(event) => {
          const nextMaximumHourlyRate = Math.max(
            Number(event.target.value),
            minimumHourlyRate,
          );
          onChange(minimumHourlyRate, nextMaximumHourlyRate);
        }}
        onPointerDown={() => setActiveThumb("maximum")}
        onFocus={() => setActiveThumb("maximum")}
        className={`${RANGE_INPUT_CLASS_NAME} ${
          activeThumb === "maximum" ? "z-30" : "z-20"
        }`}
      />
    </div>
  );
}
