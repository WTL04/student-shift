import type {
  FieldErrors,
  ParentProfileInput,
  StudentProfileInput,
} from "./types";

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
  const eighteenYearsAgo = new Date(
    today.getFullYear() - 18,
    today.getMonth(),
    today.getDate(),
  );
  if (birth > eighteenYearsAgo)
    return "You must be 18 or older to join StudentShift.";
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
  const dob = validateDateOfBirth(input.dateOfBirth);
  if (dob) errors.dateOfBirth = dob;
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
