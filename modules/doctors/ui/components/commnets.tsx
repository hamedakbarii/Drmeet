import Link from "next/link";
import Image from "next/image";

import { getLoggedInUserServer } from "@/app/_actions/getLoggedInUserServer";

import { ButtonUI } from "@/common/ui/buttonUI";

import { CommentAction } from "./commentAction";
import { AddDoctorComment } from "./addDoctorComment";

import { doctorComments } from "@/constants/fakeData";
import { ICONS } from "@/constants/icons";

interface CommnetsProps {
  doctorId: string;
  headerTitle?: string;
  headerSubtitle?: string;
}

export const Commnets = async ({
  doctorId,
  headerTitle,
  headerSubtitle,
}: CommnetsProps) => {
  const userToken = await getLoggedInUserServer();
  const commnets = doctorComments.filter((c) => c.doctorId === +doctorId);

  return (
    <div className="space-y-4">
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
          <AddDoctorComment doctorId={doctorId} />
        </div>
      </div>

      <div className="space-y-4">
        {commnets.map((c) => (
          <div
            key={c.id}
            className="rounded-xl bg-gray-100 text-gray-600 text-justify px-7 py-5 space-y-4"
          >
            <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-0">
              <div className="flex gap-2">
                <Image
                  src={c.user.picture}
                  alt="userPic"
                  width={40}
                  height={40}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
                />
                <div className="text-sm">
                  <p className="text-slate-700">{`${c.user.firstName} ${c.user.lastName}`}</p>
                  <p className="text-gray-400">
                    {new Date(c.createDate).toLocaleDateString("fa-IR")}
                  </p>
                </div>
              </div>

              {c.isPositive ? (
                <p className="text-base text-green-600">
                  <ICONS.ThumbsUp className="size-4 inline-block ml-1" />
                  پزشک را توضیه میکنم
                </p>
              ) : (
                <p className="text-base text-rose-600">
                  <ICONS.ThumbsDown className="size-4 inline-block ml-1" />
                  پزشک را توصیه نمیکنم
                </p>
              )}
            </div>
            <p className="text-justify text-slate-700">{c.comment}</p>
            <CommentAction commentId={c.id} isLiked={c.isLiked} user={c.user} />
          </div>
        ))}
      </div>
    </div>
  );
};
