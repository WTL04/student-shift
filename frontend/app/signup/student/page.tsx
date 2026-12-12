import type { Metadata } from "next";
import StudentSignupFlow from "../../_components/auth/StudentSignupFlow";

export const metadata: Metadata = {
  title: "Student sign up | StudentShift",
  description:
    "Students join StudentShift with a verified school (.edu) email.",
};

export default function StudentSignupRoute() {
  return <StudentSignupFlow />;
}
