import type { Metadata } from "next";
import EditStudentServiceForm from "../../../../_components/student/services/EditStudentServiceForm";

export const instant = false;

export const metadata: Metadata = {
  title: "Edit the service | StudentShift",
  description: "Update a service families can book with you.",
};

export default async function EditStudentServicePage({
  params,
}: {
  params: Promise<{ serviceId: string }>;
}) {
  const { serviceId } = await params;
  return <EditStudentServiceForm serviceId={serviceId} />;
}
