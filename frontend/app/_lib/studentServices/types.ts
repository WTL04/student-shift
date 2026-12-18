export type StudentServicePresetAccent = "yellow" | "blue" | "violet";

export interface StudentServicePreset {
  slug: string;
  label: string;
  description: string;
  accent: StudentServicePresetAccent;
  iconKey: string;
}

interface StudentServiceBase {
  presetSlug: string;
}

export type NewStudentService = StudentServiceBase &
  (
    | {
        isPriceFlexible: false;
        hourlyRate: number;
      }
    | {
        isPriceFlexible: true;
        minimumHourlyRate: number;
        maximumHourlyRate: number;
      }
  );

export type StudentService = NewStudentService & {
  id: string;
};

export interface StudentServiceInput {
  presetSlug: string;
  isPriceFlexible: boolean;
  hourlyRate: string;
  minimumHourlyRate: number;
  maximumHourlyRate: number;
}
