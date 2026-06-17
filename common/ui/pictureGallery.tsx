"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

import { cn } from "@/lib/cn";

import { CarouselProvider } from "../providers/carouselProvider";
import { PicturePreviewUI } from "./picturePreviewUI";

import {
  IPictureTypesLabel,
  PictureTypes,
  PictureTypesLabel,
} from "@/constants/enums";
import { ICustomAutoCompleteOptions } from "./autoCompleteUI";
import { ResponsiveType } from "react-multi-carousel";

type IPicture = {
  picture: string;
  caption: string;
};
export interface PictureGalleryProps {
  pictures: IPicture[];
}

const responsive: ResponsiveType = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 1920 },
    items: 5,
  },
  desktop: {
    breakpoint: { max: 1920, min: 1280 },
    items: 4,
  },
  smallScreens: {
    breakpoint: { max: 1280, min: 1024 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 640 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 640, min: 0 },
    items: 1,
  },
};

const defaultValue = {
  picture: null,
  index: 0,
};

const pictureTypesOptions = Object.entries(PictureTypes)
  .filter(([, value]) => typeof value === "number")
  .map(([, value]) => ({
    label: PictureTypesLabel[value as PictureTypes],
    value,
  })) as {
  label: IPictureTypesLabel;
  value: PictureTypes;
}[];

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export const PictureGallery = ({ pictures }: PictureGalleryProps) => {
  const [isMounted, setIsMounted] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<{
    label: IPictureTypesLabel;
    value: PictureTypes;
  } | null>(null);
  const [selectedPicture, setSelectedPicture] = useState<{
    picture: IPicture | null;
    index: number;
  }>(defaultValue);

  const handleClick = (picture: IPicture, index: number) => {
    setSelectedPicture({
      picture,
      index,
    });
  };

  const handleFilterClick = (option: (typeof pictureTypesOptions)[number]) => {
    if (!selectedFilter) return setSelectedFilter(option);
    if (option.value === selectedFilter.value) return setSelectedFilter(null);
    return setSelectedFilter(option);
  };

  const filteredPictures = useMemo(() => {
    if (!selectedFilter) return pictures;
    return pictures.filter((p) => p.caption === selectedFilter.label);
  }, [selectedFilter, pictures]);

  useEffect(() => {
    if (!isMounted) setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  if (pictures.length === 0) {
    return (
      <div className="w-full text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl">
        <div className="flex flex-col items-center gap-3">
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
            <svg
              className="w-10 h-10 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <p className="text-gray-500 font-medium">
            تصویری برای نمایش وجود ندارد
          </p>
          <p className="text-sm text-gray-400">
            هنوز تصویری به این مرکز اضافه نشده است
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Filter Buttons */}
      <div className="flex justify-center gap-2 w-full overflow-x-auto pb-2 flex-wrap">
        <button
          type="button"
          className={cn(
            "px-3 md:px-4 py-1.5 md:py-2 rounded-xl text-xs md:text-sm font-medium transition-all duration-300 cursor-pointer whitespace-nowrap",
            !selectedFilter
              ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800",
          )}
          onClick={() => setSelectedFilter(null)}
        >
          همه
        </button>
        {pictureTypesOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className={cn(
              "px-3 md:px-4 py-1.5 md:py-2 rounded-xl text-xs md:text-sm font-medium transition-all duration-300 cursor-pointer whitespace-nowrap",
              option.value === selectedFilter?.value
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800",
            )}
            onClick={() => handleFilterClick(option)}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Carousel */}
      <div className="w-full overflow-hidden">
        <CarouselProvider
          responsive={responsive}
          draggable
          rtl
          keyBoardControl
          swipeable
          className="w-full"
          containerClass="!w-full !px-0 xl:mr-[190px]"
          itemClass="!px-1.5 md:!px-2"
        >
          {filteredPictures.map((p, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleClick(p, index)}
              className="w-[350px] h-[200px] aspect-square relative rounded-xl cursor-pointer border-2 border-gray-200 group overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:border-blue-400"
            >
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

              {/* Caption on Hover */}
              <div className="absolute bottom-0 left-0 right-0 p-2 md:p-4 text-white text-xs md:text-sm font-medium translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 text-center">
                <span className="bg-black/50 px-2 md:px-3 py-0.5 md:py-1 rounded-full backdrop-blur-sm inline-block">
                  {p.caption}
                </span>
              </div>

              {/* Zoom Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                <div className="bg-white/90 rounded-full p-2 md:p-3 shadow-lg">
                  <svg
                    className="w-4 h-4 md:w-6 md:h-6 text-gray-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              </div>

              {/* Image */}
              <div className="relative w-full h-full z-0">
                <Image
                  loading="eager"
                  priority={index < 4}
                  src={p.picture ? BASE_URL + p.picture : "/images/noPhoto.png"}
                  alt={p.caption || "تصویر"}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  unoptimized
                />
              </div>
            </button>
          ))}
        </CarouselProvider>
      </div>

      {/* Picture Preview Modal */}
      {selectedPicture.picture && (
        <PicturePreviewUI
          pictures={pictures}
          selectedIndex={selectedPicture.index}
          onClose={() => setSelectedPicture(defaultValue)}
        />
      )}
    </div>
  );
};
