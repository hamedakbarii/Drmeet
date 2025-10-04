"use client";

import { useEffect, useState } from "react";

import { useAbortableCall } from "@/hooks/useAbortableCall";

import { getCenterDoctors } from "@/common/services";

import DoctorCard from "./doctorCard";

import { ICONS } from "@/constants/icons";
import { IGetCenterDoctorsResponse } from "@/common/services/models/IGetCenterDoctorsResponse";

interface Doctors {
  centerId: string;
}

export const Doctors = ({ centerId }: Doctors) => {
  const [doctors, setDoctors] = useState<IGetCenterDoctorsResponse | null>(
    null
  );

  const { isPending, onSubmit: getDoctors } = useAbortableCall(
    async ({ signal }) => {
      const data = await getCenterDoctors(
        { CenterId: centerId, PageNumber: 1, PageSize: 10 },
        { signal }
      );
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
      {doctors?.list.map((d) => (
        <DoctorCard key={d.id} doctor={d} />
      ))}
    </div>
  );
};
