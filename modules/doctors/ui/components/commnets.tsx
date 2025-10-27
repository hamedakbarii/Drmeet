"use client";

import { useEffect, useState } from "react";

import { useInView } from "@/hooks/useInView";
import { getDoctorComments } from "@/common/services";

import { AddDoctorComment } from "./addDoctorComment";

import { IGetDoctorCommentsResponse } from "@/common/services/models/IGetDoctorCommentsResponse";
import CommentItem from "./commentItem";

interface CommnetsProps {
  doctorId: number;
  headerTitle?: string;
  headerSubtitle?: string;
}

export const Commnets = ({
  doctorId,
  headerTitle,
  headerSubtitle,
}: CommnetsProps) => {
  const [comments, setComments] = useState<IGetDoctorCommentsResponse | null>(
    null
  );
  const [pageNumber, setPageNumber] = useState(1);
  const [ref, inView] = useInView<HTMLDivElement>({
    threshold: 0.1,
  });

  const getComments = async () => {
    try {
      const data = await getDoctorComments({
        DoctorId: doctorId,
        PageNumber: pageNumber,
        PageSize: 10,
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
    <div ref={ref} className="space-y-4">
      <div className="relative space-y-1 z-0">
        {/* {!userToken && (
          <div className="absolute size-full z-10 bg-white/30 backdrop-blur-xs flex flex-col items-center justify-center gap-10">
            <p className="text-gray-600 text-xl">
              برای ثبت نظر ابتدا باید وارد شوید
            </p>

            <Link href={`/login?redirectUrl=/doctors/${doctorId}`}>
              <ButtonUI
                className="!w-fit !text-base !px-6 !py-1.5"
                color="primary"
                endIcon={<ICONS.AuthCheck />}
              >
                ورود
              </ButtonUI>
            </Link>
          </div>
        )} */}
        {headerTitle && (
          <p className="text-slate-700 font-semibold pr-2">{headerTitle}</p>
        )}
        {headerTitle && <p className="text-gray-400 pr-2">{headerSubtitle}</p>}

        <div className="px-2">
          <AddDoctorComment doctorId={doctorId} revalidateFn={getComments} />
        </div>
      </div>

      <div className="space-y-4">
        <p className="font-semibold text-slate-700">نظرات</p>
        {comments?.list.map((c) => (
          <CommentItem item={c} key={c.comment.id} />
        ))}
      </div>
    </div>
  );
};
