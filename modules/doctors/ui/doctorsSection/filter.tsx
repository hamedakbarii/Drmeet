"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import qs from "query-string";

import { ButtonUI } from "@/components/ui/buttonUI";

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
    <div className="w-full flex items-center bg-gray-100 rounded-xl p-4 gap-5 mb-2">
      <h6 className="font-thin text-gray-500 hover:cursor-default">
        ترتیب نمایش
      </h6>
      {doctorsFilters.map((f) => (
        <ButtonUI
          className={cn(
            "!bg-transparent !shadow-none !text-gray-500 !text-base",
            sortBy === f.label && "!bg-primary !text-gray-50"
          )}
          key={f.id}
          onClick={() => handleSortClick(f.label)}
        >
          {f.title}
        </ButtonUI>
      ))}
    </div>
  );
};
