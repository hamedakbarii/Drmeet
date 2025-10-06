"use client";

import { useState } from "react";
import Image from "next/image";

import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";

import { IGetCenterDoctorsResponse } from "@/common/services/models/IGetCenterDoctorsResponse";

interface DoctorCardProps {
  doctors: IGetCenterDoctorsResponse["list"];
}

const MAX_DISPLAY_SERVICES = 5;

export default function DoctorCard({ doctors }: DoctorCardProps) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 items-center justify-center gap-2 relative">
      {doctors
        .slice(0, showMore ? doctors.length : MAX_DISPLAY_SERVICES)
        .map((d, index) => (
          <div
            key={index}
            className="bg-sky-600 rounded-lg min-w-[100px] px-4 py-2 flex items-center gap-2"
          >
            <div className="size-10 relative overflow-hidden rounded-full">
              <Image
                src={
                  d.picture
                    ? "data:image/png;base64," + d.picture
                    : "/images/noProfile.png"
                }
                alt="doctorProfile"
                fill
              />
            </div>
            <p className="text-gray-50 text-sm text-center">{d.fullName}</p>
          </div>
        ))}
      {!showMore &&
        doctors
          .slice(
            MAX_DISPLAY_SERVICES,
            MAX_DISPLAY_SERVICES + MAX_DISPLAY_SERVICES
          )
          .map((d, index) => (
            <p
              key={index}
              className="bg-sky-600/20 text-gray-50 text-sm rounded-lg min-w-[100px] text-center px-4 py-2"
            >
              {d.fullName}
            </p>
          ))}
      {doctors.length > MAX_DISPLAY_SERVICES && (
        <div
          className={cn(
            "absolute -bottom-1 w-full flex justify-center bg-white/10 backdrop-blur-xs py-1 rounded border border-white/20 shadow-inner",
            showMore &&
              "relative bottom-0 col-span-2 md:col-span-3 lg:col-span-4 xl:col-span-5  border-0 shadow-none"
          )}
        >
          <ButtonUI
            onClick={() => setShowMore((prev) => !prev)}
            className="!px-2 !py-1"
          >
            {showMore ? "کمتر" : "بیشتر"}
          </ButtonUI>
        </div>
      )}
    </div>
  );
}
