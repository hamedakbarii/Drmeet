"use client";

import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Skeleton,
  Typography,
} from "@mui/material";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { useInView } from "@/hooks/useInView";
import { getQA } from "@/modules/dashboard/services";

import { IPaginationUI } from "@/common/ui/IPaginationUI";

import { IPagiationUISkeleton } from "@/common/ui/IPaginationUI";
import { ICONS } from "@/constants/icons";
import { IGetQAResponse } from "@/modules/dashboard/services/models/IGetQAResponse";

interface CenterQAProps {
  centerId: number;
}

const PAGE_SIZE = 10;

export const CenterQA = ({ centerId }: CenterQAProps) => {
  const [qaList, setQAList] = useState<IGetQAResponse | null>(null);

  const { isPending, onSubmit: getQAList } = useAbortableCall(
    async (values: { pn?: number; ps?: number }, { signal }) => {
      const data = await getQA(
        {
          CenterId: centerId,
          PageNumber: values.pn,
          PageSize: values.ps,
        },
        { signal }
      );
      if (!data) return null;

      return data;
    },
    (result) => setQAList(result)
  );

  const [ref, inView] = useInView<HTMLDivElement>({
    threshold: 0.1,
  });
  useEffect(() => {
    if (inView && !qaList) {
      getQAList({
        pn: 1,
        ps: PAGE_SIZE,
      });
    }
  }, [inView, qaList]);

  return (
    <div ref={ref} className="space-y-4">
      {isPending ? (
        <>
          {Array.from({ length: 5 }).map((_, index) => (
            <QASkeleton key={index} />
          ))}
          <IPagiationUISkeleton />
        </>
      ) : (
        qaList?.list.map((qa) => (
          <Accordion key={qa.id} className="!shadow-sm !border-none">
            <AccordionSummary expandIcon={<ICONS.ChevronDown />}>
              <Typography component="span" className="font-semibold">
                {qa.question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails className="space-y-3">
              <div className="flex items-center gap-2">
                <ICONS.Minus className="size-4 text-gray-500" />
                <p className="text-gray-600 text-sm">{qa.text}</p>
              </div>
            </AccordionDetails>
          </Accordion>
        ))
      )}
      <IPaginationUI
        className="relative"
        searchParams={false}
        onChange={(pn, ps) => getQAList({ pn, ps })}
        pagination={qaList?.pagination}
      />
    </div>
  );
};

const QASkeleton = () => (
  <div className="space-y-4">
    <Skeleton variant="rectangular" className="!w-full !h-14 !rounded-sm" />
  </div>
);
