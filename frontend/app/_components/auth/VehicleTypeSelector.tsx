"use client";

import type { VehicleType } from "@/app/_lib/auth/types";
import { STUDENT_VEHICLE_TYPE_OPTIONS } from "@/app/_lib/auth/types";

interface VehicleTypeSelectorProps {
  selectedVehicleTypes: VehicleType[];
  onChange: (selectedVehicleTypes: VehicleType[]) => void;
  error?: string;
  disabled?: boolean;
}

function VehicleIcon({ vehicleType }: { vehicleType: VehicleType }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 shrink-0"
    >
      {vehicleType === "sedan" ? (
        <>
          <path d="M4 16.5v-3l1.6-4A2 2 0 0 1 7.5 8h6l3.2 5.5H20v3" />
          <path d="M9.5 16.5h5" />
          <circle cx="7.5" cy="17" r="1.8" />
          <circle cx="16.5" cy="17" r="1.8" />
        </>
      ) : null}
      {vehicleType === "pickup_truck" ? (
        <>
          <path d="M2.5 16.5v-4h5.5l1.5-2.5h5v6.5" />
          <path d="M14.5 12.5h6.5v4" />
          <path d="M8 12.5H10" />
          <circle cx="7" cy="17" r="1.8" />
          <circle cx="16.5" cy="17" r="1.8" />
        </>
      ) : null}
      {vehicleType === "suv" ? (
        <>
          <path d="M3.5 16.5V10a1.5 1.5 0 0 1 1.5-1.5h9l3 3h3.5v5" />
          <path d="M5 8.5V6.5h7" />
          <path d="M9.5 16.5h5" />
          <circle cx="7" cy="17" r="1.8" />
          <circle cx="17" cy="17" r="1.8" />
        </>
      ) : null}
      {vehicleType === "van" ? (
        <>
          <path d="M3 16.5V7.5A1.5 1.5 0 0 1 4.5 6h10l5 5.5v5" />
          <path d="M14 6v5.5h6.5" />
          <path d="M9 16.5h6" />
          <circle cx="7" cy="17" r="1.8" />
          <circle cx="16.5" cy="17" r="1.8" />
        </>
      ) : null}
      {vehicleType === "truck" ? (
        <>
          <path d="M2.5 16.5V8h9.5v8.5" />
          <path d="M12 11h4l3.5 3.5v2" />
          <path d="M8 16.5h6.5" />
          <circle cx="7" cy="17" r="1.8" />
          <circle cx="16.5" cy="17" r="1.8" />
        </>
      ) : null}
    </svg>
  );
}

export default function VehicleTypeSelector({
  selectedVehicleTypes,
  onChange,
  error,
  disabled,
}: VehicleTypeSelectorProps) {
  function toggleVehicleType(vehicleType: VehicleType) {
    const isSelected = selectedVehicleTypes.includes(vehicleType);
    onChange(
      isSelected
        ? selectedVehicleTypes.filter((selectedVehicleType) => selectedVehicleType !== vehicleType)
        : [...selectedVehicleTypes, vehicleType],
    );
  }

  return (
    <fieldset>
      <legend className="mb-1.5 block text-sm font-medium text-stone-900">Vehicles</legend>
      <p id="profile-vehicles-helper" className="mb-2 text-sm leading-6 text-stone-500">
        Select every vehicle you can use for gigs. Skip this if you do not drive.
      </p>
      <div className="grid grid-cols-2 gap-2">
        {STUDENT_VEHICLE_TYPE_OPTIONS.map((vehicleTypeOption) => {
          const isSelected = selectedVehicleTypes.includes(vehicleTypeOption.value);
          return (
            <label key={vehicleTypeOption.value} className="relative cursor-pointer">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={isSelected}
                onChange={() => toggleVehicleType(vehicleTypeOption.value)}
                disabled={disabled}
                aria-describedby="profile-vehicles-helper"
              />
              <span
                className={`flex min-h-[52px] items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-blue-dark ${
                  isSelected
                    ? "border-brand-blue-dark bg-brand-blue-soft text-brand-blue-dark"
                    : "border-stone-300 bg-white text-stone-700 hover:border-stone-400"
                } ${disabled ? "opacity-60" : ""}`}
              >
                <VehicleIcon vehicleType={vehicleTypeOption.value} />
                {vehicleTypeOption.label}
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
