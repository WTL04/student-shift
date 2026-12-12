export type Role = "student" | "parent";

export type SignupStep = "form" | "check-inbox";
export type LoginStep = "form" | "check-inbox";

export interface StudentSignupInput {
  fullName: string;
  schoolEmail: string;
  dateOfBirth: string;
  over18: boolean;
}

export interface ParentSignupInput {
  fullName: string;
  email: string;
  zipCode: string;
}

export interface LoginInput {
  role: Role;
  email: string;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;
