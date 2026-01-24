"use client";

import { useTransition } from "react";
import qs from "query-string";
import { useRouter, usePathname } from "next/navigation";

import { cn } from "@/lib/cn";
import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";

import { IGetDoctorVisitInfoResponse } from "@/modules/dashboard/services/models/IGetDoctorVisitInfoResponse";

interface ServicesButtonProps {
  services: IGetDoctorVisitInfoResponse["services"];
  activeService?: string;
}

const ServicesButton = ({ activeService, services }: ServicesButtonProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useGetAllSearchParams();
  const [isPending, startTransition] = useTransition();

  const handleClick = (serviceId: number) => {
    startTransition(() => {
      const url = qs.stringifyUrl(
        {
          url: pathname,
          query: {
            ...searchParams,
            serviceId:
              searchParams.serviceId === serviceId.toString()
                ? null
                : serviceId,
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-2.5 max-h-44 overflow-y-auto">
      {services.map((s) => (
        <button
          key={s.id}
          type="button"
          className={cn(
            "border border-gray-300 text-sm p-2 rounded-lg bg-gray-100 shadow-sm cursor-pointer hover:bg-primary/30 transition-colors duration-300 disabled:cursor-not-allowed",
            s.id.toString() === activeService &&
              "bg-primary/90 text-gray-50 hover:bg-primary/90",
            isPending && "opacity-50",
            isPending && s.id.toString() !== activeService && "bg-transparent"
          )}
          onClick={() => handleClick(s.id)}
        >
          <p>{s.name}</p>
          <span>{`مبلغ: ${s.price.toLocaleString("fa-IR")} ريال`}</span>
        </button>
      ))}
    </div>
  );
};
export default ServicesButton;
