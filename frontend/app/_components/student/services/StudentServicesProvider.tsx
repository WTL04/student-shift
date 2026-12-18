"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { StudentServiceRepository } from "@/app/_lib/studentServices/studentServiceRepository";
import type {
  NewStudentService,
  StudentService,
  StudentServicePreset,
} from "@/app/_lib/studentServices/types";

interface StudentServicesContextValue {
  services: StudentService[];
  presets: readonly StudentServicePreset[];
  isLoading: boolean;
  loadError: string | null;
  createService: (newStudentService: NewStudentService) => Promise<StudentService>;
  updateService: (updatedStudentService: StudentService) => Promise<StudentService>;
}

interface StudentServicesProviderProps {
  children: ReactNode;
  repository?: StudentServiceRepository;
  presets?: readonly StudentServicePreset[];
}

const StudentServicesContext = createContext<StudentServicesContextValue | null>(null);

export default function StudentServicesProvider({
  children,
  repository,
  presets = [],
}: StudentServicesProviderProps) {
  const [services, setServices] = useState<StudentService[]>([]);
  const [isLoading, setIsLoading] = useState(Boolean(repository));
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!repository) return;
    let isCancelled = false;

    repository
      .listServices()
      .then((loadedServices) => {
        if (isCancelled) return;
        setServices(loadedServices);
        setIsLoading(false);
      })
      .catch(() => {
        if (isCancelled) return;
        setLoadError("Could not load your services. Try refreshing the page.");
        setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [repository]);

  async function createService(newStudentService: NewStudentService) {
    if (!repository) {
      throw new Error("Student service repository is not configured.");
    }
    const createdStudentService = await repository.createService(newStudentService);
    setServices((currentServices) => [...currentServices, createdStudentService]);
    return createdStudentService;
  }

  async function updateService(updatedStudentService: StudentService) {
    if (!repository) {
      throw new Error("Student service repository is not configured.");
    }
    const savedStudentService = await repository.updateService(updatedStudentService);
    setServices((currentServices) =>
      currentServices.map((currentStudentService) =>
        currentStudentService.id === savedStudentService.id
          ? savedStudentService
          : currentStudentService,
      ),
    );
    return savedStudentService;
  }

  return (
    <StudentServicesContext.Provider
      value={{ services, presets, isLoading, loadError, createService, updateService }}
    >
      {children}
    </StudentServicesContext.Provider>
  );
}

export function useStudentServices() {
  const studentServicesContext = useContext(StudentServicesContext);
  if (!studentServicesContext) {
    throw new Error("useStudentServices must be used inside StudentServicesProvider.");
  }
  return studentServicesContext;
}
