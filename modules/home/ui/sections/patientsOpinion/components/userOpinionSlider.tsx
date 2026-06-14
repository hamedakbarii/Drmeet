"use client";

import Image from "next/image";
import { useState } from "react";

import "./style.css";
import { SliderItem } from "./sliderItem";
import { ICONS } from "@/constants/icons";
import { cn } from "@/lib/cn";

const sliderData = [
  {
    id: 0,
    comment:
      "از دکتر خیلی راضی هستم. توضیحات کامل و مفیدی دادن و با حوصله به همه سوالاتم جواب دادن. واقعا مرکز درمانی تمیز و منظمی دارید. حتما به دیگران هم پیشنهاد می‌کنم.",
    author: "جواد محمدی",
    role: "بیمار",
    picture: "/images/doctorAvatar/men.png",
  },
  {
    id: 1,
    comment:
      "حدود ۶ ماهه که برای درمان به این مرکز مراجعه می‌کنم. خداروشکر روند درمان عالی بوده و نتیجه‌های خوبی گرفتم. پرستارا و کادر درمان بسیار خوش‌برخورد و حرفه‌ای هستند. فقط گاهی زمان انتظار کمی زیاده که امیدوارم کاهش پیدا کند.",
    author: "امیر نیمایی",
    role: "بیمار",
    picture: "/images/doctorAvatar/men.png",
  },
  {
    id: 2,
    comment:
      "اوایل خیلی استرس داشتم اما دکتر با آرامش و تسلط کاملی که داشتن، من رو خیالمون راحت کردن. فضای کلینیک بسیار تمیز و مرتب هست. بی‌نهایت سپاسگزارم از تیم درمانی عالی‌تان.",
    author: "بیتا کمالی",
    role: "بیمار",
    picture: "/images/doctorAvatar/men.png",
  },
  {
    id: 3,
    comment:
      "یکی از بهترین تجربه‌های درمانی‌ام. برخورد عالی، نتیجه رضایت‌بخش. ممنون از همه‌ی کادر محترم.",
    author: "سجاد رضایی",
    role: "بیمار",
    picture: "/images/doctorAvatar/men.png",
  },
  {
    id: 4,
    comment:
      "واقعا خسته بودم از بس دکترهای مختلف رفتم تا به این مرکز رسیدم. دکتر خیلی دقیق معاینه کردن و تشخیص درست بودن. داروهام خیلی خوب جواب داد. فوق‌العاده راضیم.",
    author: "آرشام درخشان",
    role: "بیمار",
    picture: "/images/doctorAvatar/men.png",
  },
  {
    id: 5,
    comment:
      "به دکتر ۱۰ ستاره می‌دم از ۱۰! واقعاً حرفه‌ای و با تجربه هستن. من ماه‌ها با مشکل خاصی دست و پنجه نرم می‌کردم و هر دکتری یه چیزی می‌گفت، ولی اینجا در اولین جلسه به درستی مشکل را تشخیص دادن. درمان حدوداً ۳ هفته طول کشید و الحمدلله الان کاملاً خوب شدم. محیط کلینیک هم آرامش‌بخش و ضدعفونی بود. پیشنهاد می‌کنم حتماً برید ایشون رو ببینید.",
    author: "سارا وفایی نژاد",
    role: "بیمار",
    picture: "/images/doctorAvatar/men.png",
  },
];

const CROUSEL_CONTENT_LENGTH = sliderData.length;

export type ICurrentItem = (typeof sliderData)[number];

export const UserOpinionSlider = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const goPrevious = () => {
    if (activeIndex - 1 < 0) return;

    return setActiveIndex((prev) => prev - 1);
  };
  const goNext = () => {
    if (activeIndex + 1 >= CROUSEL_CONTENT_LENGTH) return setActiveIndex(0);

    return setActiveIndex((prev) => prev + 1);
  };

  return (
    <div className="flex flex-col lg:flex-row items-center lg:justify-center lg:gap-32 w-full">
      {/* SetActiveUser */}
      <div className="circle-container my-10 w-full max-w-xs">
        <div className="center-shape"></div>
        {sliderData.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveIndex(s.id)}
            className={cn(
              `item item${s.id + 1} opacity-80 size-14`,
              s.id === activeIndex && "scale-110 opacity-100 size-16",
            )}
          >
            <Image src="/images/doctorAvatar/men.png" fill alt={s.author} />
          </button>
        ))}
      </div>

      {/* Slider section */}
      <div>
        {/* Slider container */}
        <div className="w-full max-w-xs sm:max-w-[470px] h-[320px] flex flex-col items-end justify-end space-y-5 overflow-hidden">
          <div className="w-[600%] mr-auto flex items-center gap-4 sm:gap-6">
            {sliderData.map((s) => (
              <SliderItem
                key={s.id}
                currentItem={s}
                activeIndex={activeIndex}
              />
            ))}
          </div>

          <div className="w-full flex justify-center gap-5 sm:gap-0 sm:justify-between items-center">
            <div className="flex gap-4">
              <button
                aria-label="previous-page"
                type="button"
                onClick={goPrevious}
                className="group bg-[#ffe4d5] hover:bg-[#ffe4d5]/80 cursor-pointer p-2.5 px-4 rounded-lg transition-all duration-300"
              >
                <ICONS.ArrowRight className="fill-[#f17732] text-[#f17732] group-hover:fill-[#f17732]/80 group-hover:text-[#f17732]/80 size-6 duration-300" />
              </button>
              <button
                aria-label="next-page"
                type="button"
                onClick={goNext}
                className="group bg-[#ffe4d5] hover:bg-[#ffe4d5]/80 cursor-pointer p-2.5 px-4 rounded-lg transition-all duration-300"
              >
                <ICONS.ArrowLeft className="fill-[#f17732] text-[#f17732] group-hover:fill-[#f17732]/80 group-hover:text-[#f17732]/80 size-6 duration-300" />
              </button>
            </div>

            <div className="flex items-center gap-1">
              <p className="text-[#f17732] text-2xl font-bold">
                {(activeIndex + 1).toLocaleString("fa-IR")}
              </p>
              <span className="text- text-[#f17732]">{`/${(6).toLocaleString(
                "fa-IR",
              )}`}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
