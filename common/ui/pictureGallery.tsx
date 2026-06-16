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
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
  },
  desktop: {
    breakpoint: { max: 1920, min: 1536 },
    items: 4,
  },
  smallScreens: {
    breakpoint: { max: 1536, min: 1280 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1280, min: 640 },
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
  const [selectedFilter, setSelectedFilter] =
    useState<ICustomAutoCompleteOptions<
      IPictureTypesLabel,
      PictureTypes
    > | null>(null);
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
    if (!selectedFilter) return null;

    return pictures.filter((p) => p.caption === selectedFilter.label);
  }, [selectedFilter, pictures]);

  useEffect(() => {
    if (!isMounted) setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="space-y-3">
      <div className="flex justify-center gap-2 w-full overflow-x-auto">
        {pictureTypesOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className={cn(
              "p-2 rounded-md bg-gray-200 hover:bg-gray-50 border border-gray-200 transition-colors duration-300 cursor-pointer",
              option.value === selectedFilter?.value && "bg-gray-50 shadow-xl",
            )}
            onClick={() => handleFilterClick(option)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <CarouselProvider
        responsive={responsive}
        draggable
        rtl
        keyBoardControl
        swipeable
        className="w-full max-w-xs mx-auto sm:mx-0 sm:max-w-full !mr-[200px] mt-20"
      >
        {(filteredPictures ?? pictures).map((p, index) => (
          <button
            key={index}
            type="button"
            onClick={() => handleClick(p, index)}
            className="h-60 w-80 relative rounded-sm cursor-pointer border border-gray-200 group overflow-hidden"
          >
            <div className="absolute w-[300px] h-16 bg-white/10 backdrop-blur-xs drop-shadow-lg z-10 rotate-45 -bottom-5 -left-52 group-hover:-translate-y-48 group-hover:translate-x-80 transition-transform duration-1000" />

            <div className="relative size-full z-0">
              <Image
                loading="eager"
                priority
                src={p.picture ? BASE_URL + p.picture : "/images/noPhoto.png"}
                alt={p.caption}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
                className="object-fill"
                unoptimized
              />
            </div>
          </button>
        ))}
      </CarouselProvider>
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
