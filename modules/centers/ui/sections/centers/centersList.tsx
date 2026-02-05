"use client";

import { useEffect, useState } from "react";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { getCenters } from "@/common/services";

import { IPagiationUISkeleton, IPaginationUI } from "@/common/ui/IPaginationUI";

import { Centers } from "./centers";
import { CenterItemSkeleton } from "./centerItem";

import { IGetCenterResponse } from "@/common/services/models/IGetCenterResponse";
import { ICenterPageSearchParams } from "@/app/(pages)/centers/page";

interface CentersListProps {
  searchParams: ICenterPageSearchParams;
}

export const CentersList = ({ searchParams }: CentersListProps) => {
  const { q, page, pageSize, centerType, insuranceId, cityId, provinceId } =
    searchParams;
  const [centersList, setCentersList] = useState<IGetCenterResponse | null>(
    null
  );

  const { isPending, onSubmit: getCentersData } = useAbortableCall<void>(
    async ({ signal }) => {
      const data = await getCenters(
        {
          Q: q,
          InsuranceId: insuranceId ? +insuranceId : undefined,
          ProvinceId: provinceId ? +provinceId : undefined,
          CityId: cityId ? +cityId : undefined,
          CenterType: centerType,
          PageNumber: page ? +page : 1,
          PageSize: pageSize ? +pageSize : 10,
        },
        { signal }
      );
      if (!data) return;

      setCentersList(data);
    }
  );

  useEffect(() => {
    getCentersData();
  }, [searchParams]);

  if (isPending)
    return (
      <div className="w-full h-[82vh] sm:h-[85vh] overflow-y-auto space-y-2 flex flex-wrap sm:justify-center xl:justify-start gap-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <CenterItemSkeleton key={index} />
        ))}
        <CenterItemSkeleton />
        <div className="w-full col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-2 xl:grid-cols-3">
          <IPagiationUISkeleton />
        </div>
      </div>
    );

  return (
    <>
      <Centers centers={centersList?.list} />
      <IPaginationUI pagination={centersList?.pagination} />
    </>
  );
};
