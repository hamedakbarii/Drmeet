"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import qs from "query-string";

import { cn } from "@/lib/cn";
import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";

import { ButtonUI } from "@/common/ui/buttonUI";

import { DoctorFilterMobile } from "../sections/doctorsSections/doctorFilterMobile";

import { IGetDoctorsFiltersResponse } from "@/modules/doctors/services/models/IGetDoctorsFiltersResponse";
import { OrderByType, OrderByTypeLabel } from "@/constants/enums";

export const queryKey = "orderByType";

interface FilterProps {
  filters: IGetDoctorsFiltersResponse | null;
}

const OrderByTypeOptions = Object.entries(OrderByType)
  .filter(([, value]) => typeof value === "number")
  .slice(0, 3)
  .map(([, value]) => ({
    label: OrderByTypeLabel[value as OrderByType],
    value: value as OrderByType,
  }));

export const Filter = ({ filters }: FilterProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const allSearchParams = useGetAllSearchParams();

  const sortBy = searchParams.get(queryKey);

  const handleSortClick = (type: string) => {
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          ...allSearchParams,
          [queryKey]: sortBy === type ? null : type,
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
    <div className="w-full sticky top-20 z-[1] flex justify-between items-center bg-gray-100 rounded-xl px-4 py-1 gap-5 text-sm">
      <span>
        {/* <span className="font-thin text-gray-400 hover:cursor-default">
          ترتیب نمایش
        </span> */}
        {OrderByTypeOptions.map((f) => (
          <ButtonUI
            className={cn(
              "!bg-transparent !shadow-none !text-gray-500 !text-sm",
              sortBy !== null && +sortBy === f.value && "!bg-white"
            )}
            key={f.value}
            onClick={() => handleSortClick(f.value.toString())}
          >
            {f.label}
          </ButtonUI>
        ))}
      </span>
      <DoctorFilterMobile filters={filters} />
    </div>
  );
};
