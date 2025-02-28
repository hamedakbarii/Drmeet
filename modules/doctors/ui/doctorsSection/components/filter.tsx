"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import qs from "query-string";

import { ButtonUI } from "@/components/ui/buttonUI";

import { DoctorFilterMobile } from "@/modules/doctors/ui/filterSection/doctorFilterModal";

import { cn } from "@/lib/cn";

import { doctorsFilters } from "@/constants/fakeData";

export const queryKey = "sortBy";

export const Filter = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const sortBy = searchParams.get(queryKey);

  const handleSortClick = (title: string) => {
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          [queryKey]: sortBy === title ? null : title,
        },
      },
      {
        skipEmptyString: true,
        skipNull: true,
      }
    );

    router.push(url);
  };

  return (
    <div className="w-full sticky top-20 z-10 flex justify-between items-center bg-gray-100 rounded-xl px-4 py-1 gap-5 text-sm">
      <span>
        {/* <span className="font-thin text-gray-400 hover:cursor-default">
          ترتیب نمایش
        </span> */}
        {doctorsFilters.map((f) => (
          <ButtonUI
            className={cn(
              "!bg-transparent !shadow-none !text-gray-500 !text-sm",
              sortBy === f.label && "!bg-white"
            )}
            key={f.id}
            onClick={() => handleSortClick(f.label)}
          >
            {f.title}
          </ButtonUI>
        ))}
      </span>
      <DoctorFilterMobile />
    </div>
  );
};
