"use client";

import { useState, useTransition } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Image from "next/image";
import qs from "query-string";

import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";

import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";

interface DoctorCardProps {
  doctors: IGetCenterByIdResponse["centerDoctors"];
}

const MAX_DISPLAY_SERVICES = 5;
const SELECTED_DOCTOR_QUERY_KEY = "doctorId";
const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export function DoctorCard({ doctors }: DoctorCardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [showMore, setShowMore] = useState(false);

  const selectedDoctorId = searchParams.get(SELECTED_DOCTOR_QUERY_KEY);
  const handleClick = (doctorId: string) => {
    startTransition(() => {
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
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 items-center justify-center gap-2 relative">
      {doctors
        .slice(0, showMore ? doctors.length : MAX_DISPLAY_SERVICES)
        .map((d, index) => (
          <button
            key={index}
            type="button"
            disabled={isPending}
            className={cn(
              "cursor-pointer border border-gray-200 rounded-lg min-w-[100px] px-4 py-2 flex items-center gap-2 hover:bg-gray-100 transition-colors duration-300 hover:shadow-md disabled:cursor-not-allowed",
              selectedDoctorId === d.id.toString() &&
                "bg-primary border-0 text-white hover:bg-primary hover:shadow-none",
              isPending && "opacity-50",
              isPending &&
                selectedDoctorId !== d.id.toString() &&
                "bg-transparent"
            )}
            onClick={() => handleClick(d.id.toString())}
          >
            <div className="size-10 relative overflow-hidden rounded-full">
              <Image
                src={d.picture ? BASE_URL + d.picture : "/images/noProfile.png"}
                alt="doctorProfile"
                fill
                unoptimized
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
          .map((d, index) => (
            <p
              key={index}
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
