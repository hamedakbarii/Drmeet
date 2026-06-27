import { Skeleton } from "@mui/material";

import { getDoctorsSelectList } from "@/modules/doctors/services";

import { DoctorCard } from "./doctorCard";

import { OrderByType } from "@/constants/enums";

interface DoctorsListProps {
  OrderByType: OrderByType;
}

export const DoctorsList = async ({ OrderByType }: DoctorsListProps) => {
  const data = await getDoctorsSelectList({
    OrderByType,
  });

  if (!data) return null;

  return (
    <div className="space-y-2 w-11/12 mx-auto">
      {data.list.slice(0, 5).map((d) => (
        <DoctorCard key={d.id} doctor={d} />
      ))}
    </div>
  );
};

export const DoctorsListSkeleton = () => (
  <div className="space-y-2">
    {Array.from({ length: 5 }).map((_, index) => (
      <div
        key={index}
        className="p-3 rounded-xl bg-gray-100 flex items-center gap-3"
      >
        <div className="relative size-14 rounded-full">
          <Skeleton variant="circular" className="!size-full" />
        </div>

        <div className="space-y-0.5">
          <Skeleton variant="text" className="!w-44 !h-9" />
          <Skeleton variant="text" className="!w-20 !h-6" />
        </div>

        <Skeleton variant="text" className="!w-20 !h-12 !mr-auto ml-5" />
      </div>
    ))}
  </div>
);
