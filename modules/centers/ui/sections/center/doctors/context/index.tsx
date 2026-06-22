// modules/doctors/context/DoctorContext.tsx
"use client";

import { createContext, useContext, useState, useMemo, ReactNode } from "react";

interface DoctorContextType {
  selectedDepartmentId: number | null;
  setSelectedDepartmentId: (id: number | null) => void;
  filteredDoctors: any[];
  allDoctors: any[];
}

const DoctorContext = createContext<DoctorContextType | undefined>(undefined);

export const DoctorProvider = ({
  children,
  centerData,
}: {
  children: ReactNode;
  centerData: any;
}) => {
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<
    number | null
  >(null);

  const allDoctors = centerData?.centerDoctors || [];

  const filteredDoctors = useMemo(() => {
    if (!selectedDepartmentId) return allDoctors;

    return allDoctors.filter((doctor: any) => {
      const hasDepartment = doctor.departmentsInfo?.some(
        (dept: any) => dept.id === selectedDepartmentId,
      );

      console.log(
        `Doctor ${doctor.fullName} has department ${selectedDepartmentId}:`,
        hasDepartment,
      );

      return hasDepartment;
    });
  }, [allDoctors, selectedDepartmentId]);

  return (
    <DoctorContext.Provider
      value={{
        selectedDepartmentId,
        setSelectedDepartmentId,
        filteredDoctors,
        allDoctors,
      }}
    >
      {children}
    </DoctorContext.Provider>
  );
};

export const useDoctorContext = () => {
  const context = useContext(DoctorContext);
  if (!context) {
    throw new Error("useDoctorContext must be used within DoctorProvider");
  }
  return context;
};
