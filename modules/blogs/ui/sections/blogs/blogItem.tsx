import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@mui/material";

import { IGetBlogsResponse } from "@/modules/blogs/services/models/IGetBlogsResponse";

interface BlogItemProps {
  blog: IGetBlogsResponse["list"][number];
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export const BlogItem = ({ blog }: BlogItemProps) => {
  const truncate = (text: string, maxLength: number = 100) => {
    if (!text) return "";

    if (text.length <= maxLength) return text;

    return text.slice(0, maxLength).trim() + "...";
  };

  return (
    <Link
      href={`/blogs/${blog.id}`}
      className="group bg-white rounded-xl overflow-hidden shadow-sm transition-all duration-300 border border-gray-100/80 h-[400px] flex flex-col"
    >
      <div className="flex flex-col">
        <div className="flex items-center gap-1 p-2">
          <div className="relative size-6 rounded-full overflow-hidden ring-2 ring-white shadow-sm flex-shrink-0">
            <Image
              fill
              src={
                blog.author.imagePath
                  ? BASE_URL + blog.author.imagePath
                  : "/images/noProfile.png"
              }
              alt={blog.author.name || "نویسنده"}
              className="object-cover"
              unoptimized
            />
          </div>
          <p className="text-sm font-medium text-gray-400 truncate">
            {blog.author.name}
          </p>
        </div>

        <div className="relative w-full h-48 overflow-hidden bg-gray-100">
          <Image
            fill
            src={
              blog.imagePath ? BASE_URL + blog.imagePath : "/images/noImage.png"
            }
            alt={blog.title || "مقاله"}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
            className="object-cover transition-transform duration-500"
            unoptimized
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col p-4">
        <h3 className="text-base font-bold text-gray-900 line-clamp-1 mb-1.5 group-hover:text-blue-600 transition-colors">
          {blog.title}
        </h3>

        <p className="text-sm text-gray-500 line-clamp-2 flex-1 leading-relaxed text-justify">
          {truncate(blog.summaryText, 50)}
        </p>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
          {blog.tags && (
            <div className="flex items-center gap-1.5 flex-wrap">
              {blog.tags
                .split(",")
                .slice(0, 3)
                .map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2.5 py-1 bg-blue-50/70 text-blue-700 rounded-full hover:bg-blue-100 transition-colors"
                  >
                    {tag.trim()}
                  </span>
                ))}
              {blog.tags.split(",").length > 3 && (
                <span className="text-[11px] text-gray-400">
                  +{blog.tags.split(",").length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export const BlogItemSkeleton = () => (
  <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 h-[400px] flex flex-col">
    <Skeleton variant="rectangular" className="!w-full !h-48" />

    <div className="flex-1 flex flex-col p-4">
      <div className="flex items-center gap-2.5 mb-3">
        <Skeleton variant="circular" className="!size-8 !flex-shrink-0" />
        <Skeleton variant="rectangular" className="!w-32 !h-4 !rounded" />
      </div>

      <Skeleton
        variant="rectangular"
        className="!w-full !h-6 !rounded mb-1.5"
      />
      <Skeleton variant="rectangular" className="!w-full !h-4 !rounded" />
      <Skeleton variant="rectangular" className="!w-2/3 !h-4 !rounded" />

      <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-gray-100">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton
            key={index}
            variant="rectangular"
            className="!w-14 !h-6 !rounded-full"
          />
        ))}
      </div>
    </div>
  </div>
);
