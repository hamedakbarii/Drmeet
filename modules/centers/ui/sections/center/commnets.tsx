"use client";

import { useEffect, useState } from "react";

import { useInView } from "@/hooks/useInView";
import { getCenterComments } from "@/common/services";
import { IPaginationUI } from "@/common/ui/IPaginationUI";

import CommentItem from "./commentItem";
import { AddCenterComment } from "./addCenterComment";

import { IGetCenterCommentsResponse } from "@/common/services/models/IGetCenterCommentsResponse";

interface CommnetsProps {
  centerId: number;
  headerTitle?: string;
  headerSubtitle?: string;
}

export const Commnets = ({
  centerId,
  headerTitle,
  headerSubtitle,
}: CommnetsProps) => {
  const [comments, setComments] = useState<IGetCenterCommentsResponse | null>(
    null,
  );
  const [ref, inView] = useInView<HTMLDivElement>({
    threshold: 0.1,
  });

  const getComments = async (pn?: number, ps?: number) => {
    try {
      const data = await getCenterComments({
        CenterId: centerId,
        PageNumber: pn ?? 1,
        PageSize: ps ?? 10,
      });
      if (!data) return;

      setComments(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTORS_COMMENTS", error);
    }
  };

  useEffect(() => {
    if (inView && !comments) {
      getComments();
    }
  }, [inView, comments]);

  return (
    <div className="space-y-4 mt-20">
      <div className="relative space-y-1 z-0">
        {headerTitle && (
          <p className="text-slate-700 font-semibold pr-2">{headerTitle}</p>
        )}
        {headerTitle && <p className="text-gray-400 pr-2">{headerSubtitle}</p>}

        <div className="px-2">
          <AddCenterComment centerId={centerId} revalidateFn={getComments} />
        </div>
      </div>

      <div className="space-y-4">
        <p className="font-semibold text-slate-700">نظرات</p>
        {comments?.list && comments.list.length > 0 ? (
          comments.list.map((c, index) => <CommentItem item={c} key={index} />)
        ) : (
          <span className="text-gray-500 text-sm">- نظری ثبت نشده است!</span>
        )}

        <IPaginationUI
          className="relative"
          searchParams={false}
          onChange={(pn, ps) => getComments(pn, ps)}
          pagination={comments?.pagination}
        />
      </div>
    </div>
  );
};
