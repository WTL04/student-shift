export type Role = "student" | "parent";

export interface StudentProfileInput {
  dateOfBirth: string;
}

export interface ParentProfileInput {
  zipCode: string;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;
