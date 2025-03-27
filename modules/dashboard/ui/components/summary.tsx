"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Skeleton } from "@mui/material";

import { valueFormatter } from "@/lib/formatCurrency";

import { BarChartUI } from "@/components/ui/barChartUI";

import { HealthReportCard } from "./healthCard";
import { VisitCard } from "./visitCard";
import { WalletCard } from "./walletCard";

import { healthReportCards } from "@/constants/summary";
import { months } from "@/constants/fakeData";

export const Summary = () => {
  const searchParams = useSearchParams();
  const [isMounted, setIsMounted] = useState(false);

  const activeCard = searchParams.get("tab") ?? "";

  useEffect(() => {
    if (isMounted) return;

    setIsMounted(true);
  }, []);

  return (
    <div className="flex flex-col xl:flex-row items-center justify-center xl:items-start xl:justify-start w-full h-full gap-2 md:gap-0">
      {/* Card Section */}
      <div className="w-full flex flex-col items-center justify-center sm:items-start sm:justify-start sm:flex-row sm:flex-wrap gap-5 max-w-xl">
        <WalletCard />

        <VisitCard />

        {healthReportCards.map((c) => (
          <HealthReportCard
            key={c.id}
            title={c.title}
            current={c.current}
            diffrenece={c.difference}
            icon={c.icon}
          />
        ))}
      </div>

      {/* Chart Display */}
      <div className="w-full h-[350px]">
        {!isMounted ? (
          <BarSkeleton />
        ) : !!activeCard ? (
          <BarChartUI
            dataset={months.map((month, index) => ({
              month,
              price: Math.random() * 1_000_000 + Math.random() * index,
            }))}
            xAxis={[{ scaleType: "band", dataKey: "month" }]}
            yAxis={[
              {
                min: 0,
                max: 1_000_000,
                tickMinStep: 2_000,
                valueFormatter: (v: number) => v.toLocaleString("fa-IR"),
              },
            ]}
            series={[{ dataKey: "price", label: activeCard, valueFormatter }]}
            borderRadius={15}
            resolveSizeBeforeRender
          />
        ) : (
          <BarChartUI
            dataset={months.map((month) => ({
              month,
            }))}
            xAxis={[{ scaleType: "band", dataKey: "month" }]}
            series={[]}
            yAxis={[
              {
                min: 0,
                max: 1_000_000,
                tickMinStep: 2_000,
                valueFormatter: (v: number) => v.toLocaleString("fa-IR"),
              },
            ]}
            slotProps={{
              loadingOverlay: { message: "درحال دریافت اطلاعات..." },
              noDataOverlay: { message: "کارد مورد نظر را انتخاب کنید" },
            }}
          />
        )}
      </div>
    </div>
  );
};

const BarSkeleton = () => (
  <Skeleton variant="rectangular" className="!w-full !h-[350px]" />
);
