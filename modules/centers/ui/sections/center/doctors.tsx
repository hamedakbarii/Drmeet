"use client";

import { useEffect, useState } from "react";

import { useAbortableSubmit } from "@/hooks/useAbortableSumbit";
import { getCenterDoctors } from "@/modules/centers/services";

import DoctorCard from "./doctorCard";

import { IGetCenterDoctorsResponse } from "@/modules/centers/services/models/IGetCenterDoctorsResponse";
import { ICONS } from "@/constants/icons";

interface Doctors {
  centerId: string;
}

export const Doctors = ({ centerId }: Doctors) => {
  const [doctors, setDoctors] = useState<IGetCenterDoctorsResponse[]>([]);

  const { isPending, onSubmit: getDoctors } = useAbortableSubmit(
    async ({ signal }: { signal?: AbortSignal }) => {
      const data = await getCenterDoctors(centerId, { signal });
      if (!data) return;

      setDoctors(data);
    }
  );

  useEffect(() => {
    getDoctors();
  }, []);

  if (isPending)
    return (
      <div className="p-3 lg:p-10 border border-gray-300 rounded-sm flex items-center justify-center">
        <ICONS.Loader className="size-8 animate-spin" />
      </div>
    );

  return (
    <div className="p-2 border border-gray-300 rounded-sm">
      {doctors.map((d) => (
        <DoctorCard key={d.id} doctor={d} />
      ))}
    </div>
  );
};
