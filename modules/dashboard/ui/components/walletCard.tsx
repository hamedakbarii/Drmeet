"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { cn } from "@/lib/cn";
import { formatCurrency } from "@/lib/formatCurrency";

import { ButtonUI } from "@/components/ui/buttonUI";
import { TooltipUI } from "@/components/ui/TooltipUI";

import { ICONS } from "@/constants/icons";
import { DashboardQueryKey } from "@/constants/queryKeys";

const queryValue = "کیف پول";

export const WalletCard = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isActive =
    searchParams.get(DashboardQueryKey.summaryCards) === queryValue;

  const handleClick = () => {
    const params = new URLSearchParams(searchParams);

    if (isActive) params.delete(DashboardQueryKey.summaryCards);
    else params.set(DashboardQueryKey.summaryCards, queryValue);

    router.replace(`${pathname}?${params.toString()}`);
  };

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
          <p>کیف پول من</p>
          <p className="font-semibold text-lg">
            {`موجودی: ${formatCurrency(86_235, "fa-IR", {
              currency: "IRR",
              style: "currency",
            })}`}
          </p>
        </div>

        <TooltipUI title="شارژ کردن کیف پول">
          <ButtonUI
            // TODO: Add Modal
            onClick={() => {}}
            className={cn(
              "!shadow-none !p-1.5 !rounded-md !m-0 !min-w-auto !bg-transparent hover:!bg-gray-100 !text-black/80 hover:!text-black !border !border-gray-400",
              isActive && "!text-white/80 !border-white"
            )}
          >
            <ICONS.Wallet />
          </ButtonUI>
        </TooltipUI>
      </div>

      <ICONS.BarChart className="size-14" />
    </div>
  );
};
