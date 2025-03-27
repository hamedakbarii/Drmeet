"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { cn } from "@/lib/cn";
import { formatCurrency } from "@/lib/formatCurrency";

import { WalletChargeModal } from "./WalletChargeModal";

import { DashboardQueryKeys } from "@/constants/queryKeys";
import { ICONS } from "@/constants/icons";

const queryValue = "کیف پول";

export const WalletCard = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isActive =
    searchParams.get(DashboardQueryKeys.summaryCards) === queryValue;

  const handleClick = () => {
    const params = new URLSearchParams(searchParams);

    if (isActive) params.delete(DashboardQueryKeys.summaryCards);
    else params.set(DashboardQueryKeys.summaryCards, queryValue);

    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div
      className={cn(
        "border border-gray-200 shadow-none bg-transparent text-black rounded-lg p-4 flex flex-col items-center justify-between min-h-[180px] min-w-[270px] opacity-70 hover:opacity-100 hover:shadow-sm transition-all duration-300 cursor-pointer hover:scale-105",
        isActive && "text-white bg-cyan-700/90 opacity-100 hover:scale-100"
      )}
      onClick={handleClick}
    >
      <div className="w-full flex justify-between items-start">
        <div className="space-y-1">
          <p>کیف پول من</p>
          <p className="font-semibold text-lg">
            {`موجودی: ${formatCurrency(86_235, "fa-IR", {
              currency: "IRR",
              style: "currency",
            })}`}
          </p>
        </div>

        <WalletChargeModal isActive={isActive} />
      </div>

      <ICONS.BarChart className="size-14" />
    </div>
  );
};
