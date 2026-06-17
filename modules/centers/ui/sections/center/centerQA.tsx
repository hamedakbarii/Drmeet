"use client";

import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Skeleton,
} from "@mui/material";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { useInView } from "@/hooks/useInView";
import { getQA } from "@/modules/dashboard/services";

import { IPaginationUI } from "@/common/ui/IPaginationUI";
import { IPagiationUISkeleton } from "@/common/ui/IPaginationUI";
import { ICONS } from "@/constants/icons";
import { IGetQAResponse } from "@/modules/dashboard/services/models/IGetQAResponse";
import { cn } from "@/lib/cn";

interface CenterQAProps {
  centerId: number;
}

const PAGE_SIZE = 10;

export const CenterQA = ({ centerId }: CenterQAProps) => {
  const [qaList, setQAList] = useState<IGetQAResponse | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);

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

  const handleAccordionChange = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (isPending) {
    return (
      <div ref={ref} className="space-y-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <QASkeleton key={index} />
        ))}
        <IPagiationUISkeleton />
      </div>
    );
  }

  // if (!qaList || qaList.list.length === 0) {
  //   return (
  //     <div className="text-center py-12">
  //       <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
  //         {/* <ICONS.Help className="w-10 h-10 text-gray-400" /> */}
  //       </div>
  //       <p className="text-gray-500 font-medium">سوالی ثبت نشده است</p>
  //       <p className="text-sm text-gray-400">هنوز سوالی برای این مرکز ثبت نشده است</p>
  //     </div>
  //   );
  // }

  return (
    <div ref={ref} className="space-y-4">
      {/* QA List */}
      <div className="space-y-3">
        {qaList?.list.map((qa, index) => (
          <div
            key={qa.id}
            className={cn(
              "group rounded-2xl border transition-all duration-300 overflow-hidden",
              expandedId === qa.id
                ? "border-blue-200 shadow-lg shadow-blue-100/50 bg-gradient-to-br from-blue-50/50 to-white"
                : "border-gray-200 hover:border-blue-200 hover:shadow-md bg-white"
            )}
          >
            {/* Question */}
            <button
              onClick={() => handleAccordionChange(qa.id)}
              className="w-full flex items-center justify-between gap-4 p-5 text-right"
            >
              <div className="flex items-center gap-3 flex-1">
                <span className={cn(
                  "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300",
                  expandedId === qa.id
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                    : "bg-gray-100 text-gray-500 group-hover:bg-blue-100 group-hover:text-blue-600"
                )}>
                  {index + 1}
                </span>
                <span className={cn(
                  "text-base font-medium transition-colors duration-300 flex-1 text-right",
                  expandedId === qa.id
                    ? "text-blue-700"
                    : "text-gray-700 group-hover:text-blue-600"
                )}>
                  {qa.question}
                </span>
              </div>
              <div className={cn(
                "flex-shrink-0 transition-all duration-300",
                expandedId === qa.id
                  ? "rotate-180 text-blue-600"
                  : "text-gray-400 group-hover:text-blue-600"
              )}>
                <ICONS.ChevronDown className="w-5 h-5" />
              </div>
            </button>

            {/* Answer */}
            <div className={cn(
              "transition-all duration-300 overflow-hidden",
              expandedId === qa.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            )}>
              <div className="px-5 pb-5 pt-0 border-t border-gray-100">
                <div className="flex items-start gap-3 pt-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <ICONS.Check className="w-3 h-3 text-green-600" />
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {qa.text}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {qaList?.pagination && qaList.pagination.totalCount > PAGE_SIZE && (
        <div className="pt-4 border-t border-gray-100">
          <IPaginationUI
            className="relative"
            searchParams={false}
            onChange={(pn, ps) => getQAList({ pn, ps })}
            pagination={qaList.pagination}
          />
        </div>
      )}
    </div>
  );
};

const QASkeleton = () => (
  <div className="bg-white rounded-2xl border border-gray-200 p-5">
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 flex-1">
        <Skeleton variant="circular" className="!w-8 !h-8 !rounded-full" />
        <Skeleton variant="text" className="!w-full !h-6" />
      </div>
      <Skeleton variant="circular" className="!w-5 !h-5 !rounded-full" />
    </div>
  </div>
);