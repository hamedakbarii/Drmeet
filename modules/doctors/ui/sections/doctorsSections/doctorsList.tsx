"use client";

import { useEffect, useState } from "react";

import { getDoctors } from "@/modules/doctors/services";

import { IPagiationUISkeleton, IPaginationUI } from "@/common/ui/IPaginationUI";

import { DoctorItemSkeleton } from "./doctorItem";
import { Doctors } from "./listSection";

import { IGender } from "@/constants/enums/gender";
import { IGetDoctorsResponse } from "@/modules/doctors/services/models/IGetDoctorsResponse";
import { useAbortableSubmit } from "@/hooks/useAbortableSumbit";

interface DoctorsListProps {
  searchParams: {
    name?: string;
    expertiseId?: string;
    workDays?: string;
    provinceId?: string;
    cityId?: string;
    serviceId?: string;
    gender?: string;
    score?: string;
    page?: string;
    pageSize?: string;
  };
}

export const DoctorsList = ({ searchParams }: DoctorsListProps) => {
  const {
    name,
    cityId,
    expertiseId,
    gender,
    provinceId,
    score,
    serviceId,
    workDays,
    page,
    pageSize,
  } = searchParams;
  const [doctors, setDoctors] = useState<IGetDoctorsResponse | null>(null);

  const { onSubmit: getDoctorsData, isPending } = useAbortableSubmit(
    async ({ signal }: { signal?: AbortSignal }) => {
      const res = await getDoctors(
        {
          Name: name,
          ProvinceId: provinceId,
          CityId: cityId,
          ExpertiseId: expertiseId,
          Gender: gender ? (+gender as IGender) : undefined,
          Score: score ? +score : undefined,
          ServiceId: serviceId ? +serviceId : undefined,
          WorkDays: workDays ? workDays.split(",").map((d) => +d) : undefined,
          PageNumber: page ? +page : 1,
          PageSize: pageSize ? +pageSize : 10,
        },
        { signal }
      );
      if (!res || !res.data) return;

      setDoctors(res.data);
    }
  );

  useEffect(() => {
    getDoctorsData();
  }, [searchParams]);

  if (isPending)
    return (
      <div className="w-full space-y-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <DoctorItemSkeleton key={index} />
        ))}
        <IPagiationUISkeleton />
      </div>
    );

  return (
    <>
      <Doctors doctors={doctors} />
      <IPaginationUI pagination={doctors?.pagination} />
    </>
  );
};
