import type {
  FieldErrors,
  ParentProfileInput,
  StudentProfileInput,
  VehicleType,
} from "./types";
import { STUDENT_VEHICLE_TYPES } from "./types";

export const STUDENT_NAME_MAX_LENGTH = 100;
export const STUDENT_MAJOR_MAX_LENGTH = 100;
export const STUDENT_BIO_MAX_LENGTH = 600;
export const STUDENT_TOOLS_MAX_LENGTH = 300;
export const STUDENT_GRADUATION_YEAR_MAX_YEARS_IN_PAST = 6;
export const STUDENT_GRADUATION_YEAR_MAX_YEARS_IN_FUTURE = 10;

export function latestAllowedDateOfBirth(today: Date = new Date()): string {
  const latestAllowedDate = new Date(
    today.getFullYear() - 18,
    today.getMonth(),
    today.getDate(),
  );
  const year = latestAllowedDate.getFullYear();
  const month = String(latestAllowedDate.getMonth() + 1).padStart(2, "0");
  const day = String(latestAllowedDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function validateDateOfBirth(dob: string): string | undefined {
  if (!dob) return "Please enter your date of birth.";
  const parts = dob.split("-").map(Number);
  if (parts.length !== 3 || parts.some((part) => !Number.isInteger(part))) {
    return "Please enter a valid date.";
  }
  const birth = new Date(`${dob}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return "Please enter a valid date.";
  if (
    birth.getFullYear() !== parts[0] ||
    birth.getMonth() + 1 !== parts[1] ||
    birth.getDate() !== parts[2]
  ) {
    return "Please enter a valid date.";
  }
  const today = new Date();
  if (birth > today) return "Please enter a valid date.";
  const latestAllowedBirthDate = new Date(
    `${latestAllowedDateOfBirth(today)}T00:00:00`,
  );
  if (birth > latestAllowedBirthDate)
    return "You must be 18 or older to join StudentShift.";
  return undefined;
}

export function validateFirstName(firstName: string): string | undefined {
  const trimmedFirstName = firstName.trim();
  if (!trimmedFirstName) return "Please enter your first name.";
  if (trimmedFirstName.length > STUDENT_NAME_MAX_LENGTH) {
    return `Keep your first name under ${STUDENT_NAME_MAX_LENGTH} characters.`;
  }
  return undefined;
}

export function validateLastName(lastName: string): string | undefined {
  const trimmedLastName = lastName.trim();
  if (!trimmedLastName) return "Please enter your last name.";
  if (trimmedLastName.length > STUDENT_NAME_MAX_LENGTH) {
    return `Keep your last name under ${STUDENT_NAME_MAX_LENGTH} characters.`;
  }
  return undefined;
}

export function validatePhoneNumber(phoneNumber: string): string | undefined {
  const trimmedPhoneNumber = phoneNumber.trim();
  if (!trimmedPhoneNumber) return "Please enter your phone number.";
  if (!/^[\d\s().+-]+$/.test(trimmedPhoneNumber) || trimmedPhoneNumber.length > 20) {
    return "Please enter a valid phone number.";
  }
  const digitCount = trimmedPhoneNumber.replace(/\D/g, "").length;
  if (digitCount !== 10) {
    return "Please enter a 10-digit US phone number.";
  }
  return undefined;
}

export function validateMajor(major: string): string | undefined {
  const trimmedMajor = major.trim();
  if (!trimmedMajor) return "Please enter your major.";
  if (trimmedMajor.length > STUDENT_MAJOR_MAX_LENGTH) {
    return `Keep your major under ${STUDENT_MAJOR_MAX_LENGTH} characters.`;
  }
  return undefined;
}

export function validateGraduationYear(graduationYear: string): string | undefined {
  const trimmedGraduationYear = graduationYear.trim();
  if (!trimmedGraduationYear) return "Please enter your graduation year.";
  if (!/^\d{4}$/.test(trimmedGraduationYear)) {
    return "Please enter a four-digit graduation year.";
  }
  const currentYear = new Date().getFullYear();
  const earliestAllowedYear = currentYear - STUDENT_GRADUATION_YEAR_MAX_YEARS_IN_PAST;
  const latestAllowedYear = currentYear + STUDENT_GRADUATION_YEAR_MAX_YEARS_IN_FUTURE;
  const numericGraduationYear = Number(trimmedGraduationYear);
  if (numericGraduationYear < earliestAllowedYear || numericGraduationYear > latestAllowedYear) {
    return `Please enter a graduation year between ${earliestAllowedYear} and ${latestAllowedYear}.`;
  }
  return undefined;
}

export function validateBio(bio: string): string | undefined {
  if (bio.trim().length > STUDENT_BIO_MAX_LENGTH) {
    return `Keep your bio under ${STUDENT_BIO_MAX_LENGTH} characters.`;
  }
  return undefined;
}

export function validateTools(tools: string): string | undefined {
  if (tools.trim().length > STUDENT_TOOLS_MAX_LENGTH) {
    return `Keep your tools under ${STUDENT_TOOLS_MAX_LENGTH} characters.`;
  }
  return undefined;
}

export function validateVehicles(vehicles: VehicleType[]): string | undefined {
  const hasUnknownVehicleType = vehicles.some(
    (vehicleType) => !STUDENT_VEHICLE_TYPES.includes(vehicleType),
  );
  if (hasUnknownVehicleType) return "Choose vehicles from the list.";
  return undefined;
}

export function validateZipCode(zip: string): string | undefined {
  if (!zip.trim()) return "Please enter your ZIP code.";
  if (!/^\d{5}(-\d{4})?$/.test(zip.trim()))
    return "Please enter a valid ZIP code.";
  return undefined;
}

export function validateStudentProfile(
  input: StudentProfileInput,
): FieldErrors<StudentProfileInput> {
  const errors: FieldErrors<StudentProfileInput> = {};
  const firstName = validateFirstName(input.firstName);
  if (firstName) errors.firstName = firstName;
  const lastName = validateLastName(input.lastName);
  if (lastName) errors.lastName = lastName;
  const dob = validateDateOfBirth(input.dateOfBirth);
  if (dob) errors.dateOfBirth = dob;
  const phoneNumber = validatePhoneNumber(input.phoneNumber);
  if (phoneNumber) errors.phoneNumber = phoneNumber;
  const major = validateMajor(input.major);
  if (major) errors.major = major;
  const graduationYear = validateGraduationYear(input.graduationYear);
  if (graduationYear) errors.graduationYear = graduationYear;
  const bio = validateBio(input.bio);
  if (bio) errors.bio = bio;
  const vehicles = validateVehicles(input.vehicles);
  if (vehicles) errors.vehicles = vehicles;
  const tools = validateTools(input.tools);
  if (tools) errors.tools = tools;
  return errors;
}

export function validateParentProfile(
  input: ParentProfileInput,
): FieldErrors<ParentProfileInput> {
  const errors: FieldErrors<ParentProfileInput> = {};
  const zip = validateZipCode(input.zipCode);
  if (zip) errors.zipCode = zip;
  return errors;
}
