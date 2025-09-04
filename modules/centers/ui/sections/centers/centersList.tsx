"use client";

import { useEffect, useState } from "react";

import { useAbortableSubmit } from "@/hooks/useAbortableSumbit";
import { getCenters } from "@/common/services";

import { IPaginationUI } from "@/common/ui/IPaginationUI";

import { Centers } from "./centers";
import { CenterItemSkeleton } from "./centerItem";
import { IPagiationUISkeleton } from "@/common/ui/IPaginationUI";

import { IGetCenterResponse } from "@/common/services/models/IGetCenterResponse";

interface CentersListProps {
  searchParams: {
    q?: string;
    page?: string;
    pageSize?: string;
  };
}

export const CentersList = ({ searchParams }: CentersListProps) => {
  const { q, page, pageSize } = searchParams;
  const [centersList, setCentersList] = useState<IGetCenterResponse | null>(
    null
  );

  const { onSubmit: getCentersData, isPending } = useAbortableSubmit(
    async ({ signal }: { signal?: AbortSignal }) => {
      const res = await getCenters(
        {
          Q: q,
          PageNumber: page ? +page : 1,
          PageSize: pageSize ? +pageSize : 10,
        },
        { signal }
      );
      if (!res || !res.data) return;

      setCentersList(res.data);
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
