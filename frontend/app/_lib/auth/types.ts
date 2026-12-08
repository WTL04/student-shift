export type Role = "student" | "parent";

export type SignupStep = "form" | "check-inbox" | "verify-phone";
export type LoginStep = "form" | "check-inbox";

export interface StudentSignupInput {
  fullName: string;
  schoolEmail: string;
  dateOfBirth: string; // ISO date string from <input type="date">
  countryCode: string; // e.g. "+1"
  phone: string; // national number, digits only preferred
  over18: boolean;
}

export interface ParentSignupInput {
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  zipCode: string;
}

export interface LoginInput {
  role: Role;
  email: string;
}

/** Field-name -> message. Empty object means valid. */
export type FieldErrors<T> = Partial<Record<keyof T, string>>;
