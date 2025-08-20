import Image from "next/image";

import { cn } from "@/lib/cn";
import { toJalaliDate } from "@/lib/toJalaliDate";

import { ShareButtonUI } from "@/common/ui/shareButtonUI";

import { IGetBlogByIdResponse } from "@/modules/blogs/services/models/IGetBlogByIdResponse";
import { ICONS } from "@/constants/icons";

interface ArticleSectionProps {
  blog: IGetBlogByIdResponse;
}

export const ArticleSection = ({ blog }: ArticleSectionProps) => {
  const { day, hour, minute, monthName, year } = toJalaliDate(blog.createDate);

  return (
    <article className="space-y-3">
      {/* Header */}
      <h1 className="text-xl lg:text-3xl">{blog.title}</h1>

      <div className="flex flex-col justify-center gap-2 lg:flex-row lg:gap-0 lg:justify-between items-center">
        <div className="w-full max-w-xs flex justify-between items-center">
          <div className="relative size-10 rounded-full overflow-hidden">
            <Image
              fill
              src={
                blog.author.imagePath
                  ? "data:image/png;base64," + blog.author.imagePath
                  : "/images/noProfile.png"
              }
              alt="AuthorProfile"
            />
          </div>

          <p className="text-gray-600 mr-3">{blog.author.name}</p>

          <div className="flex items-center mr-auto ml-4 gap-1 text-gray-500">
            <ICONS.Clock className="size-5" />
            <span>
              {`${(+day).toLocaleString(
                "fa-IR"
              )} ${monthName} ${year} | ${hour}:${minute}`}
            </span>
          </div>
        </div>

        <p className="text-gray-600">
          {`زمان مورد نیاز برای مطالعه: ${(5).toLocaleString("fa-IR")} دقیقه`}
          {/* {`زمان مورد نیاز برای مطالعه: ${(blog.readTime || 5).toLocaleString(
            "fa-IR"
          )} دقیقه`} */}

          <ICONS.Timer className="size-4.5 inline-block mr-1" />
        </p>
      </div>

      <figure className="relative w-full h-[300px] md:h-[400px] xl:h-[500px] rounded-md overflow-hidden">
        <Image
          fill
          src={
            blog?.imagePath
              ? "data:image/png;base64," + blog.imagePath
              : "/images/mountain.jpg"
          }
          alt={blog.title}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
        />
      </figure>

      <p className="text-justify text-lg">{blog.text}</p>

      <div
        className={cn(
          "flex justify-between items-center",
          blog.tags.length > 0 ? "justify-between" : "justify-end"
        )}
      >
        {blog.tags.length > 0 && (
          <div className="flex items-center gap-2">
            <p className="text-base">برچسب‌ها :</p>
            <div className="flex items-center gap-2">
              {blog.tags.split(",").map((tag) => (
                <p
                  key={tag}
                  className="text-xs p-1.5 bg-blue-50 text-gray-600 shadow-sm rounded-sm"
                >
                  {tag}
                </p>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <span>{blog?.comments?.length.toLocaleString("fa-IR")}</span>
            <ICONS.Chat className="size-6 text-gray-600" />
          </div>
          |
          <ShareButtonUI
            iconSize={21}
            title={`به اشتراک گذاشتن مقاله ${blog.title}`}
          />
        </div>
      </div>
    </article>
  );
};
