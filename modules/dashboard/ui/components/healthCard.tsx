"use client";

import { ForwardRefExoticComponent, RefAttributes } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LucideProps } from "lucide-react";

import { cn } from "@/lib/cn";
import { formatCurrency } from "@/lib/formatCurrency";

import { DashboardQueryKeys } from "@/constants/queryKeys";

interface HealthReportCardProps {
  title: string;
  current: number;
  diffrenece: number;
  icon: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
}

export const HealthReportCard = ({
  title,
  current,
  diffrenece,
  icon: Icon,
}: HealthReportCardProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isActive = searchParams.get(DashboardQueryKeys.summaryCards) === title;

  const handleClick = () => {
    const params = new URLSearchParams(searchParams);

    if (isActive) params.delete(DashboardQueryKeys.summaryCards);
    else params.set(DashboardQueryKeys.summaryCards, title);

    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div
      className={cn(
        "border border-gray-200 shadow-none bg-transparent text-black rounded-lg p-4 flex flex-col items-center justify-between min-h-[140px] min-w-[270px] opacity-70 hover:opacity-100 hover:shadow-sm transition-all duration-300 cursor-pointer hover:scale-105",
        isActive &&
          "text-white bg-cyan-700/90 opacity-100 hover:scale-100"
      )}
      onClick={handleClick}
    >
      <div className="w-full flex justify-between items-start">
        <div className="space-y-1">
          <p>{title}</p>
          <p className="font-semibold text-lg">{`مقدار فعلی: ${formatCurrency(
            current,
            "fa-IR"
          )}`}</p>
        </div>
        <div
          className={cn(
            "shadow-none p-1.5 rounded-md m-0 min-w-auto bg-transparent text-black border border-gray-400",
            isActive && "border-white bg-gray-100"
          )}
        >
          <Icon />
        </div>
      </div>

      <p className="text-sm">
        <span
          className={
            diffrenece < 0
              ? isActive
                ? "text-rose-200"
                : "text-rose-500"
              : isActive
              ? "text-green-300"
              : "text-green-500"
          }
        >
          {`${Math.abs(diffrenece).toLocaleString("fa-IR")}%${
            diffrenece < 0 ? "-" : "+"
          } `}
        </span>
        {diffrenece < 0
          ? "نسبت به ماه قبل افزایش قند داشتی"
          : "نسبت به ماه قبل کاهش قند داشتی"}
      </p>
    </div>
  );
};
