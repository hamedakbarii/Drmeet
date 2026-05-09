"use client";

import Image from "next/image";
import { Paper } from "@mui/material";
import { useState } from "react";

import { CarouselProvider } from "@/common/providers/carouselProvider";
import { CenterBanner } from "./centerBanner";

import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";

import "react-multi-carousel/lib/styles.css";

interface CenterSliderSectionProps {
  name: string;
  mainPicture: string | null;
  sliders: IGetCenterByIdResponse["centerSliders"] | null;
}

// اضافه کردن BASE_URL
const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

const responsive = {
  superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 1 },
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 1 },
  tablet: { breakpoint: { max: 1024, min: 464 }, items: 1 },
  mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
};

export const CenterSliderSection = ({
  name,
  mainPicture,
  sliders,
}: CenterSliderSectionProps) => {
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  if (!sliders || sliders.length === 0) {
    return (
      <section>
        <Paper className="relative w-full h-80 sm:h-[400px] !shadow-none !drop-shadow-none !border-none">
          <CenterBanner name={name} picture={mainPicture} />
        </Paper>
      </section>
    );
  }

  const centerSliders = sliders.map((item, index) => ({
    id: index,
    src: `${BASE_URL}${item.imagePath}`,
    alt: item.title || `اسلاید ${index + 1}`,
  }));

  console.log("BASE_URL:", BASE_URL);
  console.log("First slider src:", centerSliders[0]?.src);

  const handleImageError = (index: number) => {
    setImgErrors((prev) => ({ ...prev, [index]: true }));
    console.error(`خطا در بارگذاری تصویر: ${centerSliders[index]?.src}`);
  };

  return (
    <section>
      <CarouselProvider
        responsive={responsive}
        draggable
        rtl
        ssr
        keyBoardControl
        swipeable
        className="rounded-xl z-0"
        showDots
      >
        <Paper className="relative w-full h-80 sm:h-[400px] !shadow-none !drop-shadow-none !border-none">
          <CenterBanner name={name} picture={mainPicture} />
        </Paper>

        {centerSliders.map((s, idx) => (
          <Paper
            key={s.id}
            className="relative w-full h-80 sm:h-[400px] !shadow-none !drop-shadow-none !border-none"
          >
            {!imgErrors[idx] ? (
              <Image
                loading="eager"
                priority={idx === 0}
                src={s.src}
                fill
                alt={s.alt}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
                className="object-cover"
                onError={() => handleImageError(idx)}
                unoptimized
              />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-gray-500">خطا در بارگذاری تصویر</p>
                  <p className="text-xs text-gray-400 mt-2">{s.alt}</p>
                </div>
              </div>
            )}
          </Paper>
        ))}
      </CarouselProvider>
    </section>
  );
};
