import type { Metadata } from "next";
import StudentServiceForm from "../../../_components/student/services/StudentServiceForm";

export const instant = false;

export const metadata: Metadata = {
  title: "Create a service | StudentShift",
  description: "Add a service families can book with you.",
};

export default function CreateStudentServicePage() {
  return <StudentServiceForm />;
}
