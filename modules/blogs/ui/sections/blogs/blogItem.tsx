import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@mui/material";

import { ButtonUI } from "@/common/ui/buttonUI";

import { IGetBlogsResponse } from "@/modules/blogs/services/models/IGetBlogsResponse";

interface BlogItemProps {
  blog: IGetBlogsResponse["list"][number];
}

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const BlogItem = ({ blog }: BlogItemProps) => {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm w-full h-fit max-w-xs sm:max-w-sm mx-auto sm:mx-0">
      <div className="relative w-full h-58">
        <Image
          fill
          src={
            blog.imagePath ? BASE_URL + blog.imagePath : "/images/noImage.png"
          }
          alt={blog.text || ""}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          unoptimized
        />
      </div>
      <div className="space-y-2 p-3">
        <p className="text-lg md:text-2xl">{blog.title || "Test"}</p>
        <p className="text-base md:text-sm line-clamp-1 text-justify">
          {blog.summaryText}
        </p>
      </div>

      <div className="flex items-end justify-between p-3 pt-0">
        {blog.tags && (
          <div className="!space-y-1">
            <p className="text-sm">برچسب‌ها :</p>
            <div className="flex items-center gap-1.5">
              {blog.tags.split(",").map((tag) => (
                <span
                  key={tag}
                  className="text-xs p-1.5 bg-blue-50 text-gray-600 shadow-sm rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex">
          <div className="relative size-10 rounded-full overflow-hidden">
            <Image
              fill
              src={
                blog.author.imagePath
                  ? BASE_URL + blog.author.imagePath
                  : "/images/noProfile.png"
              }
              alt="AuthorProfile"
              unoptimized
            />
          </div>

          {/* <p className="text-gray-600 mr-3">{blog.author.fullName}</p> */}
        </div>
      </div>
      <hr className="text-gray-200" />

      <div className="flex items-center justify-end p-2">
        <Link href={`/blogs/${blog.id}`}>
          <ButtonUI color="primary">ادامه مطلب</ButtonUI>
        </Link>
      </div>
    </div>
  );
};

export const BlogItemSkeleton = () => (
  <div className="rounded-lg overflow-hidden shadow-lg w-full max-w-xs sm:max-w-sm">
    <Skeleton variant="rectangular" className="!w-full !h-58" />

    <div className="space-y-2 p-3">
      <Skeleton variant="rectangular" className="!w-24 !h-7 !rounded-sm" />
      <div className="!space-y-1">
        <Skeleton variant="rectangular" className="!w-full !h-5 !rounded-sm" />
        <Skeleton variant="rectangular" className="!w-full !h-5 !rounded-sm" />
        <Skeleton variant="rectangular" className="!w-full !h-5 !rounded-sm" />
      </div>
    </div>

    <div className="flex items-end justify-between p-3 pt-0">
      <div className="!space-y-1">
        <Skeleton variant="rectangular" className="!w-12 !h-5 !rounded-sm" />
        <div className="flex items-center gap-1.5">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton
              key={index}
              variant="rectangular"
              className="!w-14 !h-6 !rounded-sm"
            />
          ))}
        </div>
      </div>

      <Skeleton variant="circular" className="!size-10" />
    </div>

    <hr className="text-gray-200" />

    <div className="flex items-center justify-end p-2">
      <Skeleton variant="rectangular" className="!w-20 !h-7 !rounded-sm" />
    </div>
  </div>
);
