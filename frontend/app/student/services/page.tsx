import type { Metadata } from "next";
import StudentServicesDashboard from "../../_components/student/services/StudentServicesDashboard";

export const instant = false;

export const metadata: Metadata = {
  title: "Student services | StudentShift",
  description: "Manage the services families can book with you.",
};

export default function StudentServicesPage() {
  return <StudentServicesDashboard />;
}
