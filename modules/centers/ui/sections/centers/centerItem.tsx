"use client";

import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@mui/material";

import { PopoverCol } from "@/common/ui/popoverCol";

import { IGetCenterResponse } from "@/common/services/models/IGetCenterResponse";
// import { useEffect } from "react";
import { ICONS } from "@/constants/icons";

interface CenterItemProps {
  center: IGetCenterResponse["list"][number];
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export const CenterItem = ({ center }: CenterItemProps) => {
  console.log("--center", center);

  const url = center.defaultDoctorId
    ? `/centers/${center.id}?doctorId=${center.defaultDoctorId}`
    : `/centers/${center.id}`;

  return (
    <Link
      href={url}
      className="border group border-gray-200 rounded-lg overflow-hidden w-full h-[300px] max-w-xs mx-auto sm:mx-0 hover:shadow-md transition-shadow duration-300"
    >
      <div className="relative w-full h-[200px] opacity-30 group-hover:opacity-100 transition-all duration-300">
        <Image
          fill
          src={
            center.mainPicture
              ? BASE_URL + center.mainPicture
              : "/images/profile-banner.png"
          }
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          alt={center.name}
          unoptimized
        />
      </div>
      <div className="space-y-2 px-3 mt-3 pb-2">
        <h2 className="text-[16px] font-normal">{center.name}</h2>

        <div className="flex gap-2 items-center text-gray-400">
          <span>{<ICONS.City size={20} />}</span>
          <PopoverCol
            title={`${center.cityName || "ثبت نشد"}`}
            maxLengthValue={40}
            className="text-xs"
          />
        </div>
      </div>
      {/* <hr className="text-gray-300 mt-2" /> */}

      {/* <div className="flex items-center justify-end p-2">
        <Link href={`/centers/${center.id}`}>
          <ButtonUI color="primary">مشاهده مرکز</ButtonUI>
        </Link>
      </div> */}
    </Link>
  );
};

export const CenterItemSkeleton = () => (
  <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm w-full max-w-xs mx-auto sm:mx-0 h-fit">
    <Skeleton variant="rectangular" className="w-full !h-[200px]" />

    <div className="space-y-2 px-3 my-3">
      <Skeleton variant="rectangular" className="!w-20 !h-6 !rounded-sm" />
      <Skeleton variant="rectangular" className="!w-full !h-6 !rounded-sm" />
    </div>
  </div>
);
