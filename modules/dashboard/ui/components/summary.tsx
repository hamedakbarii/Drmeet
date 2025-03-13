"use client";

import { valueFormatter } from "@/lib/formatCurrency";

import { BarChartUI } from "@/components/ui/barChartUI";

import { useCardContext } from "../sections/profileSection/context";
import { HealthReportCard } from "./healthCard";
import { VisitCard } from "./visitCard";
import { WalletCard } from "./walletCard";

import { healthReportCards } from "@/constants/summary";
import { months } from "@/constants/fakeData";

export const Summary = () => {
  const {
    state: { activeCard },
    handlers: { setActiveCard },
  } = useCardContext();

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center lg:items-start lg:justify-start w-full h-full">
      {/* Card Section */}
      <div className="flex flex-row flex-wrap gap-5 max-w-xl">
        <WalletCard
          isActive={activeCard === "walletHistory"}
          handleClick={() => setActiveCard("walletHistory")}
        />
        <VisitCard
          isActive={activeCard === "visitHistory"}
          handleClick={() => setActiveCard("visitHistory")}
        />
        {healthReportCards.map((c) => (
          <HealthReportCard
            key={c.id}
            title={c.title}
            current={c.current}
            diffrenece={c.difference}
            isActive={activeCard === c.name}
            handleClick={() => setActiveCard(c.name)}
            icon={c.icon}
          />
        ))}
      </div>
      {/* Chart Display */}

      <div className="w-full h-[350px]">
        <BarChartUI
          dataset={months.map((month, index) => ({
            month,
            price: Math.random() * 10_000 + Math.random() * index,
          }))}
          xAxis={[{ scaleType: "band", dataKey: "month" }]}
          series={[{ dataKey: "price", label: activeCard, valueFormatter }]}
          // width={500}
          // height={400}
          borderRadius={15}
          resolveSizeBeforeRender
        />
      </div>
    </div>
  );
};
