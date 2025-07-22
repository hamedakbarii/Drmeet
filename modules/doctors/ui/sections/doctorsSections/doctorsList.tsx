"use client";
import React, { Suspense, useEffect, useState } from "react";
import { Skeleton } from "@mui/material";

import { getDoctors } from "@/modules/doctors/services";

import DoctorItem, { DoctorItemSkeleton } from "./doctorItem";
import { Doctors } from "./listSection";
import { Pagination } from "./pagination";

import { IGender } from "@/constants/gender";
import { IGetDoctorsResponse } from "@/modules/doctors/services/models/IGetDoctorsResponse";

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
  const [isLoading, setIsLoading] = useState(false);

  const getDoctorsData = async () => {
    try {
      setIsLoading(true);

      const res = await getDoctors({
        Name: name,
        ProvinceId: provinceId,
        CityId: cityId,
        ExpertiseId: expertiseId,
        Gender: gender ? (+gender as IGender) : undefined,
        Score: score ? +score : undefined,
        ServiceId: serviceId ? +serviceId : undefined,
        WorkDays: workDays ? workDays.split(",").map((d) => +d) : undefined,
        Page: page ? +page : 1,
        PageSize: pageSize ? +pageSize : 10,
      });
      if (!res || !res.data) return;

      const { data } = res;

      setDoctors(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTORS_LIST", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getDoctorsData();
  }, [searchParams]);

  if (isLoading)
    return (
      <div className="w-full space-y-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <DoctorItemSkeleton key={index} />
        ))}
        <div className="w-full sticky bottom-0 z-10 bg-white flex !pr-8 items-center justify-center py-[13px] gap-3">
          <Skeleton variant="rectangular" className="!w-36 !h-6 rounded-sm " />
          <Skeleton variant="rectangular" className="!w-9 !h-6 rounded-sm" />
          <Skeleton
            variant="rectangular"
            className="!w-20 !h-6 rounded-sm !mr-3"
          />
          <Skeleton variant="rectangular" className="!w-40 !h-6 rounded-sm" />
        </div>
      </div>
    );

  return (
    <Suspense
      key="doctor-list-loading"
      fallback={Array.from({ length: 5 }).map((_, index) => (
        <DoctorItemSkeleton key={index} />
      ))}
    >
      <Doctors isLoading={isLoading} doctors={doctors} />
      <Pagination doctors={doctors} />
    </Suspense>
  );
};
