"use client";

import { useState } from "react";

import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { PopoverCol } from "./popoverCol";

interface CenterServicesProps {
  services: string[];
}

const MAX_DISPLAY_SERVICES = 15;
const MAX_SERVICES_CHARACTERS = 20;

export const Services = ({ services }: CenterServicesProps) => {
  const [visibleCount, setVisibleCount] = useState(MAX_DISPLAY_SERVICES);

  const hasMore = visibleCount < (services.length ?? 0);

  const handleLoadMore = () => {
    if (!hasMore) {
      scrollTo({
        top: 250,
        behavior: "smooth",
      });

      return setVisibleCount(MAX_DISPLAY_SERVICES);
    }

    const newValue = visibleCount + 2 * MAX_DISPLAY_SERVICES;

    if (newValue > services.length) return setVisibleCount(services.length);

    return setVisibleCount(newValue);
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 items-center justify-center gap-2 relative">
      {services
        .slice(0, hasMore ? visibleCount : services.length)
        .map((s, index) => (
          <PopoverCol
            key={index}
            className="bg-sky-600 text-gray-50 text-sm rounded-lg min-w-[100px] text-center px-4 py-2"
            title={s}
            maxLengthValue={MAX_SERVICES_CHARACTERS}
          />
        ))}
      {hasMore &&
        services
          .slice(MAX_DISPLAY_SERVICES, 2 * MAX_DISPLAY_SERVICES)
          .map((s, index) => (
            <p
              key={index}
              className="bg-sky-600/20 text-gray-50 text-sm rounded-lg min-w-[100px] text-center px-4 py-2"
            >
              {`${s.slice(0, MAX_SERVICES_CHARACTERS)}...`}
            </p>
          ))}
      {services.length > MAX_DISPLAY_SERVICES && (
        <div
          className={cn(
            "absolute -bottom-1 w-full flex justify-center bg-white/10 backdrop-blur-xs py-1 rounded border border-white/20 shadow-inner",
            !hasMore &&
              "relative bottom-0 col-span-2 md:col-span-3 lg:col-span-4 xl:col-span-5  border-0 shadow-none",
          )}
        >
          <ButtonUI onClick={handleLoadMore} className="!px-2 !py-1">
            {hasMore ? "بیشتر" : "کمتر"}
          </ButtonUI>
        </div>
      )}
    </div>
  );
};
