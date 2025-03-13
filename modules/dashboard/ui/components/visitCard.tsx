"use client";

import { cn } from "@/lib/cn";
import { formatCurrency } from "@/lib/formatCurrency";

import { ICONS } from "@/constants/icons";

interface VisitCardProps {
  isActive: boolean;
  handleClick: () => void;
}

export const VisitCard = ({ isActive, handleClick }: VisitCardProps) => {
  return (
    <div
      className={cn(
        "border border-gray-200 shadow-none bg-transparent text-black rounded-lg p-4 flex flex-col items-center justify-between min-h-[180px] min-w-[270px] opacity-70 hover:opacity-100 hover:shadow-sm transition-all duration-300 cursor-pointer hover:scale-105",
        isActive && "text-white bg-black/90 opacity-100 hover:scale-100"
      )}
      onClick={handleClick}
    >
      <div className="w-full flex justify-between items-start">
        <div className="space-y-1">
          <p>تاریخچه ویزیت</p>
          <p className="font-semibold text-lg">
            {`تعداد: ${formatCurrency(10, "fa-IR")}`}
          </p>
        </div>
        <div
          className={cn(
            "shadow-none p-1.5 rounded-md m-0 min-w-auto bg-transparent text-black border border-gray-400",
            isActive && "border-white bg-gray-100"
          )}
        >
          <ICONS.History />
        </div>
      </div>

      <ICONS.BarChart className="size-14" />
    </div>
  );
};
