import type {
  FieldErrors,
  LoginInput,
  ParentSignupInput,
  StudentSignupInput,
} from "./types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isEduEmail(email: string): boolean {
  return /\.edu$/i.test(email.trim());
}

export function validateName(name: string): string | undefined {
  if (!name.trim()) return "Please enter your full name.";
  if (name.trim().length < 2) return "Please enter your full name.";
  return undefined;
}

export function validateEmail(email: string): string | undefined {
  if (!email.trim()) return "Please enter your email address.";
  if (!EMAIL_RE.test(email.trim())) return "Please enter a valid email address.";
  return undefined;
}

export function validateEduEmail(email: string): string | undefined {
  const base = validateEmail(email);
  if (base) return base;
  if (!isEduEmail(email))
    return "Please use your school (.edu) email address.";
  return undefined;
}

export function validateDateOfBirth(dob: string): string | undefined {
  if (!dob) return "Please enter your date of birth.";
  const birth = new Date(`${dob}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return "Please enter a valid date.";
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

export function validateStudentSignup(
  input: StudentSignupInput,
): FieldErrors<StudentSignupInput> {
  const errors: FieldErrors<StudentSignupInput> = {};
  const name = validateName(input.fullName);
  if (name) errors.fullName = name;
  const email = validateEduEmail(input.schoolEmail);
  if (email) errors.schoolEmail = email;
  const dob = validateDateOfBirth(input.dateOfBirth);
  if (dob) errors.dateOfBirth = dob;
  if (!input.over18) errors.over18 = "Please confirm you are 18 or older.";
  return errors;
}

export function validateParentSignup(
  input: ParentSignupInput,
): FieldErrors<ParentSignupInput> {
  const errors: FieldErrors<ParentSignupInput> = {};
  const name = validateName(input.fullName);
  if (name) errors.fullName = name;
  const email = validateEmail(input.email);
  if (email) errors.email = email;
  const zip = validateZipCode(input.zipCode);
  if (zip) errors.zipCode = zip;
  return errors;
}

export function validateLogin(input: LoginInput): FieldErrors<LoginInput> {
  const errors: FieldErrors<LoginInput> = {};
  if (input.role === "student") {
    const email = validateEduEmail(input.email);
    if (email) errors.email = email;
  } else {
    const email = validateEmail(input.email);
    if (email) errors.email = email;
  }
  return errors;
}
