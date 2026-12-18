import type { ReactNode } from "react";
import StudentServicesProvider from "../../_components/student/services/StudentServicesProvider";
import { requireStudentSession } from "../../_lib/auth/studentSession";

export const instant = false;

export default async function StudentServicesLayout({ children }: { children: ReactNode }) {
  await requireStudentSession();
  return <StudentServicesProvider>{children}</StudentServicesProvider>;
}
