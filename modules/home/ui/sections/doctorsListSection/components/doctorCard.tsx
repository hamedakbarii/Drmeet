import { doctors } from "@/constants/fakeData";
import { ICONS } from "@/constants/icons";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface DoctorCardProps {
  doctor: (typeof doctors)[number];
}

export const DoctorCard = ({ doctor }: DoctorCardProps) => {
  const fullName = `${doctor.firstName} ${doctor.lastName}`;

  return (
    <div className="p-3 rounded-xl bg-gray-100 flex items-center gap-3">
      <div className="relative size-14 rounded-full">
        <Image
          fill
          className="object-cover"
          src={doctor.picture ?? "/images/doctorAvatar/men.png"}
          alt={fullName}
        />
      </div>

      <div className="">
        <p className="text-primary">{`دکتر ${fullName}`}</p>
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
