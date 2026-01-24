"use client";

import Image from "next/image";

import { ToShamsiDate } from "@/lib/dateTimeHelper";

import { Stars } from "@/common/ui/stars";

import { IGetBlogCommentsResponse } from "@/common/services/models/IGetBlogCommentsResponse";

interface CommentItemProps {
  item: IGetBlogCommentsResponse["list"][number];
}

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

const CommentItem = ({ item }: CommentItemProps) => {
  return (
    <div className="border border-gray-200 rounded-xl p-5 space-y-4">
      <div className="flex flex-col md:flex-row gap-3">
        {/* CommentInfo */}
        <div className="bg-gray-100 p-4 space-y-2 rounded-sm w-full">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative size-10">
                <Image
                  fill
                  src={
                    item.picture
                      ? BASE_URL + item.picture
                      : "/images/noProfile.png"
                  }
                  alt={item.authorName}
                  unoptimized
                />
              </div>

              <div className="!space-y-1">
                <p>{item.authorName}</p>
                <small>{item.email}</small>
              </div>
            </div>

            <p className="text-sm text-gray-600">
              {ToShamsiDate(item.createAt || new Date(), "date-time")}
            </p>
          </div>

          <Stars value={item.score} readOnly />

          <div className="!space-y-1">
            <p className="text-base">{`موضوع: ${item.subject}`}</p>
            <p className="text-justify indent-4">{item.text}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CommentItem;
