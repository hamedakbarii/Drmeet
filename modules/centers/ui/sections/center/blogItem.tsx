import Image from "next/image";
import Link from "next/link";

import { toPersianDigits, ToShamsiDate } from "@/lib/dateTimeHelper";

import { IGetCenterBlogsResponse } from "@/common/services/models/IGetCenterBlogsResponse";
import { ICONS } from "@/constants/icons";

interface BlogItemProps {
  blog: IGetCenterBlogsResponse["list"][number];
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export const BlogItem = ({ blog }: BlogItemProps) => {
  const tags = (blog.tags || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const categoryTitle =
    typeof blog.blogCategory === "string"
      ? blog.blogCategory
      : blog.blogCategory?.title;

  return (
    <Link
      href={`/blogs/${blog.id}`}
      className="group relative flex flex-col justify-start items-start gap-2 bg-gray-50 rounded-xl shadow-md w-[350px] min-h-[420px] transition-all duration-300 overflow-hidden"
    >
      <div className="relative w-full h-44 overflow-hidden rounded-t-xl transition-all duration-500 group-hover:scale-105">
        <Image
          loading="eager"
          priority
          src={
            blog.imagePath ? BASE_URL + blog.imagePath : "/images/noPhoto.png"
          }
          alt={blog.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          className="object-cover"
          unoptimized
        />
      </div>

      <div
        dir="rtl"
        className="w-full flex flex-col items-start justify-start gap-2 px-3 pb-10"
      >
        <div className="w-full flex items-start justify-between gap-2">
          <p className="text-base line-clamp-1 text-[#08509E] group-hover:text-blue-600 transition-colors">
            {blog.title}
          </p>
          {categoryTitle ? (
            <span className="shrink-0 text-[11px] px-2 py-1 rounded-md bg-blue-50 text-blue-700">
              {categoryTitle}
            </span>
          ) : null}
        </div>

        {blog.summaryText ? (
          <p className="text-sm leading-6 w-[95%] line-clamp-3 text-justify text-gray-600 group-hover:text-gray-700 transition-colors">
            {blog.summaryText}
          </p>
        ) : null}

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[11px] px-2 py-1 bg-white border border-gray-200 text-gray-600 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="w-full mt-auto pt-2 flex items-center justify-between gap-2 text-xs text-gray-500">
          <span>{blog.createDate ? ToShamsiDate(blog.createDate) : "-"}</span>
          <span className="flex items-center gap-1">
            <ICONS.Eye size={14} />
            {toPersianDigits(blog.viewCount ?? 0)}
          </span>
        </div>

        <span className="absolute bottom-2 left-3 transition-all duration-300 group-hover:-translate-x-1 group-hover:scale-110">
          <ICONS.ArrowLeft size={20} color="gray" />
        </span>
      </div>
    </Link>
  );
};
