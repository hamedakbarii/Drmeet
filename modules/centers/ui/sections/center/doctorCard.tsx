"use client";

import { useState } from "react";
import Image from "next/image";
import qs from "query-string";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import qs from "query-string";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";

import { IGetCenterDoctorsResponse } from "@/common/services/models/IGetCenterDoctorsResponse";

interface DoctorCardProps {
  doctors: IGetCenterDoctorsResponse["list"];
}

const MAX_DISPLAY_SERVICES = 5;
const SELECTED_DOCTOR_QUERY_KEY = "doctorId";
const SELECTED_DOCTOR_QUERY_KEY = "doctorId";

export default function DoctorCard({ doctors }: DoctorCardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedDoctorId = searchParams.get(SELECTED_DOCTOR_QUERY_KEY);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedDoctorId = searchParams.get(SELECTED_DOCTOR_QUERY_KEY);

  const [showMore, setShowMore] = useState(false);

  const handleClick = (doctorId: string) => {
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          [SELECTED_DOCTOR_QUERY_KEY]:
            selectedDoctorId === doctorId ? null : doctorId,
        },
      },
      {
        skipNull: true,
        skipEmptyString: true,
      }
    );

    router.push(url, {
      scroll: false,
    });
  };

  const handleClick = (doctorId: string) => {
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          [SELECTED_DOCTOR_QUERY_KEY]:
            selectedDoctorId === doctorId ? null : doctorId,
        },
      },
      {
        skipNull: true,
        skipEmptyString: true,
      }
    );

    router.push(url, {
      scroll: false,
    });
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 items-center justify-center gap-2 relative">
      {doctors
        .slice(0, showMore ? doctors.length : MAX_DISPLAY_SERVICES)
        .map((d, index) => (
          <button
          <button
            key={index}
            type="button"
            className={cn(
              "cursor-pointer border border-gray-200 rounded-lg min-w-[100px] px-4 py-2 flex items-center gap-2 hover:bg-gray-100 transition-colors duration-300 hover:shadow-md",
              selectedDoctorId === d.id.toString() &&
                "bg-sky-600 border-0 text-white hover:bg-sky-600 hover:shadow-none"
            )}
            onClick={() => handleClick(d.id.toString())}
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
            <p
              className={cn(
                "text-sm text-center",
                selectedDoctorId === d.id.toString() && "text-gray-50"
              )}
            >
              {d.fullName}
            </p>
          </button>
        ))}
      {!showMore &&
        doctors
          .slice(MAX_DISPLAY_SERVICES, 2 * MAX_DISPLAY_SERVICES)
          .slice(MAX_DISPLAY_SERVICES, 2 * MAX_DISPLAY_SERVICES)
          .map((d, index) => (
            <p
              key={index}
              className="border border-gray-200 text-sm rounded-lg min-w-[100px] text-center px-4 py-2"
              className="border border-gray-200 text-sm rounded-lg min-w-[100px] text-center px-4 py-2"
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
