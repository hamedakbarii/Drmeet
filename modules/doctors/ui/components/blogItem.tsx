import Image from "next/image";
import Link from "next/link";

import { IGetDoctorBlogsResponse } from "@/common/services/models/IGetDoctorBlogsResponse";
import { ToShamsiDate } from "@/lib/dateTimeHelper";
interface BlogItemProps {
  authorName: string;
  blog: IGetDoctorBlogsResponse["list"][number];
}

export const BlogItem = ({ authorName, blog }: BlogItemProps) => {
  return (
    <div className="bg-gray-50 shadow-sm w-full sm:max-w-[280] rounded-xl overflow-hidden space-y-3 pb-2">
      <div className="relative sm:w-[280px] h-44">
        <Image
          loading="eager"
          priority
          src={
            blog.picture
              ? "data:image/png;base64," + blog.picture
              : "/images/noPhoto.png"
          }
          alt={blog.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          className="object-fill"
        />
      </div>
      <div className="px-4 space-y-1">
        <p className="text-gray-600">{blog.title}</p>
        <span className="flex justify-between items-center">
          <span className="text-sm text-gray-400">{`نویسنده : ${authorName}`}</span>
          <span className="text-sm text-gray-400">
            {ToShamsiDate(blog.createDate)}
          </span>
        </span>
        <p className="text-gray-500 text-ellipsis line-clamp-3">{blog.text}</p>
      </div>

      <div className="text-left pl-5">
        <Link
          href={`/blog/${blog.id}`}
          className="text-gray-700 hover:text-gray-600 transition-colors duration-300"
        >
          مشاهده
        </Link>
      </div>
    </div>
  );
};
