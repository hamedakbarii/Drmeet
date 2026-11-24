"use client";

import { useCallback, useEffect, useState } from "react";
import { Skeleton } from "@mui/material";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { useInView } from "@/hooks/useInView";
import { getQA } from "@/modules/dashboard/services";

import { IPaginationUI, IPagiationUISkeleton } from "@/common/ui/IPaginationUI";
import { ICONS } from "@/constants/icons";
import { IGetQAResponse } from "@/modules/dashboard/services/models/IGetQAResponse";
import { cn } from "@/lib/cn";
import Image from "next/image";

interface CenterQAProps {
  centerId: number;
}

const PAGE_SIZE = 10;

export const CenterQA = ({ centerId }: CenterQAProps) => {
  const [qaList, setQAList] = useState<IGetQAResponse | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [hasError, setHasError] = useState(false);

  const { isPending, onSubmit: getQAList } = useAbortableCall(
    async (values: { pn?: number; ps?: number }, { signal }) => {
      const data = await getQA(
        {
          CenterId: centerId,
          PageNumber: values.pn,
          PageSize: values.ps,
        },
        { signal },
      );

      return data ?? null;
    },
    (result) => {
      setQAList(result);
      setHasError(false);
      setExpandedId(null);
    },
  );

  const [ref, inView] = useInView<HTMLDivElement>({
    threshold: 0.1,
  });

  // Reset data when center changes
  useEffect(() => {
    setQAList(null);
    setExpandedId(null);
    setHasError(false);
  }, [centerId]);

  // Fetch data when section enters viewport
  useEffect(() => {
    if (inView && !qaList && !isPending && !hasError && centerId) {
      getQAList({
        pn: 1,
        ps: PAGE_SIZE,
      });
    }
  }, [inView, qaList, isPending, hasError, centerId, getQAList]);

  const handleAccordionChange = useCallback((id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  }, []);

  const handleRetry = () => {
    setHasError(false);
    getQAList({
      pn: 1,
      ps: PAGE_SIZE,
    });
  };

  return (
    <section ref={ref} className="container mx-auto px-4 py-16 md:py-20">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />

        <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
          سوالات متداول
        </h2>
      </div>

      {/* Main Content */}
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-8 lg:gap-12">
        {/* Questions */}
        <div className="w-full lg:w-3/5 xl:w-[60%]">
          <div className="bg-white rounded-2xl md:rounded-3xl p-4 md:p-6 lg:p-8 border border-slate-100 shadow-lg">
            {/* Loading */}
            {isPending && (
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, index) => (
                  <QASkeleton key={index} />
                ))}

                <IPagiationUISkeleton />
              </div>
            )}

            {/* Error */}
            {!isPending && hasError && (
              <div className="text-center py-12">
                <p className="text-red-500 mb-4">
                  دریافت سوالات با خطا مواجه شد.
                </p>

                <button
                  type="button"
                  onClick={handleRetry}
                  className="px-5 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                >
                  تلاش مجدد
                </button>
              </div>
            )}

            {/* Empty State */}
            {!isPending &&
              !hasError &&
              qaList &&
              (!qaList.list || qaList.list.length === 0) && (
                <div className="text-center py-12 text-slate-400">
                  سوالی برای نمایش وجود ندارد.
                </div>
              )}

            {/* QA List */}
            {!isPending && !hasError && (
              <div className="space-y-4">
                {qaList?.list?.map((qa, index) => {
                  const isExpanded = expandedId === qa.id;

                  return (
                    <div
                      key={qa.id}
                      className={cn(
                        "group rounded-2xl border transition-all duration-300 overflow-hidden",
                        isExpanded
                          ? "border-blue-200 shadow-lg shadow-blue-100/50 bg-gradient-to-br from-blue-50/50 to-white"
                          : "border-gray-200 hover:border-blue-200 hover:shadow-md bg-white",
                      )}
                    >
                      {/* Question */}
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={`qa-answer-${qa.id}`}
                        onClick={() => handleAccordionChange(qa.id)}
                        className="w-full flex items-center justify-between gap-4 p-4 md:p-5 text-right"
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <span
                            className={cn(
                              "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300",
                              isExpanded
                                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                                : "bg-gray-100 text-gray-500 group-hover:bg-blue-100 group-hover:text-blue-600",
                            )}
                          >
                            {index + 1}
                          </span>

                          <span
                            className={cn(
                              "text-sm md:text-base font-medium transition-colors duration-300 flex-1 text-right",
                              isExpanded
                                ? "text-blue-700"
                                : "text-gray-700 group-hover:text-blue-600",
                            )}
                          >
                            {qa.question}
                          </span>
                        </div>

                        <div
                          className={cn(
                            "flex-shrink-0 transition-all duration-300",
                            isExpanded
                              ? "rotate-180 text-blue-600"
                              : "text-gray-400 group-hover:text-blue-600",
                          )}
                        >
                          <ICONS.ChevronDown className="w-5 h-5" />
                        </div>
                      </button>

                      {/* Answer */}
                      <div
                        id={`qa-answer-${qa.id}`}
                        aria-hidden={!isExpanded}
                        className={cn(
                          "grid transition-all duration-300 ease-in-out",
                          isExpanded
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <div className="overflow-hidden">
                          <div className="px-4 md:px-5 pb-5 pt-0 border-t border-gray-100">
                            <div className="flex items-start gap-3 pt-4">
                              <div className="flex-shrink-0 mt-1">
                                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                                  <ICONS.Check className="w-3 h-3 text-green-600" />
                                </div>
                              </div>

                              <p className="text-gray-600 text-sm leading-7 text-justify">
                                {qa.text}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {!isPending &&
              !hasError &&
              qaList?.pagination &&
              qaList.pagination.totalCount > PAGE_SIZE && (
                <div className="pt-5 mt-5 border-t border-gray-100">
                  <IPaginationUI
                    className="relative"
                    searchParams={false}
                    onChange={(pn, ps) => {
                      setExpandedId(null);
                      getQAList({ pn, ps });
                    }}
                    pagination={qaList.pagination}
                  />
                </div>
              )}
          </div>
        </div>

        {/* Image */}
        <div className="w-full lg:w-2/5 xl:w-[35%] flex justify-center lg:justify-end">
          <div className="relative w-48 sm:w-56 md:w-72 lg:w-full max-w-[400px] aspect-square">
            <div className="relative w-48 sm:w-56 md:w-72 lg:w-full max-w-[400px] aspect-square">
              <Image
                src="/images/2121.png"
                alt="سوالات متداول"
                fill
                priority={false}
                sizes="(max-width: 640px) 192px, (max-width: 768px) 224px, (max-width: 1024px) 288px, 400px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Skeleton Component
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
