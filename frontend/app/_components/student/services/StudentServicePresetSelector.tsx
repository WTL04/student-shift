"use client";

import type { StudentServicePreset } from "@/app/_lib/studentServices/types";
import StudentServicePresetIcon from "./StudentServicePresetIcon";

interface StudentServicePresetSelectorProps {
  presets: readonly StudentServicePreset[];
  selectedPresetSlug: string;
  onChange: (selectedPresetSlug: string) => void;
  error?: string;
}

export default function StudentServicePresetSelector({
  presets,
  selectedPresetSlug,
  onChange,
  error,
}: StudentServicePresetSelectorProps) {
  return (
    <fieldset>
      <legend className="mb-1.5 block text-sm font-medium text-stone-900">
        Service
      </legend>
      <p id="student-service-preset-helper" className="mb-2 text-sm leading-6 text-stone-500">
        Choose the service you want families to book.
      </p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {presets.map((preset) => {
          const isSelected = selectedPresetSlug === preset.slug;
          return (
            <label key={preset.slug} className="relative cursor-pointer">
              <input
                type="radio"
                name="student-service-preset"
                value={preset.slug}
                className="peer sr-only"
                checked={isSelected}
                onChange={() => onChange(preset.slug)}
                aria-describedby="student-service-preset-helper"
              />
              <span
                className={`flex min-h-[52px] items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-blue-dark ${
                  isSelected
                    ? "border-brand-blue-dark bg-brand-blue-soft text-brand-blue-dark"
                    : "border-stone-300 bg-white text-stone-700 hover:border-stone-400"
                }`}
              >
                <StudentServicePresetIcon iconKey={preset.iconKey} />
                {preset.label}
              </span>
            </label>
          );
        })}
      </div>
      {error ? (
        <p role="alert" className="mt-1.5 text-sm leading-6 text-red-700">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
