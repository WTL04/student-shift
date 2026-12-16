import type { StudentProfileInput, VehicleType } from "@/app/_lib/auth/types";
import { STUDENT_VEHICLE_TYPES } from "@/app/_lib/auth/types";

export interface ProfileDatabaseRow {
  first_name: string;
  last_name: string;
  date_of_birth: string;
  phone: string;
}

export interface StudentProfileDatabaseRow {
  major: string | null;
  grad_year: number | null;
  bio: string | null;
  vehicles: VehicleType[] | null;
  tools: string | null;
}

export function createEmptyStudentProfileInput(): StudentProfileInput {
  return {
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    phoneNumber: "",
    major: "",
    graduationYear: "",
    bio: "",
    vehicles: [],
    tools: "",
  };
}

function readVehicleTypes(storedVehicleTypes: unknown): VehicleType[] {
  if (!Array.isArray(storedVehicleTypes)) return [];
  return storedVehicleTypes.filter(
    (storedVehicleType): storedVehicleType is VehicleType =>
      typeof storedVehicleType === "string" &&
      (STUDENT_VEHICLE_TYPES as readonly string[]).includes(storedVehicleType),
  );
}

export function readStudentProfileInputFromDatabaseRows(
  profileRow: ProfileDatabaseRow | null,
  studentProfileRow: StudentProfileDatabaseRow | null,
): StudentProfileInput {
  return {
    firstName: profileRow?.first_name ?? "",
    lastName: profileRow?.last_name ?? "",
    dateOfBirth: profileRow?.date_of_birth ?? "",
    phoneNumber: profileRow?.phone ?? "",
    major: studentProfileRow?.major ?? "",
    graduationYear:
      studentProfileRow?.grad_year != null ? String(studentProfileRow.grad_year) : "",
    bio: studentProfileRow?.bio ?? "",
    vehicles: readVehicleTypes(studentProfileRow?.vehicles),
    tools: studentProfileRow?.tools ?? "",
  };
}

export function formatTaskerSinceDate(authCreatedAt: string): string | null {
  const createdAtDate = new Date(authCreatedAt);
  if (Number.isNaN(createdAtDate.getTime())) return null;
  return createdAtDate.toISOString().slice(0, 10);
}
