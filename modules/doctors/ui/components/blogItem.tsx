import Image from "next/image";
import Link from "next/link";

import { ToShamsiDate } from "@/lib/dateTimeHelper";

import { IGetDoctorBlogsResponse } from "@/common/services/models/IGetDoctorBlogsResponse";
interface BlogItemProps {
  blog: IGetDoctorBlogsResponse["list"][number];
}

export const BlogItem = ({ blog }: BlogItemProps) => {
  return (
    <div className="bg-gray-50 shadow-sm w-full sm:max-w-[280] rounded-xl overflow-hidden space-y-3 pb-2 h-[340px] relative">
      <div className="relative sm:w-[280px] h-44">
        <Image
          loading="eager"
          priority
          src={
            blog.imagePath
              ? "data:image/png;base64," + blog.imagePath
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
          <span className="text-sm text-gray-400">{`نویسنده : ${blog.author.name}`}</span>
          <span className="text-sm text-gray-400">
            {ToShamsiDate(blog.createDate)}
          </span>
        </span>
        <p className="text-gray-500 text-ellipsis line-clamp-2">{blog.text}</p>
      </div>

      <div className="text-left pl-5 absolute bottom-2.5 left-0.5">
        <Link
          href={`/blogs/${blog.id}`}
          className="text-gray-700 hover:text-gray-600 transition-colors duration-300"
        >
          مشاهده
        </Link>
      </div>
    </div>
  );
};
