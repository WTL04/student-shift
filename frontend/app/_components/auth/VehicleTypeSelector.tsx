"use client";

import type { VehicleType } from "@/app/_lib/auth/types";
import { STUDENT_VEHICLE_TYPE_OPTIONS } from "@/app/_lib/auth/types";
import VehicleIcon from "../student/VehicleIcon";

interface VehicleTypeSelectorProps {
  selectedVehicleTypes: VehicleType[];
  onChange: (selectedVehicleTypes: VehicleType[]) => void;
  error?: string;
  disabled?: boolean;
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
