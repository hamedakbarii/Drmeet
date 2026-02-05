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
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

const toPersianReadTime = (time: string) => {
  const [minute, seconds] = time.split(":");

  if (+minute > 60) {
    const hour = Math.floor(+minute / 60);
    const remainingMinutes = +minute % 60;

    if (remainingMinutes < 10) {
      const slicedMinute = minute.slice(1);
      return `${toPersianDigits(hour)} ساعت و ${toPersianDigits(
        slicedMinute
      )} دقیقه و ${toPersianDigits(seconds)} ثانیه`;
    }

    return `${toPersianDigits(hour)} ساعت و ${toPersianDigits(
      remainingMinutes
    )} دقیقه و ${toPersianDigits(seconds)} ثانیه`;
  }

  if (+minute < 10 && minute.length === 2) {
    const slicedMinute = minute.slice(1);

    return `${toPersianDigits(slicedMinute)} دقیقه و ${toPersianDigits(
      seconds
    )} ثانیه`;
  }

  return `${toPersianDigits(minute)} دقیقه و ${toPersianDigits(seconds)} ثانیه`;
};

export const ArticleSection = ({ blog }: ArticleSectionProps) => {
  return (
    <article className="space-y-3">
      {/* Header */}
      <h1 className="text-xl lg:text-3xl">{blog.title}</h1>

      <div className="flex flex-col justify-center gap-2 lg:flex-row lg:gap-0 lg:justify-between items-center">
        <div className="w-fit flex justify-between items-center gap-5">
          <div className="flex justify-between items-center">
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

            <p className="text-gray-600 mr-3">{blog.author.name}</p>
          </div>

          <div className="flex items-center gap-1.5 text-gray-500">
            <TooltipUI title="تاریخ انتشار">
              <ICONS.Clock className="size-4.5" />
            </TooltipUI>
            <span>{ToShamsiDate(blog.createDate, "date-time")}</span>
          </div>
        </div>

        <p className="text-gray-600 space-x-2">
          {`زمان مورد نیاز برای مطالعه: ${toPersianReadTime(
            blog.readTime || "5:23"
          )}`}

          <ICONS.Timer className="size-4.5 inline-block mr-1" />
        </p>
      </div>

      <figure className="relative w-full h-[300px] md:h-[400px] xl:h-[500px] rounded-md overflow-hidden">
        <Image
          fill
          src={
            blog?.imagePath ? BASE_URL + blog.imagePath : "/images/noImage.png"
          }
          alt={blog.title}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
        />
      </figure>

      <p
        dangerouslySetInnerHTML={{
          __html: blog.text,
        }}
        className="text-justify text-lg my-7"
      />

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
            <span>{toPersianDigits(blog.comment.length)}</span>
            <ICONS.Chat className="size-6 text-gray-600" />
          </div>
          |
          <ShareButtonUI iconSize={21} title="به اشتراک گذاشتن مقاله" />
        </div>
      </div>
    </article>
  );
};
