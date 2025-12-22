"use client";

import { useTransition } from "react";
import qs from "query-string";
import { useRouter, usePathname } from "next/navigation";

import { cn } from "@/lib/cn";
import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";

import { IGetDoctorByIdResponse } from "../../services/models/IGetDoctorByIdResponse";

interface DepartmentsButtonProps {
  departments: IGetDoctorByIdResponse["centers"][number]["departments"];
  activeDepartment?: string;
}

const DepartmentsButton = ({
  activeDepartment,
  departments,
}: DepartmentsButtonProps) => {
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
          className={cn(
            "border border-gray-300 text-sm p-2 rounded-lg bg-gray-100 shadow-sm cursor-pointer hover:bg-secondary/30 transition-colors duration-300",
            d.id.toString() === activeDepartment &&
              "bg-secondary/90 text-gray-50 hover:bg-secondary/90",
            isPending && "opacity-50",
            isPending &&
              activeDepartment !== d.id.toString() &&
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
export default DepartmentsButton;
