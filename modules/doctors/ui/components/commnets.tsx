import Image from "next/image";

import { wait } from "@/lib/wait";

import { CommentAction } from "./commentAction";
import { AddComment } from "./addComment";

import { doctorComments } from "@/constants/fakeData";
import { ICONS } from "@/constants/icons";

interface CommnetsProps {
  id: string;
  headerTitle?: string;
  headerSubtitle?: string;
}

export const Commnets = ({
  id,
  headerTitle,
  headerSubtitle,
}: CommnetsProps) => {
  const commnets = doctorComments.filter((c) => c.doctorId === +id);

  const handleAddComment = async () => {
    "use server";
    await wait(2000);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        {headerTitle && (
          <p className="text-slate-700 font-semibold">{headerTitle}</p>
        )}
        {headerTitle && <p className="text-gray-400">{headerSubtitle}</p>}

        <AddComment
          inputFieldLabel="نظر"
          submitLabel="ارسال نظر"
          multiline
          rows={3}
          apiCall={handleAddComment}
        />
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
