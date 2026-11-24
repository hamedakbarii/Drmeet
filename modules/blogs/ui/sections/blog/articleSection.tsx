import Image from "next/image";

import { cn } from "@/lib/cn";
import { toPersianDigits, ToShamsiDate } from "@/lib/dateTimeHelper";

import { ShareButtonUI } from "@/common/ui/shareButtonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";

import { IGetBlogByIdResponse } from "@/modules/blogs/services/models/IGetBlogByIdResponse";
import { ICONS } from "@/constants/icons";

interface ArticleSectionProps {
  blog: IGetBlogByIdResponse;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

const toPersianReadTime = (time?: string) => {
  if (!time) return "۵ دقیقه";

  const [minute = "0", seconds = "0"] = time.split(":");

  if (+minute > 60) {
    const hour = Math.floor(+minute / 60);
    const remainingMinutes = +minute % 60;

    return `${toPersianDigits(hour)} ساعت و ${toPersianDigits(
      remainingMinutes,
    )} دقیقه و ${toPersianDigits(seconds)} ثانیه`;
  }

  if (+minute < 10 && minute.length === 2) {
    return `${toPersianDigits(
      minute.slice(1),
    )} دقیقه و ${toPersianDigits(seconds)} ثانیه`;
  }

  return `${toPersianDigits(minute)} دقیقه و ${toPersianDigits(seconds)} ثانیه`;
};

export const ArticleSection = ({ blog }: ArticleSectionProps) => {
  const tags = blog?.tags
    ? blog.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
    : [];

  return (
    <article className="space-y-3">
      <h1 className="text-xl lg:text-3xl">{blog?.title ?? "-"}</h1>

      <div className="flex flex-col justify-center gap-2 lg:flex-row lg:gap-0 lg:justify-between items-center">
        <div className="w-fit flex justify-between items-center gap-5">
          <div className="flex justify-between items-center">
            <div className="relative size-10 rounded-full overflow-hidden">
              <Image
                fill
                src={
                  blog?.author?.imagePath
                    ? BASE_URL + blog.author.imagePath
                    : "/images/noProfile.png"
                }
                alt={blog?.author?.name ?? "AuthorProfile"}
                unoptimized
              />
            </div>

            <p className="text-gray-600 mr-3">
              {blog?.author?.name ?? "نویسنده"}
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-gray-500">
            <TooltipUI title="تاریخ انتشار">
              <ICONS.Clock className="size-4.5" />
            </TooltipUI>

            <span>
              {blog?.createDate
                ? ToShamsiDate(blog.createDate, "date-time")
                : "-"}
            </span>
          </div>
        </div>

        <p className="text-gray-600 space-x-2">
          {`زمان مورد نیاز برای مطالعه: ${toPersianReadTime(blog?.readTime)}`}

          <ICONS.Timer className="size-4.5 inline-block mr-1" />
        </p>
      </div>

      <figure className="relative w-full h-[300px] md:h-[400px] xl:h-[500px] rounded-md overflow-hidden">
        <Image
          fill
          src={
            blog?.imagePath ? BASE_URL + blog.imagePath : "/images/noImage.png"
          }
          alt={blog?.title ?? "Blog Image"}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          unoptimized
        />
      </figure>

      <div
        dangerouslySetInnerHTML={{
          __html: blog?.text ?? "",
        }}
        className="article-content text-justify text-lg my-7 overflow-x-auto"
      />

      <div
        className={cn(
          "flex justify-between items-center",
          tags.length > 0 ? "justify-between" : "justify-end",
        )}
      >
        {tags.length > 0 && (
          <div className="flex items-center gap-2">
            <p className="text-base">برچسب‌ها :</p>

            <div className="flex items-center gap-2 flex-wrap">
              {tags.map((tag) => (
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
            <span>{toPersianDigits(String(blog?.comment?.length ?? 0))}</span>

            <ICONS.Chat className="size-6 text-gray-600" />
          </div>
          |
          <ShareButtonUI iconSize={21} title="به اشتراک گذاشتن مقاله" />
        </div>
      </div>
    </article>
  );
};
