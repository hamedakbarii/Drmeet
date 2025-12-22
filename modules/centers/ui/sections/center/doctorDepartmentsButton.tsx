"use client";

import { useTransition } from "react";
import qs from "query-string";
import { useRouter, usePathname } from "next/navigation";

import { cn } from "@/lib/cn";

import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";
import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";

// TODO: Refactor this component into common
interface DoctorDepartmentsButtonProps {
  departments: IGetCenterByIdResponse["centerDoctors"][number]["departmentsInfo"];
  activeDepartment?: string;
}

const DoctorDepartmentsButton = ({
  activeDepartment,
  departments,
}: DoctorDepartmentsButtonProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useGetAllSearchParams();
  const [isPending, startTransition] = useTransition();

  const handleClick = (departmentId: number) => {
    startTransition(() => {
      const url = qs.stringifyUrl(
        {
          url: pathname,
          query: {
            ...searchParams,
            departmentId:
              searchParams.departmentId === departmentId.toString()
                ? null
                : departmentId,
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-2.5">
      {departments.map((d) => (
        <button
          key={d.id}
          type="button"
          disabled={isPending}
          className={cn(
            "border border-gray-300 text-sm p-2 rounded-lg bg-gray-100 shadow-sm cursor-pointer hover:bg-secondary/30 transition-colors duration-300 disabled:cursor-not-allowed",
            d.id.toString() === activeDepartment &&
              "bg-secondary/90 text-gray-50 hover:bg-secondary/90",
            isPending && "opacity-50",
            isPending &&
              d.id.toString() !== activeDepartment &&
              "bg-transparent"
          )}
          onClick={() => handleClick(d.id)}
        >
          {d.name}
        </button>
      ))}
    </div>
  );
};
export default DoctorDepartmentsButton;
