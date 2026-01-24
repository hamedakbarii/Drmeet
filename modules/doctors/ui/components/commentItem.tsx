import Image from "next/image";

import { ToShamsiDate } from "@/lib/dateTimeHelper";

import { Bar } from "@/common/ui/bar";
import { Stars } from "@/common/ui/stars";

import { IGetDoctorCommentsResponse } from "@/common/services/models/IGetDoctorCommentsResponse";

interface CommentItemProps {
  item: IGetDoctorCommentsResponse["list"][number];
}

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

const CommentItem = ({ item }: CommentItemProps) => {
  return (
    <div className="border border-gray-200 rounded-xl p-5 space-y-4">
      <div className="flex flex-col md:flex-row gap-3">
        {/* CommentInfo */}
        <div className="bg-gray-100 p-4 space-y-2 rounded-sm w-full md:w-2/3">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative size-10">
                <Image
                  fill
                  src={
                    item.comment.picture
                      ? BASE_URL + item.comment.picture
                      : "/images/noProfile.png"
                  }
                  alt={item.comment.name}
                  unoptimized
                />
              </div>

              <div className="!space-y-1">
                <p>{item.comment.name}</p>
                <small>{item.comment.email}</small>
              </div>
            </div>

            <p className="text-sm text-gray-600">
              {ToShamsiDate(item.comment.createAt, "date-time")}
            </p>
          </div>

          <Stars value={item.comment.score} readOnly />

          <div className="!space-y-1">
            <p className="text-base">{`موضوع: ${item.comment.subject}`}</p>
            <p className="text-justify indent-4">{item.comment.text}</p>
          </div>
        </div>
        {/* Polls */}
        <div className="w-full md:w-1/3 space-y-2">
          <div className="space-y-1 w-full">
            <p className="text-sm font-bold">نحوه برخورد</p>
            <Bar value={item.behaviorScore * 10} variant="success" />
          </div>
          <div className="space-y-1 w-full">
            <p className="text-sm font-bold">اقتصادی بودن</p>
            <Bar value={item.economicEfficiencyScore * 10} variant="success" />
          </div>
          <div className="space-y-1 w-full">
            <p className="text-sm font-bold">رضایت از درمان</p>
            <Bar value={item.recoveryScore * 10} variant="success" />
          </div>
          <div className="space-y-1 w-full">
            <p className="text-sm font-bold">کیفیت درمان</p>
            <Bar value={item.treatmentQualityScore * 10} variant="success" />
          </div>
        </div>
      </div>
    </div>
  );
};
export default CommentItem;
