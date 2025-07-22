import DoctorItem, { DoctorItemSkeleton } from "./doctorItem";

import { ICONS } from "@/constants/icons";
import { IGetDoctorsResponse } from "@/modules/doctors/services/models/IGetDoctorsResponse";

interface DoctorsProps {
  isLoading: boolean;
  doctors: IGetDoctorsResponse | null;
}

export const Doctors = ({ isLoading, doctors }: DoctorsProps) => {
  if (!doctors) return null;

  if (isLoading)
    return Array.from({ length: 5 }).map((_, index) => (
      <DoctorItemSkeleton key={index} />
    ));

  if (doctors.list.length === 0)
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-2xl text-gray-700">پزشک مورد نظر یافت نشد</p>
        <ICONS.Sad className="size-8 text-gray-50 fill-amber-500" />
      </div>
    );

  return (
    <div className="space-y-4 h-full">
      {doctors.list.map((d) => (
        <DoctorItem key={d.id} doctor={d} />
      ))}
    </div>
  );
};
