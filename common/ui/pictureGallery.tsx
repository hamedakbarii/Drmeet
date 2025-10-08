"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { CarouselProvider } from "../providers/carouselProvider";
import { PicturePreviewUI } from "./picturePreviewUI";

type IPicture = {
  picture: string;
  caption: string;
};
export interface PictureGalleryProps {
  pictures: IPicture[];
}

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 4,
  },
  desktop: {
    breakpoint: { max: 1920, min: 1280 },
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

export const PictureGallery = ({ pictures }: PictureGalleryProps) => {
  const [isMounted, setIsMounted] = useState(false);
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

  useEffect(() => {
    if (!isMounted) setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div>
      <CarouselProvider
        responsive={responsive}
        draggable
        rtl
        keyBoardControl
        swipeable
        className="w-full max-w-xs mx-auto sm:mx-0 sm:max-w-full"
      >
        {pictures.map((p, index) => (
          <button
            key={index}
            type="button"
            onClick={() => handleClick(p, index)}
            className="size-52 relative rounded-sm cursor-pointer border border-black group overflow-hidden"
          >
            <div className="absolute w-[300px] h-16 bg-white/10 backdrop-blur-xs drop-shadow-lg z-10 rotate-45 -bottom-5 -left-52 group-hover:-translate-y-48 group-hover:translate-x-80 transition-transform duration-1000" />

            <div className="relative size-full z-0">
              <Image
                loading="eager"
                priority
                src={
                  p.picture
                    ? "data:image/png;base64," + p.picture
                    : "/images/noPhoto.png"
                }
                alt={p.caption}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
                className="object-fill"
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
