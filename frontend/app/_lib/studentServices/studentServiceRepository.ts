import type { NewStudentService, StudentService } from "./types";

export interface StudentServiceRepository {
  listServices(): Promise<StudentService[]>;
  createService(newStudentService: NewStudentService): Promise<StudentService>;
  updateService(updatedStudentService: StudentService): Promise<StudentService>;
}
