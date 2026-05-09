"use client";

import { CenterItem } from "./centerItem";

import { ICONS } from "@/constants/icons";
import { IGetCenterResponse } from "@/common/services/models/IGetCenterResponse";

interface CentersProps {
  centers?: IGetCenterResponse["list"];
}

export const Centers = ({ centers }: CentersProps) => {
  console.log("--centers:", centers);

  if (!centers) return;

  if (centers.length === 0)
    return (
      <div className="w-full flex items-center justify-center h-[80vh]">
        <p className="text-2xl text-gray-700">مرکز مورد نظر یافت نشد</p>
        <ICONS.Sad className="size-8 text-gray-50 fill-amber-500 mx-1" />
      </div>
    );

  return (
    <div className="w-full h-[78vh] sm:h-[80vh] overflow-y-auto space-y-2 flex flex-wrap sm:justify-center xl:justify-start gap-5">
      {centers.map((c) => (
        <CenterItem key={c.id} center={c} />
      ))}
    </div>
  );
};
