import Image from "next/image";
import Link from "next/link";

// import { ToShamsiDate } from "@/lib/dateTimeHelper";

import { IGetCenterBlogsResponse } from "@/common/services/models/IGetCenterBlogsResponse";
import { ICONS } from "@/constants/icons";

interface BlogItemProps {
  blog: IGetCenterBlogsResponse["list"][number];
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export const BlogItem = ({ blog }: BlogItemProps) => {
  return (
    <Link
      href={`/blogs/${blog.id}`}
      className="group relative flex flex-col justify-start items-start gap-2 bg-gray-50 rounded-xl shadow-md w-[350px] h-[400px] transition-all duration-300 group overflow-hidden"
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
        className="w-full flex flex-col items-start justify-start gap-2 px-2 pb-6"
      >
        <p className="w-32 text-base line-clamp-1 text-[#08509E] group-hover:text-blue-600 transition-colors">
          {blog.title}
        </p>
        <p className="text-sm leading-6 w-[95%] line-clamp-3 text-justify pb-5 group-hover:text-gray-700 transition-colors">
          {blog.summaryText}
        </p>
        <span className="absolute bottom-2 right-2 transition-all duration-300 group-hover:translate-x-1 group-hover:scale-110">
          <ICONS.ArrowLeft size={20} color="gray" />
        </span>
      </div>
    </Link>
  );
};
