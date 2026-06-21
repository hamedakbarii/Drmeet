import Image from "next/image";
import Link from "next/link";

import { ToShamsiDate } from "@/lib/dateTimeHelper";

import { IGetCenterBlogsResponse } from "@/common/services/models/IGetCenterBlogsResponse";

interface BlogItemProps {
  blog: IGetCenterBlogsResponse["list"][number];
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export const BlogItem = ({ blog }: BlogItemProps) => {
  return (
    <Link
      href={`/blogs/${blog.id}`}
      className="inline-block hover:shadow-md transition-shadow duration-300 bg-gray-50 border border-slate-100 w-full lg:max-w-[280px] rounded-xl overflow-hidden space-y-3 pb-2 h-[310px] relative"
    >
      <div className="flex flex-col justify-start items-end gap-4 h-[400px]">
        {/* <span className="text-sm text-gray-400 pl-2">
          {ToShamsiDate(blog.createDate)}
        </span> */}

        <div className="relative sm:w-[280px] h-44">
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
        <div dir="rtl" className="w-full flex flex-col gap-2 px-2">
          <p className="text-black-600 w-full text-base font-medium line-clamp-1 text-center">
            {blog.title}
          </p>
          <p className="text-gray-500 text-sm line-clamp-3 text-center">
            {blog.summaryText}
          </p>
        </div>
      </div>
    </Link>
  );
};
