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
      className="inline-block hover:shadow-md transition-shadow duration-300 bg-gray-50 border border-slate-100 w-full sm:max-w-[280] rounded-xl overflow-hidden space-y-3 pb-2 h-[340px] relative"
    >
      <div className="flex flex-col justify-center items-end py-4 gap-2">
        <span className="text-sm text-gray-400 px-2">
          {ToShamsiDate(blog.createDate)}
        </span>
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
            className="object-fill"
            unoptimized
          />
        </div>
        <p className="text-black-600 w-full p-2">{blog.title}</p>
        <span className="flex justify-between items-center">
          {/* <span className="text-sm text-gray-400">{`نویسنده : ${blog.author.name}`}</span> */}
        </span>
        <p className="text-gray-500 text-ellipsis line-clamp-2 p-2">
          {blog.summaryText}
        </p>
      </div>
    </Link>
  );
};
