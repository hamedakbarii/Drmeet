"use client";

import { useTransition } from "react";
import qs from "query-string";
import { useRouter, usePathname } from "next/navigation";

import { cn } from "@/lib/cn";
import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";

import { IGetDoctorByIdResponse } from "../../services/models/IGetDoctorByIdResponse";

interface CentersButtonProps {
  centers: Omit<IGetDoctorByIdResponse["centers"][number], "departments">[];
  activeCenter?: string;
}

const CentersButton = ({ activeCenter, centers }: CentersButtonProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useGetAllSearchParams();
  const [isPending, startTransition] = useTransition();

  const handleClick = (centerId: number) => {
    startTransition(() => {
      const url = qs.stringifyUrl(
        {
          url: pathname,
          query: {
            centerId:
              searchParams.centerId === centerId.toString() ? null : centerId,
          },
        },
        {
          skipNull: true,
          skipEmptyString: true,
        }
      );

      router.replace(url, {
        scroll: false,
      });
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-2.5 max-h-44 overflow-y-auto">
      {centers.map((d) => (
        <button
          key={d.id}
          type="button"
          className={cn(
            "h-fit border border-gray-300 text-sm p-2 rounded-lg bg-gray-100 shadow-sm cursor-pointer hover:bg-primary/30 transition-colors duration-300",
            d.id.toString() === activeCenter &&
              "bg-primary/90 text-gray-50 hover:bg-primary/90",
            isPending && "opacity-50",
            isPending && activeCenter !== d.id.toString() && "bg-transparent"
          )}
          onClick={() => handleClick(d.id)}
        >
          {d.name}
        </button>
      ))}
    </div>
  );
};
export default CentersButton;
