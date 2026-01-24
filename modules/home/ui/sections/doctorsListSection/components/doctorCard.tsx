import Image from "next/image";
import Link from "next/link";

import { ICONS } from "@/constants/icons";
import { IGetDoctorsSelectListResponse } from "@/modules/doctors/services/models/IGetDoctorsSelectListResponse";

interface DoctorCardProps {
  doctor: IGetDoctorsSelectListResponse["list"][number];
}

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const DoctorCard = ({ doctor }: DoctorCardProps) => {
  return (
    <div className="p-3 rounded-xl bg-gray-100 flex items-center gap-3">
      <div className="relative size-14 rounded-full">
        <Image
          fill
          className="object-cover"
          src={
            doctor.picture
              ? BASE_URL + doctor.picture
              : "/images/doctorAvatar/men.png"
          }
          alt={doctor.fullName}
          unoptimized
        />
      </div>

      <div className="space-y-0.5">
        <p className="text-primary">{`دکتر ${doctor.fullName}`}</p>
        <p className="text-sm text-gray-400">{doctor.expertise}</p>
      </div>

      <Link
        href={`/doctors/${doctor.id}`}
        className="text-gray-600 hover:text-gray-600/70 transition-colors duration-200 inline-flex mr-auto ml-5"
      >
        <ICONS.ChevronRight className="size-5" />
        مشاهده
      </Link>
    </div>
  );
};
