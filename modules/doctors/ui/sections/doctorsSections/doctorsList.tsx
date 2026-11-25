"use client";

import { useEffect, useState } from "react";

import { getDoctors } from "@/modules/doctors/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { IPagiationUISkeleton, IPaginationUI } from "@/common/ui/IPaginationUI";

import { DoctorItemSkeleton } from "./doctorItem";
import { Doctors } from "./listSection";

import { IGender, OrderByType, CenterOwnershipTypes } from "@/constants/enums";
import { IGetDoctorsResponse } from "@/modules/doctors/services/models/IGetDoctorsResponse";
import { IDoctorPageSearchParams } from "@/app/(pages)/doctors/page";

interface DoctorsListProps {
  searchParams: IDoctorPageSearchParams;
}

const DoctorsList = ({ searchParams }: DoctorsListProps) => {
  const {
    centerType,
    name,
    cityId,
    expertiseId,
    gender,
    provinceId,
    centerId,
    score,
    serviceId,
    workDays,
    orderByType,
    page,
    pageSize,
  } = searchParams;
  const [doctors, setDoctors] = useState<IGetDoctorsResponse | null>(null);

  const { isPending, onSubmit: getDoctorsData } = useAbortableCall(
    async ({ signal }) => {
      const data = await getDoctors(
        {
          CenterType: centerType
            ? (+centerType as CenterOwnershipTypes)
            : undefined,
          Name: name,
          ProvinceId: provinceId ? +provinceId : undefined,
          CityId: cityId ? +cityId : undefined,
          ExpertiseId: expertiseId ? +expertiseId : undefined,
          CenterId: centerId ? +centerId : undefined,
          Gender: gender ? (+gender as IGender) : undefined,
          Score: score ? +score : undefined,
          ServiceId: serviceId ? +serviceId : undefined,
          WorkDays: workDays ? workDays.split(",").map((d) => +d) : undefined,
          OrderByType: orderByType
            ? (+orderByType as OrderByType)
            : OrderByType.Random,
          PageNumber: page ? +page : 1,
          PageSize: pageSize ? +pageSize : 10,
        },
        { signal },
      );
      if (!data) return null;

      return data;
    },
    (result) => {
      setDoctors(result);
    },
  );

  useEffect(() => {
    getDoctorsData();
  }, [searchParams]);

  // useEffect(() => {
  //   console.log("doctors", doctors);
  // }, [doctors]);

  if (isPending) return <DoctorsListSkeleton />;

  return (
    <>
      <Doctors doctors={doctors} />
      <IPaginationUI pagination={doctors?.pagination} />
    </>
  );
};

const DoctorsListSkeleton = () => (
  <div className="w-full space-y-2">
    {Array.from({ length: 5 }).map((_, index) => (
      <DoctorItemSkeleton key={index} />
    ))}
    <IPagiationUISkeleton />
  </div>
);

export { DoctorsList, DoctorsListSkeleton };
