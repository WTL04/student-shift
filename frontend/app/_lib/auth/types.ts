export type Role = "student" | "parent";

export type VehicleType = "sedan" | "pickup_truck" | "suv" | "van" | "truck";

export interface VehicleTypeOption {
  value: VehicleType;
  label: string;
}

export const STUDENT_VEHICLE_TYPE_OPTIONS: readonly VehicleTypeOption[] = [
  { value: "sedan", label: "Sedan" },
  { value: "pickup_truck", label: "Pickup truck" },
  { value: "suv", label: "SUV" },
  { value: "van", label: "Van" },
  { value: "truck", label: "Truck" },
];

export const STUDENT_VEHICLE_TYPES: readonly VehicleType[] =
  STUDENT_VEHICLE_TYPE_OPTIONS.map((vehicleTypeOption) => vehicleTypeOption.value);

export interface StudentProfileInput {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  phoneNumber: string;
  major: string;
  graduationYear: string;
  bio: string;
  vehicles: VehicleType[];
  tools: string;
}

export interface ParentProfileInput {
  zipCode: string;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;
