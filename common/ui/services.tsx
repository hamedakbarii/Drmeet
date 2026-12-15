"use client";

import { useEffect } from "react";
import { PopoverCol } from "./popoverCol";

interface CenterServicesProps {
  services: string[];
}

const MAX_SERVICES_CHARACTERS = 20;

export const Services = ({ services }: CenterServicesProps) => {
  if (!services || services.length === 0) {
    return <p className="text-slate-500 text-sm">خدماتی ثبت نشده است</p>;
  }



  return (
    <div className="max-h-[300px] overflow-y-auto p-2">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
        {services.map((s, index) => (
          <PopoverCol
            key={index}
            className="bg-sky-600 text-gray-50 text-sm rounded-lg min-w-[100px] text-center px-4 py-2 hover:bg-sky-700 transition-colors"
            title={s}
            maxLengthValue={MAX_SERVICES_CHARACTERS}
          />
        ))}
      </div>
    </div>
  );
};
