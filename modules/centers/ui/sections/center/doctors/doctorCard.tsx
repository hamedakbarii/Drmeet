"use client";

import { useTransition } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Image from "next/image";
import qs from "query-string";
import { cn } from "@/lib/cn";
import { useDoctorContext } from "./context";

const SELECTED_DOCTOR_QUERY_KEY = "doctorId";
const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export function DoctorCard() {
  const { filteredDoctors } = useDoctorContext();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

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
        },
      );
      router.replace(url, { scroll: false });
    });
  };

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 w-full xl:max-w-[60%] gap-4">
      {filteredDoctors.map((d, index) => (
        <button
          key={index}
          type="button"
          disabled={isPending}
          className={cn(
            "cursor-pointer border border-gray-200 rounded-lg min-w-[190px] px-2 py-1 flex items-center gap-2 hover:bg-gray-100 transition-colors duration-300 hover:shadow-md disabled:cursor-not-allowed",
            selectedDoctorId === d.id.toString() &&
              "bg-primary border-0 text-white hover:bg-primary hover:shadow-none",
            isPending && "opacity-50",
            isPending &&
              selectedDoctorId !== d.id.toString() &&
              "bg-transparent",
          )}
          onClick={() => handleClick(d.id.toString())}
        >
          <div className="size-8 relative overflow-hidden rounded-full">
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
              selectedDoctorId === d.id.toString() && "text-gray-50",
            )}
          >
            {d.fullName}
          </p>
        </button>
      ))}
    </div>
  );
}
