"use client";

import Link from "next/link";
import { useStudentServices } from "./StudentServicesProvider";
import StudentServiceForm from "./StudentServiceForm";

interface EditStudentServiceFormProps {
  serviceId: string;
}

export default function EditStudentServiceForm({
  serviceId,
}: EditStudentServiceFormProps) {
  const { services, isLoading, loadError } = useStudentServices();
  const studentService = services.find(
    (candidateStudentService) => candidateStudentService.id === serviceId,
  );

  if (isLoading) {
    return (
      <div className="flex flex-1 flex-col bg-stone-50">
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-8 sm:py-12">
          <p className="text-sm leading-6 text-stone-500">Loading service...</p>
        </main>
      </div>
    );
  }

  if (!studentService) {
    return (
      <div className="flex flex-1 flex-col bg-stone-50">
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-4 py-12 text-center">
          <h1 className="text-xl font-semibold tracking-tight text-stone-900">
            {loadError ? "Could not load service" : "Service not found"}
          </h1>
          <p className="mt-1 text-sm leading-6 text-stone-600">
            {loadError
              ? "Something went wrong loading your services. Try refreshing the page."
              : "This service may have been removed. Head back to your services to pick another."}
          </p>
          <Link
            href="/student/services"
            className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-brand-blue px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            Back to services
          </Link>
        </main>
      </div>
    );
  }

  return <StudentServiceForm studentService={studentService} />;
}
